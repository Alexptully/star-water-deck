# Brief: Star Water, IYA Innovators Forum, Prompt 4

Pitch date: December 14, 2026. Length: 60 seconds, one slide every one to three seconds, with an appendix for questions.

## The prompt

Source: the Pando Prompt 4 brief (PDF handed out in class).

The Metropolitan Water District (MWD) plans to distribute purified water for drinking by 2032 through its Pure Water program, and the Los Angeles Department of Water and Power (LADWP) aims to have its own local water recycling plant running by the end of next year (2027). Pando, as the client, wants a cohesive advertising campaign that normalizes drinking reclaimed water and makes it attractive. It must work for LA's whole range of communities, from disadvantaged to elite, including communities with fresh memories of mistreatment by public agencies. The product needs a short, counterintuitive name.

## Required, and where each one is

Every item below is on screen, and each slide's notes (N) name the one it covers.

| Requirement | Slide |
| --- | --- |
| Title treatment (the product name) | Star Water (logo and wordmark); appendix: The mark |
| Label on the bottle | It shines like a star, How it glows; appendix: Label panels, How the bottle works |
| Print ad | Print ad |
| Social media ad (one or more) | Social media ad; appendix: The TikTok ad, The Instagram ad |
| One unconventional or guerrilla approach | The label pop-up, The label vote, Make them a star; appendix: How the label contest works |
| Where and when the ads run | Print ad and Social media ad (where and when), Placement and launch; appendix: Media plan |
| At least two personas | Persona: Marisol, Persona: Claire; appendix: Personas in detail |
| Appendix | Appendix and the slides after it |

## The idea

- **Name:** Star Water. Chosen after about an hour of brainstorming over Dino, Palms Water, H2 Whoa, Wishwater, Lumi, Second Water, Gleam, Glimmer and Reverie.
- **Hook:** stars die and scatter the elements that make new stars; the oxygen in every water molecule was made inside a star, so every drop of water is already stardust. Tagline: "Made with stardust."
- **Reframe:** never say "recycled". The water is reborn, the way stars are.
- **LA:** the city of stars and dreams. Star Water is for people with dreams within reach who need one extra push, across every income level.
- **People:** bottled by Angelenos who need a second chance: people in recovery, people rebuilding after incarceration or overcoming homelessness, and young adults leaving foster care. A Homeboy Industries tie-in is possible but not confirmed.
- **Label:** anyone in LA can design a label on the theme "star", and the whole community votes on the winner. "Water" sits tiny under "Star", the way Liquid Death sets "mountain water".
- **Bottle:** a vacuum-formed clear PETG bottle (1 mm sheet, 20 by 18 inches, over a 3D-printed buck) with water-filled dome lenses that focus light onto an eight-point star on the back label, so the bottle glows.
- **Guerrilla:** the label contest. Star Water pop-ups travel across LA, and anyone can submit a label design on the theme "star". Everyone votes on the winner, so the community makes the ad instead of a media buy. Entrants can add their name, and a winning design prints with it, so we make the designer a star. Winning labels go on sale near LA28 venues in July 2028. We frame the contest around one community and second chances, not separate neighborhoods.

## Personas

Both are personas built from the brief's description of LA's communities. Swap in details from real conversations if the team has them.

- **Marisol, 29, Boyle Heights.** Line cook saving for her own food truck. Her family never trusted the tap. She trusts neighbors, not agencies.
- **Claire, 44, Santa Monica.** Creative director. Buys premium water partly for the bottle and pays for a story she can retell.

## Statistics and sources

Every number on a slide is listed here and in `src/content/sources.ts`.

| Fact | Source |
| --- | --- |
| Stars live from a few million to trillions of years ("billions of years" on the slide) | NASA, Stars: https://science.nasa.gov/universe/stars/ |
| Dying stars return oxygen made by fusion to the gas that forms new stars | ESA, New molecules around old stars (2014): https://www.esa.int/Science_Exploration/Space_Science/Herschel/New_molecules_around_old_stars |
| Pure Water Southern California starts up in 2032; up to 150 million gallons a day | MWD fact sheet: https://www.mwdh2o.com/media/lhzmivii/purewater_factsheet_digital_v3-11082022.pdf, and the Pando brief |
| LADWP aims to open its local plant by the end of 2027 | The Pando brief |
| LA28 Olympics run July 14 to 30, 2028 | IOC: https://olympics.com/ioc/news/la28-countdown-begins-as-olympic-games-dates-confirmed-for-14-to-30-july |
| Label panels are 95.8 by 77.0 mm | The team's Figma file |

## Placeholders (all in `src/content/config.ts`)

- `hookVideo`: the 11.5 second star life-cycle film (with music and its own captions; Matt talks over it), now in `public/team/star-lifecycle.mp4`. Set it to an empty string to use the drawn opening, which runs the same 11.5 seconds.
- `art.printAds`, `art.socialAds`, `art.contestLabels`, `art.bottlePhoto`: the team's finished pieces (Sophie and Riya: label and print ad; Jake and Matt: social ads; Alex: the prototype photo). Each one replaces the drawn mockup on its slide.
- `team`, `teamName`: names and how everyone is doing (the "How is everyone?" slide that ends the pitch).

## Team

Alex (glowing bottle, guerrilla, deck), Sophie and Riya (label and print ad), Jake and Matt (social ads).
