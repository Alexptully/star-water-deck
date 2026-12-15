# Star Water: the one-minute pitch

Our IYA Innovators Forum pitch for Prompt 4, built as a website. It runs in any browser, presents itself in 60 seconds when you press **A**, and prints to PDF.

**Open the live deck:** https://alexptully.github.io/star-water-deck/

The look comes from our star film: indigo space, violet nebulae, its two ringed planets and the palm-tree LA skyline, with headlines in Overpass (lettering based on LA's freeway signs) and the logo and label panels from our Figma. The old `/v2/` link still works and opens the same deck.

## Presenting

1. Open the live link (or `star-water-deck.html`, see below) in Chrome.
2. Press **F** for full screen.
3. Press **A** to start auto-present. The deck moves on by itself, one beat at a time, and stops at the end of the minute. Press **A** again to pause.

You can also click through by hand. Auto-present picks up from wherever you are.

| Key | What it does |
| --- | --- |
| A | Start or pause auto-present (the timed minute) |
| Right arrow, Space, click | Next build step or slide |
| Left arrow, right-click | Back |
| N | Speaker notes: the line to say now, the next line, and the clock |
| F | Full screen |
| P | Print version, for saving a PDF |
| Home, End | First or last slide |

The address bar shows the slide number (`#12`), so you can rehearse one part by opening that link.

### No internet in the room?

Download `star-water-deck.html` from the latest release (or build it, below) and double-click it. The whole deck is in that one file, fonts included.

## The minute

The deck opens on a title slide (our mark, group number and names, set by `group` and `lineup` in `config.ts`). It is outside the timed minute: press A, or the right arrow, to start the film.

- **0 to 11.5 s, Matt:** our star life-cycle film. Matt says three lines over it, each starting on a moment in the film: the star bursting (about 2 seconds in), its elements scattering, and the water and bottle appearing (about 8 seconds in). Our names come up under the film's last title at about 9 seconds. If the film is switched off, a drawn version tells the same story in the same time.
- **11.5 to 20 s, Riya:** 2032, "sewer water", the turn from recycled to reborn, and the name.
- **20 to 25.5 s, Alex:** the glowing bottle (hold up the real one) and how its water focuses light into the star.
- **25.5 to 36 s, Sophie:** the second-chance jobs and the two personas.
- **36 to 50.5 s, Jake:** the print and social ads, the label pop-ups, LA's vote, the signed winner and the plan for LA28.
- **50.5 to 57.5 s, Matt:** the close, the final logo, and "How is everyone?" as the last slide while the stars spin.

The 13% tap-water survey slide now sits in the appendix for questions.

Who says what is set in `lineup` in `src/content/config.ts`. The notes panel (N) shows the speaker above each line and names the next speaker at every handoff.

## Editing the script

Press **S** for the script editor: every spoken line grouped by who says it, with the slide, the speaker and how long auto-present holds the line.

- Edit a line and its hold time updates at about 3 words a second (you can change the seconds by hand). The clock at the top turns red past one minute.
- **Save script** keeps your edits in this browser, and the notes panel and auto-present use them. Cmd or Ctrl+S saves too.
- **Revert to previous save** steps back one save. **Reset to original** goes back to the script in the code (and can itself be reverted).
- Saved edits stay in the browser you made them in. To make them the deck's script for everyone, click **Copy script** and send the text to whoever updates `src/content/content.ts`.

After the last pitch slide comes the appendix (personas, media plan, the two social ads in full, the bottle, label panels, the mark, team, sources). Auto-present never runs into it; it is there for questions.

## Changing things

You only need two files, and neither needs coding knowledge beyond keeping the quote marks and commas in place.

- **`src/content/content.ts`**: every word on every slide, plus the speaker lines. Each slide has `beats`: `say` is the line and `ms` is how long auto-present holds it (1000 = 1 second). If you make a line longer, add about 330 ms per word.
- **`src/content/config.ts`**: team names and our finished pieces.

### Adding our real work

Put the file in `public/team/`, then set its path in `config.ts`:

| Setting | What to drop in |
| --- | --- |
| `hookVideo` | The opening film, as an `.mp4` (already set to `/team/star-lifecycle.mp4`). Set `hookVideoSeconds` to its length. Set `hookVideo` to `""` to use the drawn opening. |
| `art.printAds` | The two print ads (portrait, 2 by 3): `shelter` for the bus shelter case, `magazine` for the page beside it |
| `art.socialAds` | One finished social ad per phone (already set, see below): a `reel` fills the screen, a `post` is a feed picture shown whole |
| `art.contestLabels` | The three finished label designs for the contest slides (already set, see below) |
| `art.bottlePhoto` | A photo of the glowing prototype, ideally lit from behind on black |
| `art.bottle` | The two bottle renders every slide uses, lit and unlit (already set, see below) |
| `art.personaPhotos` | A portrait for each persona, 5 wide by 6 tall (already set, see below) |

Example, inside `art`: `bottlePhoto: "/team/prototype.jpg",`

### The contest labels

The pop-up, vote and winner slides show the three finished front-panel designs from our STAR WATER Figma board, credited as they are there: Claire Gi, 18, UCLA (`label-claire-gi.webp`); Grace Bishara, 19, USC (`label-grace-bishara.webp`); and Renzo Ogami, 27, Culver City (`label-renzo-ogami.webp`). The pop-up booth's board also shows three more finished designs from the Figma board, which has no designer credit for them: food (`label-food.webp`), the Hollywood hills (`label-hollywood.webp`) and LA sports (`label-sports.webp`, set in `art.boothLabels`). They were all captured from the board at their full size (790 by 648). Grace Bishara's design wins in the mockup; to change the winner, move `winner: true` in `vote.pins` in `content.ts` and update `makeAStar.credit`.

### The bottle and the people

The bottle on every slide is a render of our real bottle model, `models/star-bottle.stl`, not a drawing. The front label panel (`models/label-front.png`, the lemon panel from the label slide without its red cut line) is wrapped around it, and its star window is cut to fit the model's raised star. To remake it (for example after the model changes), install Blender 5 and run these from the project folder:

```sh
blender -b -P scripts/render-bottle.py -- lit
blender -b -P scripts/render-bottle.py -- unlit
```

Each takes about a minute and writes `public/team/bottle-lit.webp` or `bottle-unlit.webp`. The two share one camera, so the deck can fade the lit bottle in over the dark one.

The personas are real stock photographs of models, both released under CC0 1.0 on StockSnap and cropped to 5 by 6:

- Marisol: [Woman Portrait](https://stocksnap.io/photo/woman-portrait-XKNXHW017D) by Matt Moloney
- Claire: [Woman Portrait](https://stocksnap.io/photo/woman-portrait-KSXH58AKBR) by Candace McDaniel

To change one, put a new photo in `public/team/`, set its path in `art.personaPhotos`, and update the credit here and in `src/content/sources.ts`.

### The social ads

The two phones on the social slide show our finished ads:

- `social-ad-film.mp4`: our bottle film, made in Blender from the same bottle model. The deck copy is 720 by 1280. On the social slide the whole 15 second film plays on a loop without sound for as long as the slide is up, opening on the glowing star (`startAt` in `config.ts`), so auto-present shows its first second and a half. `social-ad-film-poster.jpg` is the frame the print version shows.
- `social-ad-breaking.jpg`: the tabloid feed post. "The Leak" is an outlet name we made up.

The appendix shows each ad whole on its own slide (The TikTok ad, The Instagram ad). There the film plays once from the top with its sound, then keeps looping without it; click the film to play it again with sound.

Credits and open questions for the tabloid post:

- The cameras are adapted from [Impressions before conference beginning, 43rd Munich Security Conference](https://commons.wikimedia.org/wiki/File:Msc_2007-Saturday,_09.00_-_11.00_Uhr-Moerk019_Presse.jpg) by Kai Mörk, 2007, [CC BY 3.0 Germany](https://creativecommons.org/licenses/by/3.0/de/deed.en). Keep this credit with the ad wherever it is shared.
- The event photo in the corner came from the team. Its photographer and license are not confirmed, so clear the photo and the person's likeness before using the ad outside the class pitch.
- The crossed-out OpenAI logo is a registered trademark, used here as parody. Clear it before any public campaign use.

## Running it on your computer

1. Install Node.js (version 20 or newer) from https://nodejs.org.
2. Get the code: on GitHub, click **Code**, then **Download ZIP**, and unzip it. Or clone it with Git.
3. Open a terminal in the folder and run `npm install` (once).
4. Run `npm run dev` and open http://localhost:3000.

Edits to `content.ts` or `config.ts` show up as soon as you save.

Other commands:

- `npm run build:single`: writes `dist/star-water-deck.html`, the offline one-file deck.
- `npm run check`: type check, lint (with a complexity limit) and the em dash scan. It must pass before you merge.
- `npm run present`: builds the deck and serves it like the live site.

## Saving a PDF

Press **P** (or open `/print/`), then print from Chrome with **Margins: None** and **Background graphics** turned on, and choose **Save as PDF**. Every slide prints as its own 1920 by 1080 page with its animations finished.

## Working together

- Make a branch, commit, push, and open a pull request. Never push straight to `main`.
- Your pull request merges itself once `npm run check` and the build pass, so nobody has to click Merge. This works for anyone added as a collaborator on the repo, as long as the branch lives in this repo (not a fork). If the check fails, the pull request stays open with the error on its Checks tab.
- To keep a pull request from merging while you're still working on it, open it as a draft. It merges when you click "Ready for review".
- When a pull request merges into `main`, GitHub rebuilds the live site in about a minute. If `npm run check` fails, the live site keeps the last good version.
- The team rules (design, writing and the 60 second timing) are in `CLAUDE.md`. Read it before changing slides.
