"use client";

import { useCallback, useMemo, useState } from "react";
import type { SlideDefinition } from "./deckTypes";
import { applyScript, baseScript, loadStored, sameScript, suggestMs, writeStored, type Script } from "./script";

type BeatEdit = { id: string; beat: number };

function withBeat(script: Script, { id, beat }: BeatEdit, change: (current: Script[string]["beats"][number]) => Script[string]["beats"][number]): Script {
  const entry = script[id];
  const beats = entry.beats.map((current, index) => (index === beat ? change(current) : current));
  return { ...script, [id]: { ...entry, beats } };
}

/**
 * The editable pitch script. The deck reads `slides` (the saved script applied), and the script editor
 * works on `draft` until Save. The draft lives here, not in the editor, so closing the editor keeps it.
 */
export function useScript(deckSlides: SlideDefinition[]) {
  const base = useMemo(() => baseScript(deckSlides), [deckSlides]);
  // Read once on first render. The editor and notes start closed, so the server's render still matches.
  const [stored] = useState(() => loadStored(base));
  const [saved, setSaved] = useState<Script | null>(stored.saved);
  const [history, setHistory] = useState<Script[]>(stored.history);
  const [draft, setDraft] = useState<Script>(stored.saved ?? base);

  const current = saved ?? base;
  const slides = useMemo(() => applyScript(deckSlides, current), [deckSlides, current]);

  const commit = useCallback((nextSaved: Script | null, nextHistory: Script[]) => {
    setSaved(nextSaved);
    setHistory(nextHistory);
    setDraft(nextSaved ?? base);
    return writeStored(nextSaved, nextHistory);
  }, [base]);

  const editLine = useCallback((edit: BeatEdit, say: string) => setDraft((script) => withBeat(script, edit, () => ({ say, ms: suggestMs(say) }))), []);
  const editSeconds = useCallback((edit: BeatEdit, seconds: number) => setDraft((script) => withBeat(script, edit, (beat) => ({ ...beat, ms: Math.max(500, Math.round(seconds * 10) * 100) }))), []);
  const editSpeaker = useCallback((id: string, speaker: string) => setDraft((script) => ({ ...script, [id]: { ...script[id], speaker } })), []);

  const save = useCallback(() => commit(draft, [...history, current]), [commit, draft, history, current]);
  const revert = useCallback(() => commit(history.at(-1) ?? null, history.slice(0, -1)), [commit, history]);
  const reset = useCallback(() => commit(null, saved ? [...history, saved] : history), [commit, saved, history]);
  const discard = useCallback(() => setDraft(current), [current]);

  return {
    slides,
    draft,
    draftSlides: useMemo(() => applyScript(deckSlides, draft), [deckSlides, draft]),
    dirty: !sameScript(draft, current),
    isOriginal: saved === null || sameScript(saved, base),
    canRevert: history.length > 0,
    editLine,
    editSeconds,
    editSpeaker,
    save,
    revert,
    reset,
    discard,
  };
}

export type ScriptState = ReturnType<typeof useScript>;
