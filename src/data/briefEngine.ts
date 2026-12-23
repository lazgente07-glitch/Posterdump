import type { FontRecommendation, PosterBrief, PosterFormat, SkillLevel } from "../types/poster";
import { generateRandomMutedPalette } from "../utils/colorExtractor";

interface BriefTemplate {
  format: PosterFormat;
  genre: string;
  title: string;
  subtitle: string;
  tagline: string;
  dimensions: string;
  clientOrStudio: string;
  metaLine: string;
  creditsLine: string;
  summary: string;
  mandatoryElements: string[];
  practiceTips: string[];
  researchQueries: string[];
  layoutPreset: PosterBrief["layoutPreset"];
}

export const BRIEF_TEMPLATES: BriefTemplate[] = [
  {
    format: "event",
    genre: "Fashion Archive Show",
    title: "Form & Drape 01",
    subtitle: "Archival tailoring & silver-gelatin lookbook preview",
    tagline: "Unstructured wool, quiet silhouettes, sharp silver frames.",
    dimensions: "A3 Print (297 × 420 mm)",
    clientOrStudio: "Maison Archive Studio",
    metaLine: "October 18–26 · 11 AM – 7 PM",
    creditsLine: "Gallery Annex 02 · RSVP Required · Catalogue Available",
    summary:
      "Design a sleek lookbook exhibition poster balancing high-fashion italic serif type with brushed-silver Y2K chrome details. Keep saturation low so textures of wool, stone, and metal stand out.",
    mandatoryElements: [
      "Refined exhibition title with clear visual dominance",
      "Exhibition dates, hours, and annex room number",
      "Mention of the archival tailoring preview",
      "Minimalist RSVP note styled in a crisp monospace font",
    ],
    practiceTips: [
      "Combine one italic high-contrast serif with a tiny tracked monospace label.",
      "Frame your photograph inside a sharp 1px grey border with generous outer padding.",
      "Use charcoal, bone white, and one desaturated slate or taupe accent.",
      "Align every secondary detail cleanly to a strict 2-column vertical guide.",
    ],
    researchQueries: [
      "Helmut Lang minimalism",
      "Fashion editorial typography",
      "Y2K graphic design chrome",
      "Silver gelatin photography",
    ],
    layoutPreset: "editorial",
  },
  {
    format: "movie",
    genre: "Indie Drama",
    title: "After the Last Ferry",
    subtitle: "An intimate overcast European drama",
    tagline: "Some departures only happen once the boulevard goes quiet.",
    dimensions: "One-Sheet (27 × 40 in)",
    clientOrStudio: "Northline Pictures",
    metaLine: "A Film by Hana Takahashi",
    creditsLine: "Starring Kenji Sato & Nora Lind · 98 Min · Select Cinemas",
    summary:
      "Create a poetic theatrical poster for a quiet indie film shot under diffused overcast light. Focus on balancing calm desaturated photography, generous negative space, and delicate serif hierarchy.",
    mandatoryElements: [
      "Film title set in an expressive editorial serif",
      "Single-line tagline placed above or below the title",
      "Lead cast names and director credit",
      "Clean bottom billing block with runtime",
    ],
    practiceTips: [
      "Apply a soft dark gradient scrim behind ivory text over misty highlights.",
      "Keep the visual focal point along the lower third so text breathes above.",
      "Skip heavy drop shadows—scale contrast and letter spacing feel more cinematic.",
      "Space out the director credit slightly for classic festival elegance.",
    ],
    researchQueries: [
      "Arthouse film poster",
      "French New Wave cinema",
      "Minimalist movie poster",
      "Film noir lighting",
    ],
    layoutPreset: "minimal",
  },
  {
    format: "event",
    genre: "Listening Salon",
    title: "Evening in Plaster & Brass",
    subtitle: "Intimate chamber jazz & ambient listening night",
    tagline: "Low lighting, tailored silence, and late-autumn horns.",
    dimensions: "A3 Print (297 × 420 mm)",
    clientOrStudio: "Atelier Mercer",
    metaLine: "Friday, Nov 6 · Doors 8:00 PM",
    creditsLine: "Rue de l'Ouest Studio · Entry $18 · Limited Seating",
    summary:
      "Build a restrained evening salon poster inspired by Paris loft listening clubs and monochrome vinyl sleeves. Pair sharp hairline dividers with calm tonal greys and one muted warm umber accent.",
    mandatoryElements: [
      "Event headline visible from across the room",
      "Date, door time, and studio address",
      "Clear mention of live chamber ensemble",
      "Admission price and limited-seating note",
    ],
    practiceTips: [
      "Study classic Blue Note sleeves: generous margins and confident asymmetry.",
      "Use tabular numbers so dates, times, and ticket prices line up crisply.",
      "Limit your artwork to three tonal values (dark ink, mid pewter, paper bone).",
      "Keep body copy under two short lines per block.",
    ],
    researchQueries: [
      "Blue Note Records",
      "Swiss Style graphic design",
      "Chamber jazz history",
      "Minimalist concert poster",
    ],
    layoutPreset: "editorial",
  },
  {
    format: "event",
    genre: "Art Exhibition",
    title: "Quiet Specimens",
    subtitle: "Stoneware, flora & morning light studies",
    tagline: "Objects shaped slowly for still interiors.",
    dimensions: "B2 Gallery Print (500 × 700 mm)",
    clientOrStudio: "Fondation Annex",
    metaLine: "Nov 6 – Jan 24 · Free Entry",
    creditsLine: "West Gallery · Tue–Sun 10 AM – 6 PM · Curated by M. Alvarez",
    summary:
      "Compose a serene gallery exhibition poster focused on travertine textures, soft shadows, and disciplined whitespace. Great practice for resisting clutter while keeping info crisp.",
    mandatoryElements: [
      "Exhibition title and concise subtitle",
      "Run dates and weekly opening hours",
      "Gallery wing location and admission status",
      "Generous outer margins all around",
    ],
    practiceTips: [
      "Set inner margins to at least 8% of the poster width.",
      "Pair one expressive serif headline with a quiet neutral sans body.",
      "Keep accent ink under 10% of the total poster surface.",
      "Align small museum hours flush-left with the exhibition title.",
    ],
    researchQueries: [
      "Stoneware ceramics",
      "Wabi-sabi aesthetic",
      "Exhibition design",
      "Botanical illustration",
    ],
    layoutPreset: "bold-band",
  },
  {
    format: "movie",
    genre: "Fashion Documentary",
    title: "Pattern No. 14",
    subtitle: "Inside a quiet Tokyo pattern-making house",
    tagline: "Every seam is a memory folded twice.",
    dimensions: "Festival Print (50 × 70 cm)",
    clientOrStudio: "Kuroki Documentaries",
    metaLine: "Directed by Mei-Ling Zhou",
    creditsLine: "Official Selection · 84 Min · Original Score by Leo Cruz",
    summary:
      "Design a crisp documentary festival poster spotlighting scissors, chalk marks, and draped linen. Mix archival drafting lines with subtle Y2K monospace labels for an editorial feel.",
    mandatoryElements: [
      "Documented title with refined editorial contrast",
      "Official selection or festival year line",
      "Director and composer credits",
      "Subtle archival catalogue number",
    ],
    practiceTips: [
      "Use thin dashed guide lines reminiscent of tailor chalk markings.",
      "Keep photos desaturated so delicate thread or paper highlights stand out.",
      "Place the title in the upper half and group credits neatly at the foot.",
      "Balance italic serif accents with upright sans details.",
    ],
    researchQueries: [
      "Pattern making fashion",
      "Japanese fashion design",
      "Documentary film",
      "Editorial grid layout",
    ],
    layoutPreset: "split",
  },
  {
    format: "movie",
    genre: "Retro Sci-Fi Mystery",
    title: "Signal on Channel 09",
    subtitle: "A late-night analog broadcast thriller",
    tagline: "Every night at 2:14 AM, the test pattern speaks back.",
    dimensions: "One-Sheet (27 × 40 in)",
    clientOrStudio: "Static Window Films",
    metaLine: "Directed by Tomas Novak",
    creditsLine: "Maya Brooks · Devon Park · 104 Min · 35mm Restoration",
    summary:
      "Design a cool-toned mystery poster inspired by brushed-silver CRTs, muted phosphor greys, and early 2000s broadcast interfaces. Avoid loud neon—lean into fog, glass, and steel.",
    mandatoryElements: [
      "Title styled with geometric or technical poise",
      "Intriguing one-sentence tagline hook",
      "Central symmetrical focal motif",
      "Director and theatrical billing line",
    ],
    practiceTips: [
      "Pair deep slate shadows with cool silver and one washed ice-blue tone.",
      "Center-aligned layouts naturally feel ominous and archival.",
      "Keep the channel number visually linked to the main title.",
      "Add subtle grid lines only after your typography hierarchy already works.",
    ],
    researchQueries: [
      "Test card television",
      "Retrofuturism art",
      "Saul Bass posters",
      "Analog video art",
    ],
    layoutPreset: "editorial",
  },
  {
    format: "event",
    genre: "Print & Zine Fair",
    title: "Paper & Silver Issue",
    subtitle: "Independent fashion zines, photography & monographs",
    tagline: "Forty small presses. Matte stock. One weekend.",
    dimensions: "A2 Street Poster (420 × 594 mm)",
    clientOrStudio: "Staple & Fold Society",
    metaLine: "Nov 14–15 · 11 AM – 6 PM",
    creditsLine: "Civic Annex Hall · Free Entry · Limited Tote Editions",
    summary:
      "Create a refined independent zine fair poster inspired by 2001 Japanese print magazines and brushed-metal webzines. Organize dense schedule details with crisp ruled tables.",
    mandatoryElements: [
      "Clear fair title and free admission note",
      "Weekend dates and exact open hours",
      "Hall address and access info",
      "Short note on featured zine presses",
    ],
    practiceTips: [
      "Group date, time, and location inside one clean bordered footer band.",
      "Try monochrome photography paired with cool metallic grey borders.",
      "Use strong scale contrast between display title and tiny caption details.",
      "Preview your poster at 25% zoom to verify quick street-level readability.",
    ],
    researchQueries: [
      "Zine publishing history",
      "Risograph printing",
      "Art book fair",
      "Independent magazine",
    ],
    layoutPreset: "split",
  },
  {
    format: "event",
    genre: "Architecture Lecture",
    title: "Concrete & Daylight",
    subtitle: "Evening symposium on quiet brutalist interiors",
    tagline: "How bare surfaces hold afternoon light.",
    dimensions: "A3 Studio Poster (297 × 420 mm)",
    clientOrStudio: "Civic Design Forum",
    metaLine: "Thursday, Dec 3 · 6:30 PM",
    creditsLine: "Auditorium B · Open Registration · Live Q&A",
    summary:
      "Design an intellectual lecture poster driven by geometry, hairlines, and muted concrete tones. Practice making pure typography feel luxurious without relying on busy graphics.",
    mandatoryElements: [
      "Lecture series title and short subtitle",
      "Day, date, and evening start time",
      "Auditorium name and registration note",
      "Restrained architectural accent line",
    ],
    practiceTips: [
      "Let open grey paper act as an architectural wall around your headline.",
      "Use a single horizontal hairline to separate title from event details.",
      "Stick to cool neutrals: chalk, fog, pewter, and deep graphite ink.",
      "Use monospace numerals exclusively for dates, room codes, and times.",
    ],
    researchQueries: [
      "Brutalist architecture",
      "Daylighting architecture",
      "Bauhaus typography",
      "Swiss poster design",
    ],
    layoutPreset: "bold-band",
  },
  {
    format: "movie",
    genre: "Short Film Anthology",
    title: "Glass House Studies",
    subtitle: "Three quiet winter shorts filmed on 16mm",
    tagline: "Cold air, mirrored panes, and unhurried dialogue.",
    dimensions: "One-Sheet (27 × 40 in)",
    clientOrStudio: "Alabaster Film Unit",
    metaLine: "Curated by Nora Lind",
    creditsLine: "72 Min Total · Winter Premiere · Followed by Talkback",
    summary:
      "Build a poetic screening poster for a curated trio of winter 16mm shorts. Practice pacing multiple short lines evenly across a vertical 3:4 layout.",
    mandatoryElements: [
      "Anthology title in an elegant display face",
      "Runtime and 'Winter Premiere' line",
      "Curator credit and talkback mention",
      "Cohesive low-saturation color system",
    ],
    practiceTips: [
      "Divide the poster cleanly into thirds using hairline guides.",
      "Give the subtitle extra breathing room below the main title.",
      "Choose soft cool greys and chalk white for crisp winter atmosphere.",
      "Keep all margins symmetrical for a calm archival look.",
    ],
    researchQueries: [
      "16mm film photography",
      "Anthology film",
      "Minimalist architecture",
      "Winter light photography",
    ],
    layoutPreset: "minimal",
  },
];

export const FREE_FONT_LIBRARY: FontRecommendation[][] = [
  [
    {
      name: "Cormorant Garamond",
      category: "Serif",
      role: "Headline Title",
      weights: "400, 500, 600 italic",
      whyItWorks: "Delicate high-contrast serifs bring instant luxury fashion editorial poise to vertical posters.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Cormorant+Garamond",
      sampleText: "Form & Drape 01",
    },
    {
      name: "DM Sans",
      category: "Sans",
      role: "Subtitle & Date",
      weights: "400, 500, 600",
      whyItWorks: "Clean neutral proportions ground romantic serif headlines with crisp modern readability.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/DM+Sans",
      sampleText: "October 18–26 · Gallery Annex",
    },
    {
      name: "IBM Plex Mono",
      category: "Mono",
      role: "Body & Credits",
      weights: "400, 500",
      whyItWorks: "Archival monospace numerals give dates, dimensions, and Y2K index tags sharp alignment.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/IBM+Plex+Mono",
      sampleText: "A3 · 297×420MM · RSVP REQUIRED",
    },
  ],
  [
    {
      name: "Bodoni Moda",
      category: "Serif",
      role: "Headline Title",
      weights: "500, 600 italic",
      whyItWorks: "Classic runway magazine contrast immediately elevates fashion events and dramatic film titles.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Bodoni+Moda",
      sampleText: "Pattern No. 14",
    },
    {
      name: "Archivo",
      category: "Sans",
      role: "Subtitle & Date",
      weights: "400, 500, 600",
      whyItWorks: "Restrained grotesque geometry anchors ultra-fine serif strokes cleanly.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Archivo",
      sampleText: "A Documentary by Mei-Ling Zhou",
    },
    {
      name: "Space Mono",
      category: "Mono",
      role: "Body & Credits",
      weights: "400, 700",
      whyItWorks: "Echoes 2000s lookbook CD-ROM labels and crisp receipt-style credits.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Space+Mono",
      sampleText: "84 MIN · 16MM PRINT · DEC 2026",
    },
  ],
  [
    {
      name: "Syne",
      category: "Display",
      role: "Headline Title",
      weights: "500, 600, 700",
      whyItWorks: "Wide sculptural letterforms bridge Y2K graphic energy with modern gallery elegance.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Syne",
      sampleText: "Paper & Silver",
    },
    {
      name: "Lora",
      category: "Serif",
      role: "Subtitle & Date",
      weights: "400, 500 italic",
      whyItWorks: "Warm editorial curves soften bold display lettering and invite close reading.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Lora",
      sampleText: "Independent Zines & Monographs",
    },
    {
      name: "Plus Jakarta Sans",
      category: "Sans",
      role: "Body & Credits",
      weights: "400, 500",
      whyItWorks: "Clear modern spacing keeps venue hours and small captions tidy.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Plus+Jakarta+Sans",
      sampleText: "Civic Annex Hall · Free Admission",
    },
  ],
  [
    {
      name: "Playfair Display",
      category: "Serif",
      role: "Headline Title",
      weights: "500, 600 italic",
      whyItWorks: "Timeless editorial contrast suits classic cinema screenings, salons, and exhibitions.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Playfair+Display",
      sampleText: "Quiet Specimens",
    },
    {
      name: "Manrope",
      category: "Sans",
      role: "Body & Credits",
      weights: "400, 500, 600",
      whyItWorks: "Calm geometric clarity balances expressive titles without competing for attention.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Manrope",
      sampleText: "West Gallery · Open Tue–Sun 10–6",
    },
  ],
  [
    {
      name: "Oswald",
      category: "Condensed",
      role: "Headline Title",
      weights: "500, 600",
      whyItWorks: "Tall narrow capitals create strong vertical structure on minimalist street posters.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Oswald",
      sampleText: "CONCRETE & DAYLIGHT",
    },
    {
      name: "Fraunces",
      category: "Serif",
      role: "Subtitle & Date",
      weights: "400, 500 italic",
      whyItWorks: "Soft expressive serif detail warms up rigid condensed titles effortlessly.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Fraunces",
      sampleText: "Thursday, Dec 3 · Auditorium B",
    },
  ],
  [
    {
      name: "Bebas Neue",
      category: "Condensed",
      role: "Headline Title",
      weights: "400",
      whyItWorks: "Clean cinema poster favorite—uncluttered, commanding, and easy for beginners to align.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Bebas+Neue",
      sampleText: "SIGNAL ON CHANNEL 09",
    },
    {
      name: "Work Sans",
      category: "Sans",
      role: "Subtitle & Date",
      weights: "400, 500",
      whyItWorks: "Airy humanist proportions keep thriller taglines and metadata crisp.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/Work+Sans",
      sampleText: "Directed by Tomas Novak · 104 Min",
    },
    {
      name: "IBM Plex Mono",
      category: "Mono",
      role: "Body & Credits",
      weights: "400, 500",
      whyItWorks: "Technical monospace billing rows echo analog tapes and archival catalogues.",
      license: "SIL Open Font License",
      downloadSource: "Google Fonts",
      downloadUrl: "https://fonts.google.com/specimen/IBM+Plex+Mono",
      sampleText: "35MM RESTORATION · WINTER 2026",
    },
  ],
];

export function pickRandomFonts(count: 2 | 3, excludeFirstName?: string): FontRecommendation[] {
  const exactMatches = FREE_FONT_LIBRARY.filter((p) => p.length === count);
  const pool = exactMatches.length > 0 ? exactMatches : FREE_FONT_LIBRARY;
  const filtered = pool.filter((p) => p[0]?.name !== excludeFirstName);
  const candidates = filtered.length > 0 ? filtered : pool;
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  return chosen.slice(0, count).map((f) => ({ ...f }));
}

export function generateLocalBrief(options: {
  type: "any" | "movie" | "event";
  level: SkillLevel;
  mood?: string;
  excludeTitle?: string;
}): PosterBrief {
  const { type, level, mood = "", excludeTitle } = options;

  let pool = BRIEF_TEMPLATES.filter((t) =>
    type === "any" ? true : t.format === type
  );

  const cleanMood = mood.trim();
  if (cleanMood) {
    const lower = cleanMood.toLowerCase();
    const matched = pool.filter(
      (t) =>
        t.genre.toLowerCase().includes(lower) ||
        t.title.toLowerCase().includes(lower) ||
        t.subtitle.toLowerCase().includes(lower) ||
        t.summary.toLowerCase().includes(lower)
    );
    if (matched.length > 0) pool = matched;
  }

  const withoutCurrent = pool.filter((t) => t.title !== excludeTitle);
  const finalPool = withoutCurrent.length > 0 ? withoutCurrent : pool;
  const chosen = finalPool[Math.floor(Math.random() * finalPool.length)];

  const title =
    cleanMood &&
    !chosen.title.toLowerCase().includes(cleanMood.toLowerCase()) &&
    !chosen.genre.toLowerCase().includes(cleanMood.toLowerCase())
      ? `${chosen.title}: ${cleanMood.slice(0, 28)}`
      : chosen.title;

  const researchQueries = cleanMood
    ? [cleanMood, `${cleanMood} poster design`, ...chosen.researchQueries.slice(0, 2)]
    : chosen.researchQueries;

  const fonts = pickRandomFonts(Math.random() > 0.4 ? 3 : 2);
  const palette = generateRandomMutedPalette(cleanMood || chosen.genre);

  return {
    id: `brief-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    format: chosen.format,
    skillLevel: level,
    title,
    subtitle: chosen.subtitle,
    tagline: chosen.tagline,
    genre: chosen.genre,
    dimensions: chosen.dimensions,
    clientOrStudio: chosen.clientOrStudio,
    metaLine: chosen.metaLine,
    creditsLine: chosen.creditsLine,
    summary: chosen.summary,
    mandatoryElements: chosen.mandatoryElements,
    practiceTips:
      level === "intermediate"
        ? [
            ...chosen.practiceTips.slice(0, 2),
            "Try an asymmetric 5-column grid and let one subtle framing rule bleed off the edge.",
            "Design a companion vertical story version (9:16) keeping identical type hierarchy.",
          ]
        : chosen.practiceTips,
    palette,
    fonts,
    researchQueries,
    layoutPreset: chosen.layoutPreset,
    source: "generated",
    createdAt: new Date().toISOString(),
  };
}
