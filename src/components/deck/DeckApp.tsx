"use client";

import { useEffect, useState } from "react";
import { isSingleFile } from "@/lib/asset";
import { Deck } from "./Deck";
import { PrintDeck } from "./PrintDeck";

/** In the one-file build the print version lives at #print, since there is no /print page to open. */
export function DeckApp() {
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    if (!isSingleFile) return;
    const sync = () => setPrinting(window.location.hash === "#print");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return printing ? <PrintDeck /> : <Deck />;
}
