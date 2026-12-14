# Star Water

A web slide deck for the IYA Innovators Forum, Prompt 4 (Pando and the Metropolitan Water District). The deck pitches Star Water, a brand and campaign that makes drinking purified Los Angeles water feel like a second chance instead of a gross-out.

`brief.md` is the master brief. It sets the slide content, the required sections, the statistics and their sources, and the placeholders. When the brief and this file disagree on design or tooling, this file wins. When they disagree on content or required coverage, the brief wins.

## Stack

- Next.js (App Router, static export) with TypeScript and Tailwind CSS v4
- `motion` for animation
- Phosphor Icons (`@phosphor-icons/react`), not lucide and not emojis
- All slide copy, stats, sources and chart data live in one content file (`src/content/content.ts`). All team placeholders and swappable assets (team names, the intro film, the bottle renders, the persona photos, the finished print ads, social ads, the contest labels and a photo of the prototype) live in one config file (`src/content/config.ts`). Sources live in `src/content/sources.ts`.

The visual reference is the Standard Physics deck: one full-bleed stage, huge display type, drawn SVG diagrams that animate in, paper grain, a neutral palette with one accent, and fine-print sources.

### The look: our star film

The deck takes its look from the team's star film (the opening slide), with the Figma logo and label panels kept as they are. This was the "film edition" on the `film-look` branch; it replaced the original near-black design on `main` in December 2026.

- **Palette:** the film's deep indigo space and violet nebulae, white type, and its stardust gold, hot pink and aqua (`--color-night`, `--color-nebula`, `--color-gold`, `--color-pink`, `--color-aqua`). Keywords take one accent each, as in the film's captions: gold for stars, pink for change, aqua for water (`accent` on `Words` and the headline parts).
- **Type:** Overpass Black for headlines, numbers and the wordmark, with a soft drop shadow like the film's captions. Overpass is an open take on Highway Gothic, the lettering on LA's freeway signs. Body text is Atkinson Hyperlegible Next, as on `main`. Avoid fonts that read as AI defaults (Nunito, Bricolage Grotesque and the like).
- **Scenery from the film** (`Scenery.tsx`, set per slide in the `scenery` table in `slides.ts`): its two ringed planets glide between slides or drift off stage, and the palm-tree LA skyline rises under the bottle slides. A camera pans the sky a little on every slide (`Sky.tsx`), and the traveling star trails the film's aqua-to-pink comet tail.
- **Deploy:** a push to `main` rebuilds the site at https://alexptully.github.io/star-water-deck/. The old `/v2/` preview address redirects there (`public/v2/index.html`).

Every slide is drawn on a fixed 1920 by 1080 stage that scales to fit the window, so sizes in code are real pixels at 1080p.

Keep the slides clean: no progress bar, dots, slide numbers or footer. A slide's sources (`sourcesByStep`) and the brief requirement it covers (`section`) show in the notes panel (N) instead, and every source is listed on the appendix Sources slide.

## Commands

- `npm run dev` starts the deck at http://localhost:3000
- `/print` (or the P key) is the print version, one landscape page per slide or build step, for PDF export
- `npm run build:single` writes `dist/star-water-deck.html`, the whole deck in one file that opens offline with a double-click
- `npm run check` runs the type checker, the linter with its complexity limit, and the em dash scan. Run it before saying a task is done.
- Work on a branch and open a pull request. Never push straight to `main`.
- A pull request from the team (the owner or a collaborator, on a branch in this repo) merges itself once `npm run check` and the build pass, and the site redeploys (`.github/workflows/auto-merge.yml`). Open it as a draft to hold it back. Pull requests from forks never merge automatically.

## This deck: a timed minute

The pitch is a one-minute, Pecha Kucha-style talk: a new slide every one to three seconds.

- Every slide has `beats` in `content.ts`, one per build step: `say` is the line to speak and `ms` is how long auto-present holds it. Re-time a beat at about 3 words a second when you change its line.
- The A key starts auto-present. It stops by itself at the end of the pitch and never runs into the appendix. The notes panel (N) shows the line to say now, the next line and the running total. Keep the pitch beats under 60 seconds in total.
- Five of us speak (`lineup` in `config.ts`): Matt over the film, then Riya, Alex, Sophie and Jake, and Matt again to close. The notes panel shows who says each line and names the next speaker at a handoff. If you move a slide, check that its turn still makes sense.
- The S key opens the script editor (`ScriptEditor.tsx`, `script.ts`, `useScript.ts`). Edits save to the browser's local storage and override `content.ts` lines and `lineup` speakers in the notes panel and auto-present only, never the slides themselves. A saved script that no longer fits a slide (a different number of lines) falls back to the built-in lines for that slide. The code in `content.ts` stays the source of truth for everyone.
- The first 11.5 seconds are the team's star life-cycle film (`config.hookVideo`, `public/team/star-lifecycle.mp4`, with music and its own captions). Matt talks over it in three beats, each timed to a moment in the film, and our names come up under its last title (`hookVideo.credits`, names from `lineup`). Five drawn opening slides tell the same story and play instead when `hookVideo` is empty. Their beats must add up to `hookVideoSeconds`, so switching between them never changes the minute.
- The pitch ends on "How is everyone?" (the team slide), and auto-present stops there. Slides after the appendix divider are for questions and are not timed.

## General

- Don't write summary markdown files or make copies of files (`.backup`, `.old`). We use Git.
- Use tools to understand a problem before changing code. Never make up data or statistics. Every number on a slide needs a source in `sources.ts` and in that slide's `sourcesByStep` (shown in the notes panel).
- Label estimates and dated figures honestly, for example "2019 estimate" or "team estimates".
- Code should explain itself through clear names. Comment only tricky logic.
- Passing the lint and cyclomatic complexity checks is a hard requirement, the same as a type error or a failing test. Pull branchy logic into named functions, replace nested conditionals with early returns or a lookup, and split a function that does more than one job.
- Never use em dashes anywhere: slide text, notes, code or comments. Use commas, colons, periods or parentheses.
- Keep slide text short. Details go in the speaker notes.
- If you change a team rule, update this file in the same pull request.

## Design standards

- Make professional, well-designed UI with no blurple. It should look good and still be easy to skim.
- Write copy in approachable, human, conversational terms.
- Never use gradient text (`bg-clip-text` with `text-transparent` or similar).
- Never put a visible colored border on an element with rounded corners, because the border anti-aliases unevenly at the corners. Use a shadow, ring or fill instead, and keep visible borders for sharp-cornered elements. Thin neutral borders on rounded form inputs are the one exception.

### Typography

- Never use Lora or similar bracketed, moderate-contrast "blog default" serifs for display or headings.
- Never use high-contrast italic display serifs anywhere (Instrument Serif, Playfair Display, DM Serif Display, Cormorant, Fraunces italic, Libre Caslon Display, Bodoni Moda, Italiana).
- Research Google Fonts before picking type. Check the weights, optical sizes and whether a variable version exists.
- Never set text in all caps unless the content is really uppercase (acronyms, codes, ticker symbols). That includes labels, buttons, nav and emphasis.
- Don't change letter-spacing. If type looks wrong at a size, the size or the family is wrong.
- The letter-spaced uppercase micro-label is banned, even when a library or reference recommends it. Small labels stay in sentence case at a readable size.
- Use monospace only for real code, data or figures aligned in a column. Never use it to make headings, captions or labels feel technical.
- Use the type scale (`text-sm`, not `text-[9px]`). Arbitrary values need a reason.

### Define it once

Anything that appears more than once gets one definition that everything else references:

- **Type:** text styles defined in the theme, not per-element font declarations.
- **Color:** semantic tokens (`--surface`, `--text-muted`, `--accent`) defined in one place, never raw hex or Tailwind colors scattered through components.
- **Elements:** a button is one `Button` component with variants. The same goes for cards, badges, tiles and slide primitives.
- **Spacing, radii, shadows and motion:** scales and easing curves live in the theme.

If a design change means touching many files, the abstraction is missing. Extend the existing theme and components before starting new ones.

### Layout

- No eyebrows (the small label floating above a heading).
- No short decorative horizontal rules.
- No decorative section numbers. Number things only when the reader needs the number to find or cite them, and set it in the heading's own font.
- No middot metadata strips (`Thing · Category · Person · Year`). Important facts get a key/value block or a real sentence, and the rest gets cut.
- No reflexive rows of three (three cards, three stats, three steps). Show as many things as there really are.
- Avoid colored icons on pastel rounded squares as a layout device.
- No mystery controls. A button or link says what it does before it's clicked ("Open our Figma board", not "Figma").
- A hot, saturated accent is for glow, motion and small marks, not for filling primary buttons or chips. Controls stay neutral with one calm accent.
- Text is the last resort. Before writing a label or caption, ask whether size, weight, color, position, a container, an icon or a small diagram could carry the same fact.
- Give each section one heading that names the thing, with no comma and no supporting paragraph that restates it.
- Prefer a diagram, table or marked-up state over prose that says the same thing. Put details that don't fit into presenter notes or behind a disclosure.
- Hierarchy: make the most important element dominant through size, color and contrast, and demote everything else.
- Show grouping with proximity, shared containers and alignment, not with headings that announce the group.
- Every meaningful state gets a visible change (shape, color, position, motion or contrast), not a text label.

These rules target reflexes, not accessibility. Accessible names, alt text and screen reader labels are never the thing being cut.

### Charts

- Our line or mark is thick and saturated. Competitors and comparisons are thin and muted.
- Label lines and points directly instead of relying only on a legend.
- Hover highlights a series; the key toggles it. Clicking chart controls never advances the slide.

### Ambition

The deck should look like a design textbook or a designer's portfolio. Take on the big version of the task.

- Use real imagery. Every bottle in the deck is a Blender render of our real bottle model (`models/star-bottle.stl`, rendered by `scripts/render-bottle.py`), never a drawing of it. People are real photographs, never drawings or AI-generated faces: use stock photos with a license that allows reuse (CC0 where possible), and credit each one in `sources.ts` and the README. A stock model can stand in for a persona, but never caption a stranger's photo with a hardship (recovery, incarceration, homelessness). No real company logos. Refer to companies by name in text only.
- Use animation and interactivity, and check animations frame by frame instead of assuming the CSS is right.
- Carry detail all the way through: grain, texture, edge treatment and weight.
- Repeat one motif across the whole deck, the way strong writers and photographers repeat an image. This deck's motif: the four-point star from the SW logo. One glint travels from slide to slide on a comet trail and lands on whatever matters next (set per step in `slides.ts`, `glint`). It goes out on the "Sewer water" slide and comes back on "Reborn".

## Writing

- No paraprosdokians (a sentence that turns on its second half for a wink).
- No rising tricolons and no three-beat rhythms.
- No fragments punctuated as sentences for drama. Every sentence needs a subject and a verb.
- Explain, don't evoke. A metaphor can sit beside a definition but never replace it.
- Length isn't the enemy, vagueness is. Name each new term where it first appears, show a concrete example and give the reason a thing works.
- Split the work between pictures and text. Before writing a third paragraph, ask whether a diagram, worked example or before/after pair would say it better.
- No trailing phrases that rename what came before without a verb of their own, whether attached with a dash, colon or comma.
- No evaluative tags ("...and that's the point", "...which is important").
- Don't hang the point of a sentence off its end. If the key fact sits in a trailing clause, promote it to a main clause or split the sentence.
- A caption, tooltip or helper line must carry a fact the reader can't get from what it sits beside. Cover the image or control: if the words still say something specific, keep them.

## Interface skills

If your Claude Code setup has the `better-*` skills (`better-ui`, `better-typography`, `better-colors`, `better-layout`, `better-accessibility`, `better-writing`, `better-interface`), load the relevant ones before writing UI. Where a skill conflicts with this file, this file wins.

## Before you finish, verify

1. Every required section from the brief is clearly visible, and each slide's `section` (shown in the notes panel) says which one it covers.
2. There are no em dashes anywhere in the project.
3. Every stat has a source in its slide's `sourcesByStep` and an entry on the Sources slide.
4. Keyboard navigation, auto-present (A), speaker notes (N), full screen (F) and print-to-PDF (P) all work, and auto-present still finishes inside 60 seconds.
5. `npm run check` passes with no errors.
