/**
 * Every source in the deck. A slide cites by key (shown in the notes panel), and the Sources slide lists them all.
 * Add a number to a slide only after its source is here.
 */
export const sources = {
  pandoBrief: {
    cite: "Pando, IYA Innovators Forum Prompt 4 brief, Dec 2026",
    title:
      "IYA Innovators Forum, Prompt 4: reclaimed drinking water campaign brief (MWD distribution by 2032, LADWP local plant, the toilet-to-tap barrier, Liquid Death case study)",
    url: "",
  },
  nasaStars: {
    cite: "NASA, Stars",
    title: "NASA Science, Stars: every star has its own life cycle, from a few million to trillions of years",
    url: "https://science.nasa.gov/universe/stars/",
  },
  esaHerschel: {
    cite: "ESA, New molecules around old stars, 2014",
    title:
      "European Space Agency, New molecules around old stars (17 June 2014): dying stars return oxygen, carbon and nitrogen made by fusion to the gas that forms the next stars",
    url: "https://www.esa.int/Science_Exploration/Space_Science/Herschel/New_molecules_around_old_stars",
  },
  mwdSurvey2024: {
    cite: "Metropolitan Water District, Pure Water Southern California resident survey, May 2024",
    title:
      "Metropolitan Water District, key findings of opinion research (presented August 19, 2024): 1,010 LA County residents to be served by Pure Water Southern California, surveyed May 19 to 30, 2024. Drinking water at home: 48% filtered tap, 36% bottled, 13% unfiltered tap, 5% other. Biggest obstacles: the yuck factor and doubts that the water will be tested correctly.",
    url: "https://mwdh2o.com/media/c5onysso/08192024-leg-6a2-presentation.pdf",
  },
  mwdPureWater: {
    cite: "Metropolitan Water District, Pure Water Southern California fact sheet, 2022",
    title:
      "Metropolitan Water District of Southern California, Pure Water Southern California fact sheet: start-up and operations in 2032, up to 150 million gallons a day, water for up to 15 million people",
    url: "https://www.mwdh2o.com/media/lhzmivii/purewater_factsheet_digital_v3-11082022.pdf",
  },
  ladwpPureWaterLA: {
    cite: "LADWP, Pure Water Los Angeles fact sheet, Feb 2026",
    title: "Los Angeles Department of Water and Power, Pure Water Los Angeles fact sheets: City goals to recycle 100% of wastewater and source 70% of water locally",
    url: "https://www.ladwp.com/sites/default/files/2026-02/Updated_PWLA%20Factsheets%20(2.10.26).pdf",
  },
  la28Dates: {
    cite: "IOC, LA28 Games dates",
    title: "International Olympic Committee, LA28 countdown begins as Olympic Games dates confirmed for 14 to 30 July 2028",
    url: "https://olympics.com/ioc/news/la28-countdown-begins-as-olympic-games-dates-confirmed-for-14-to-30-july",
  },
  teamPrototype: {
    cite: "Team prototype, Dec 2026",
    title: "Our glowing bottle prototype: 1 mm clear PETG vacuum-formed over a 3D-printed buck at IYA; label panels 95.8 by 77.0 mm",
    url: "",
  },
  photos: {
    cite: "Photos: StockSnap (CC0) and Kai M\u00f6rk (CC BY 3.0 DE)",
    title:
      "Persona photos of stock models by Matt Moloney and Candace McDaniel. Camera imagery in the social ad adapted from Kai M\u00f6rk, Munich Security Conference, 2007 (links in the README)",
    url: "",
  },
} as const;

export type SourceId = keyof typeof sources;
