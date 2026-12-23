export type PosterFormat = "movie" | "event";
export type SkillLevel = "beginner" | "intermediate";
export type LayoutPreset = "editorial" | "bold-band" | "split" | "minimal";

export interface PaletteColor {
  name: string;
  hex: string;
  role: "background" | "surface" | "primary" | "accent" | "ink";
}

export interface ColorPalette {
  id: string;
  name: string;
  mood: string;
  pinterestQuery: string;
  colors: PaletteColor[];
}

export interface FontRecommendation {
  name: string;
  category: "Display" | "Serif" | "Sans" | "Condensed" | "Mono" | "Script";
  role: "Headline Title" | "Subtitle & Date" | "Body & Credits";
  weights: string;
  whyItWorks: string;
  license: string;
  downloadSource: "Google Fonts" | "Fontshare" | "Font Squirrel";
  downloadUrl: string;
  sampleText: string;
}

export interface PosterBrief {
  id: string;
  format: PosterFormat;
  skillLevel: SkillLevel;
  title: string;
  subtitle: string;
  tagline: string;
  genre: string;
  dimensions: string;
  clientOrStudio: string;
  metaLine: string;
  creditsLine: string;
  summary: string;
  mandatoryElements: string[];
  practiceTips: string[];
  palette: ColorPalette;
  fonts: FontRecommendation[];
  researchQueries: string[];
  layoutPreset: LayoutPreset;
  imageUrl?: string;
  source?: "starter" | "generated";
  createdAt: string;
}

export interface ResearchSource {
  url: string;
  title?: string;
}

export interface ResearchResult {
  query: string;
  summary: string;
  sources: ResearchSource[];
}
