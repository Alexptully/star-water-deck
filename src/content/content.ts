import type { PlaceId } from "@/lib/la";

/**
 * Every slide's words, numbers and speaker lines live here, in deck order.
 *
 * Each slide has `beats`: one per build step. `say` is the line to speak while that step is on screen,
 * and `ms` is how long auto-present (the A key) holds the step. The pitch beats add up to one minute;
 * the notes panel (N) shows the running total. Change a line, then re-time its beat at about
 * 3 words a second.
 */
export type Beat = { say: string; ms: number };

/* ---------------------------------------------------------------- The hook: how stars make water
 * The team's star life-cycle film (config.hookVideo, 11.5 seconds) opens the pitch. These five drawn
 * slides tell the same story and stand in for it when no film is set; their beats add up to the same
 * 11.5 seconds, so switching between the two leaves the minute unchanged. */

/** The title slide, up while we walk on. It is not part of the timed minute. */
export const titleSlide = {
  beats: [{ say: "", ms: 2000 }],
  notes: ["Up before we start, outside the timed minute. Press A to start auto-present from the film, or the right arrow to start the film by hand."],
};

export const hookVideo = {
  title: "The life of a star",
  /** Shown before our names under the film's last title. */
  credits: "Made by",
  /**
   * Matt talks over the film. Each line starts on a moment in it, so the three beats add up to the film's
   * 11.5 seconds: the star bursts at about 2.4 s, the elements fly until about 5 s, the water drop forms
   * near 6 s and the bottle rises at 8 s.
   */
  beats: [
    { say: "The end of a star is the beginning of something new.", ms: 4300 },
    { say: "Its elements travel across the universe, forming new possibilities.", ms: 3500 },
    { say: "Even the water we drink has a story of rebirth.", ms: 3700 },
  ],
  notes: [
    "Cues from the film: the star explodes, its elements scatter across the universe, then water forms and the bottle is revealed.",
    "Start the first line as the star bursts, about 2 seconds in.",
    "Our names come up under the film's last title at about 9 seconds.",
  ],
};

export const ignite = {
  headline: "Stars shine for billions of years",
  beats: [{ say: "Stars shine for billions of years.", ms: 2000 }],
};

export const burst = {
  headline: "When a star dies, it scatters what it made",
  beats: [{ say: "When one dies, it scatters what it made,", ms: 2700 }],
};

export const reborn = {
  headline: "That dust becomes new stars",
  beats: [{ say: "and that dust builds new stars.", ms: 2000 }],
};

export const oxygen = {
  headline: "The oxygen in water was made inside a star",
  atoms: { oxygen: "O", hydrogen: "H" },
  beats: [{ say: "The oxygen in water was made inside a star.", ms: 3200 }],
};

export const stardust = {
  headline: "Water is already stardust",
  beats: [{ say: "Water is already stardust.", ms: 1600 }],
};

/* ---------------------------------------------------------------- The problem */

export const year = {
  /** Start-up year for Pure Water Southern California (MWD fact sheet) and the brief's 2032 date. */
  year: 2032,
  countFrom: 2026,
  caption: "Purified wastewater could reach Southern California’s taps.",
  beats: [{ say: "By 2032, reclaimed water could reach our taps.", ms: 2700 }],
};

export const nickname = {
  phrase: "Sewer water",
  caption: "But what comes to mind?",
  beats: [{ say: "But, its reputation remains.", ms: 1700 }],
  notes: ["The brief calls this the \"toilet to tap\" barrier: people picture sewage before they hear anything about purification."],
};

/** How the people Pure Water will serve drink water at home today (mwdSurvey2024). */
export const trust = {
  share: 13,
  caption: "of the people Pure Water will serve drink straight from the tap",
  /** Each share is rounded in the survey, so they add to 102; the bar draws them in proportion. */
  habits: [
    { label: "straight from the tap", share: 13, ours: true },
    { label: "filtered at home", share: 48 },
    { label: "bottled", share: 36 },
    { label: "other", share: 5 },
  ],
  beats: [{ say: "and only 13 percent here drink straight from the tap.", ms: 2700 }],
  notes: [
    "From Metropolitan Water District's own survey of 1,010 LA County residents that Pure Water will serve (May 2024): 48% filter their tap water at home, 36% mostly drink bottled water and only 13% drink it straight from the tap.",
    "The same research names the yuck factor and doubts that the water will be tested correctly as the biggest obstacles. The reborn story answers the first, and the bottling jobs and label contest build the second.",
  ],
};

/* ---------------------------------------------------------------- The reframe and the name */

export const reframe = {
  oldWord: "Recycled",
  newWord: "Reborn",
  beats: [{ say: "What if we gave it a second chance?", ms: 2500 }],
};

export const name = {
  wordmark: "Star",
  wordmarkSmall: "water",
  beats: [{ say: "Introducing STAR Water.", ms: 1600 }],
  notes: [
    "The mark is the team's SW monogram from Figma: the W points like a star, the S orbits it, and a four-point star rises behind both.",
    "“Water” stays tiny, the way Liquid Death sets “mountain water” under its name.",
  ],
};

/* ---------------------------------------------------------------- The product */

export const glow = {
  headline: "Hold it to the light. Watch it shine.",
  beats: [{ say: "Making reclaimed water desirable,", ms: 1600 }],
  notes: [
    "The bottle glows when light hits it. The water-filled dome in the shell works as a lens: it gathers the light and focuses it into the star on the label, so the star lights up. A window, a phone flashlight or a stage light all work, and the LED in its base does the same job on stage.",
    "Hold up the real bottle now, toward the brightest light in the room.",
    "The drawing is the prototype: a 64 mm round PETG shell, crystal facets above and below the label band, and the raised eight-point north star in the label's window.",
  ],
};

export const lens = {
  headline: "Powered by light. Illuminated by water",
  labels: {
    light: "Light",
    lens: "Dome lens",
    water: "Water",
    screen: "Back label glows",
  },
  beats: [{ say: "our bottle uses water itself to focus light and illuminate a star.", ms: 3700 }],
};

export const popUp = {
  headline: "Every neighborhood has a star",
  subline: "Design your own label at our pop-ups",
  editions: [
    { place: "boyleHeights", motif: "papel", palette: "lemon" },
    { place: "santaMonica", motif: "wheel", palette: "sky" },
    { place: "leimertPark", motif: "drum", palette: "gold" },
    { place: "vanNuys", motif: "plane", palette: "sky" },
    { place: "watts", motif: "towers", palette: "lemon" },
    { place: "highlandPark", motif: "palm", palette: "gold" },
  ] as Array<{ place: PlaceId; motif: LabelMotif; palette: LabelPalette }>,
  beats: [{ say: "we invite every neighborhood to design its own label.", ms: 3000 }],
  notes: [
    "The label contest is our guerrilla approach: it buys no ad space, because the community makes the ad itself.",
    "A Star Water booth pops up around LA with blank labels and markers. Anyone can drop a design on the theme \"star\" into the box.",
  ],
};

/** The finished contest designs, by designer (their images are in config.art.contestLabels). */
export type ContestLabelId = "claireGi" | "graceBishara" | "renzoOgami";

export type LabelMotif = "papel" | "wheel" | "drum" | "plane" | "towers" | "palm" | "none";
export type LabelPalette = "lemon" | "sky" | "gold";

export const vote = {
  headline: "Designed by LA. Chosen by LA.",
  /**
   * The three finished label designs from our Figma board, each pinned where its designer is from, with a
   * card that credits them. `label` picks the design in config.art.contestLabels; `motif` and `palette`
   * draw a stand-in if that image is empty. `from` is how the board credits them. A mockup of the vote.
   */
  pins: [
    { label: "claireGi", place: "westwood", motif: "palm", palette: "gold", designer: { name: "Claire Gi", age: 18, from: "UCLA" } },
    { label: "graceBishara", place: "universityPark", motif: "wheel", palette: "sky", winner: true, designer: { name: "Grace Bishara", age: 19, from: "USC" } },
    { label: "renzoOgami", place: "culverCity", motif: "none", palette: "lemon", designer: { name: "Renzo Ogami", age: 27, from: "Culver City" } },
  ] as Array<{ label: ContestLabelId; place: PlaceId; motif: LabelMotif; palette: LabelPalette; winner?: boolean; designer: { name: string; age: number; from: string } }>,
  beats: [{ say: "LA chooses its favorites,", ms: 1600 }],
  notes: ["The three designs and their credits come from our STAR WATER Figma board. Grace Bishara's wins in this mockup, and her name goes on the label on the next slide."],
};

/* ---------------------------------------------------------------- The people */

export const jobs = {
  headline: "Second chances aren't just for water",
  subline: "Creating employment opportunities for Angelenos",
  /** Who gets the bottling jobs, in the order the stars rise on the slide. */
  groups: ["People in recovery", "Rebuilding after incarceration", "Overcoming homelessness", "Young adults leaving foster care"],
  beats: [
    { say: "And second chances aren't just for water.", ms: 2300 },
    { say: "Through paid training and employment, we're helping Angelenos overcome barriers and pursue their dreams.", ms: 4500 },
  ],
  notes: [
    "The brief mentions a possible Homeboy Industries tie-in. If it happens, this is the slide it belongs on.",
  ],
};

export type Persona = {
  name: string;
  age: number;
  place: PlaceId;
  work: string;
  belief: string;
  details: Array<{ label: string; value: string }>;
};

export const marisol: Persona & { beats: Beat[] } = {
  name: "Marisol",
  age: 29,
  place: "boyleHeights",
  work: "Line cook saving for her own food truck",
  belief: "Trusts her community",
  details: [
    { label: "Water today", value: "She buys gallon jugs because her family never trusted the tap" },
    { label: "What she needs", value: "Proof from people she knows, not from an agency" },
    { label: "Where she meets us", value: "The label pop-up on her block, Metro bus shelters, TikTok" },
    { label: "What wins her", value: "Neighbors on the bottling line and a label someone from her community designed" },
  ],
  beats: [{ say: "connecting with community-driven consumers,", ms: 2100 }],
};

export const claire: Persona & { beats: Beat[] } = {
  name: "Claire",
  age: 44,
  place: "santaMonica",
  work: "Creative director at a design studio",
  belief: "Values design with meaning",
  details: [
    { label: "Water today", value: "Premium still and sparkling brands, chosen partly for the bottle" },
    { label: "What she needs", value: "Something worth putting on the table, with a story she can retell" },
    { label: "Where she meets us", value: "LA Magazine, Instagram Reels, the LA28 Olympics" },
    { label: "What wins her", value: "A bottle that glows and limited labels by local artists" },
  ],
  beats: [{ say: "and those who value purposeful design.", ms: 2000 }],
};

/* ---------------------------------------------------------------- The campaign */

/** Labels for the where-and-when block on the campaign slides. */
export const placementLabels = { where: "Where", when: "When" };

export const printAd = {
  heading: "Print Ad",
  where: "LA Magazine + Metro Bus Shelters",
  when: "From Earth Day, April 22, 2027",
  poster: {
    headline: "Made with stardust",
    body: "Every drop of water is already stardust. Ours came back for a second life.",
  },
  beats: [{ say: "Launching on Earth Day through magazines and bus shelters,", ms: 3000 }],
};

export const social = {
  heading: "Social Media Ads",
  where: "TikTok + Instagram Reels",
  when: "Weekly from April 2027",
  story: {
    series: "Take two",
    caption: "Not just recycled. Reborn.",
    handle: "starwater.la",
    sound: "Original sound: Take two",
  },
  /** What the app screens around the two finished ads say. The apps show no counts, so no numbers are made up. */
  apps: {
    sponsored: "Sponsored",
    tiktok: {
      tabs: { following: "Following", forYou: "For You" },
      hashtags: "#StarWater #SecondChance #LosAngeles",
      nav: { home: "Home", friends: "Friends", inbox: "Inbox", profile: "Profile" },
    },
    instagram: {
      action: "Learn more",
      caption: "LA’s own water, purified and reborn. Read the whole story.",
      more: "more",
      nav: { home: "Home", search: "Search", post: "New post", reels: "Reels", profile: "Profile" },
    },
  },
  drop: {
    title: "LA, pick the next label",
    action: "Vote for the next label",
  },
  beats: [{ say: "Instagram and TikTok,", ms: 1600 }],
};

export const makeAStar = {
  headline: "Everyone deserves a chance to shine",
  /** The vote's winner, from the Figma board. */
  credit: "Designed by Grace Bishara",
  creditLine: "Star Water label contest winner",
  beats: [{ say: "giving winning artists recognition on every bottle,", ms: 2500 }],
  notes: [
    "Signing is optional. Anyone who wants credit adds their name when they submit, and if their design wins, the name prints with it on every bottle that carries the design.",
    "Grace Bishara's design is the winner in this mockup. To show a different winner, move `winner: true` to another pin on the vote slide and change this credit.",
  ],
};

export const launch = {
  heading: "Placement and launch",
  milestones: [
    { when: "April 22, 2027", what: "Earth Day launch: print, social and the first label pop-ups" },
    { when: "Late 2027", what: "LADWP aims to open its local purification plant" },
    { when: "July 14, 2028", what: "LA28 Olympics: winning labels on sale near every venue" },
    { when: "2032", what: "Purified water reaches Southern California taps" },
  ],
  beats: [{ say: "with plans to showcase their designs at LA28.", ms: 2700 }],
};

/* ---------------------------------------------------------------- The close */

export const close = {
  line: "A second chance at water, and at life",
  beats: [{ say: "Because where you come from doesn't define", ms: 2300 }],
};

export const end = {
  tagline: "Made with stardust",
  beats: [{ say: "what you can become.", ms: 1600 }],
};

/* ---------------------------------------------------------------- Appendix */

export const appendix = {
  heading: "Appendix",
  line: "The detail behind the minute",
  contents: ["Personas", "Media plan", "Social ads in full", "Label contest", "How the bottle glows", "Label panels", "Brand", "Sources"],
  beats: [{ say: "The appendix holds the detail for questions.", ms: 3000 }],
};

export const personaDetail = {
  heading: "The two personas",
  beats: [
    {
      say: "Marisol and Claire sit at the two ends of the brief: a community with reasons to distrust the tap, and a buyer who pays for premium water.",
      ms: 4000,
    },
  ],
  notes: ["Both are personas, built from the brief's description of LA's communities. Swap in details from real conversations if the team has them."],
};

export const mediaPlan = {
  heading: "Where and when every piece runs",
  columns: ["Piece", "Where", "When", "Who it reaches"],
  rows: [
    ["Title treatment and label", "Every bottle, with limited labels designed by the community", "From launch", "Everyone who picks one up"],
    ["Print ad", "LA Magazine and Metro bus shelters", "From April 2027", "Claire in print, Marisol at the bus stop"],
    ["Social media ad", "TikTok and Instagram Reels: Take two stories and label drops", "Weekly from April 2027", "Both, and their friends"],
    ["Guerrilla: the label contest", "Pop-ups across LA where anyone can submit a design; winning labels near LA28 venues", "Opens April 22, 2027, peaking July 2028", "Anyone who stops by, then Marisol and her neighbors"],
  ],
  beats: [{ say: "Every piece has a place and a date.", ms: 3000 }],
};

/** The two finished social ads, each shown whole on its own appendix slide. */
export const socialAdsInFull = {
  tiktok: {
    heading: "The TikTok ad",
    facts: [
      { label: "What it is", value: "A 15-second film, rendered in 3D from our real bottle model" },
      { label: "Where", value: "TikTok and Instagram Reels" },
      { label: "When", value: "Weekly from April 2027" },
    ],
    beats: [{ say: "This is the whole TikTok ad, a 3D render of our real bottle.", ms: 3000 }],
    notes: ["The film plays once with its sound when the slide opens, then keeps looping without it. Click the film to play it again with sound."],
  },
  instagram: {
    heading: "The Instagram ad",
    facts: [
      { label: "What it is", value: "One picture for the feed, laid out as a tabloid front page" },
      { label: "Where", value: "Instagram" },
      { label: "When", value: "Weekly from April 2027" },
    ],
    beats: [{ say: "And this is the whole Instagram ad, a tabloid front page.", ms: 3000 }],
  },
};

export const secondChances = {
  heading: "Turning Second Chances into Real Opportunities",
  pillars: [
    {
      label: "Employment",
      title: "Creating Opportunities",
      accent: "pink",
      points: [
        "Prioritize hiring Angelenos who face barriers to employment.",
        "Partner with local organizations to connect individuals with job opportunities.",
        "Provide paid training and hands-on experience in production, distribution, marketing and community events.",
        "Help individuals develop skills to pursue their own dreams.",
      ],
    },
    {
      label: "Community",
      title: "Creating Recognition",
      accent: "gold",
      points: [
        "Invite Angelenos to express their creativity through neighborhood label competitions.",
        "Give communities a voice through citywide voting.",
        "Showcase winning artists’ names and designs on Star Water bottles.",
        "Give local talent a platform for recognition beyond their neighborhoods.",
      ],
    },
  ] as Array<{ label: string; title: string; accent: "pink" | "gold"; points: string[] }>,
  purpose: {
    label: "Our Shared Purpose.",
    text: "While our employment initiative creates pathways to opportunity, our label campaign creates pathways to recognition. Both challenge the barriers that prevent people from reaching their full potential.",
    close: "Everyone deserves a chance to shine.",
  },
  beats: [{ say: "The jobs create opportunity, and the label contest creates recognition.", ms: 3000 }],
};

export const contestDetail = {
  heading: "How the label contest works",
  steps: [
    { label: "Pop-up", value: "A Star Water booth travels across LA with blank labels, markers and a submission box" },
    { label: "Submit", value: "Anyone can drop in a design on the theme \"star\"" },
    { label: "Vote", value: "Everyone votes on the designs, online and at the pop-ups" },
    { label: "Sign", value: "Entrants can add their name, and a winning design prints with its designer's name" },
    { label: "Shelves", value: "Winning designs go on Star Water bottles, then on sale near LA28 venues in July 2028" },
  ],
  stars: [
    "pacoima",
    "vanNuys",
    "northHollywood",
    "burbank",
    "glendale",
    "pasadena",
    "highlandPark",
    "silverLake",
    "hollywood",
    "koreatown",
    "downtown",
    "boyleHeights",
    "westwood",
    "santaMonica",
    "venice",
    "culverCity",
    "leimertPark",
    "inglewood",
    "huntingtonPark",
    "watts",
    "compton",
    "elMonte",
    "whittier",
    "longBeach",
    "sanPedro",
  ] as PlaceId[],
  labeled: ["pacoima", "pasadena", "boyleHeights", "santaMonica", "watts", "longBeach"] as PlaceId[],
  beats: [{ say: "Every pop-up ends in a vote and a signed winner.", ms: 3000 }],
};

export const bottleBuild = {
  heading: "How the glowing bottle works",
  parts: [
    { label: "Shell", value: "A 64\u00a0mm round bottle, about 206\u00a0mm tall with its cap, vacuum-formed in 1\u00a0mm clear PETG over a 3D-printed buck" },
    { label: "Halves", value: "Front and back are formed separately, trimmed, and joined with two-part epoxy at the flange" },
    { label: "Lens", value: "The dome at the center of the north star fills with water and focuses light to a point on the back label" },
    { label: "Shimmer", value: "The eight rays are sharp ridges with angled faces, so they flash as the bottle or the light moves" },
    { label: "Glow screen and light", value: "The back label stays opaque white or silver; an LED in the base lights the star on stage" },
  ],
  beats: [{ say: "The shell is formed plastic; the water inside does the focusing.", ms: 3000 }],
};

export const labelPanels = {
  heading: "The label panels",
  front: { title: "Front panel, 95.8 by 77.0 mm", note: "The red outline is cut out, a star window over the lenses" },
  back: { title: "Back panel, 95.8 by 77.0 mm", note: "Keep it opaque white or silver: it is the glow screen" },
  print: "Print at 100% scale. Panels sit between the seams, bottom edge 1 mm above the lower facet base.",
  beats: [{ say: "Sophie and Riya's panels wrap the bottle between its seams.", ms: 3000 }],
};

export const brand = {
  heading: "The mark",
  pieces: [
    { label: "Star", value: "The four-point star that rises behind the letters" },
    { label: "W", value: "Pointed at every tip, like the star behind it" },
    { label: "S", value: "An orbit that circles the W" },
  ],
  swatches: [
    { token: "--color-navy", name: "Navy" },
    { token: "--color-orbit", name: "Orbit blue" },
    { token: "--color-gold", name: "Star gold" },
    { token: "--color-sky", name: "Sky" },
    { token: "--color-lemon", name: "Lemon" },
    { token: "--color-night", name: "Film space" },
    { token: "--color-pink", name: "Film pink" },
    { token: "--color-aqua", name: "Film aqua" },
  ],
  typeface: "Set in Overpass, an open take on Highway Gothic, the lettering on LA's freeway signs, and Atkinson Hyperlegible Next, drawn for low-vision readers by the Braille Institute in Los Angeles",
  rejectedLabel: "Names we tried first",
  rejected: ["Dino", "Palms Water", "H2 Whoa", "Wishwater", "Lumi", "Second Water", "Gleam", "Glimmer", "Reverie"],
  why: "Star ties the pieces together: LA as the city of stars, stars that die and come back, and people who are ready to shine.",
  beats: [{ say: "We tried nine names before Star.", ms: 3000 }],
};

export const teamSlide = {
  heading: "How is everyone?",
  beats: [{ say: "(No line. Let the stars spin.)", ms: 3000 }],
};

export const sourcesSlide = {
  heading: "Sources",
  beats: [{ say: "Every number in the deck comes from these.", ms: 3000 }],
};
