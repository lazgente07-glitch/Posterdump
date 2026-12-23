import type { FontRecommendation } from "../types/poster";

const loadedFonts = new Set<string>();

export function buildGoogleFontsHref(families: string[]): string {
  const unique = Array.from(new Set(families.map((f) => f.trim()).filter(Boolean)));
  if (unique.length === 0) return "";
  const query = unique
    .map((name) => {
      const encoded = encodeURIComponent(name).replace(/%20/g, "+");
      return `family=${encoded}:ital,wght@0,400;0,500;0,600;0,700;1,400`;
    })
    .join("&");
  return `https://fonts.googleapis.com/css2?${query}&display=swap`;
}

export function loadGoogleFonts(fonts: FontRecommendation[]): void {
  if (typeof document === "undefined") return;
  const toLoad = fonts
    .filter((f) => f.downloadSource === "Google Fonts" && !loadedFonts.has(f.name))
    .map((f) => f.name);

  if (toLoad.length === 0) return;

  // Fallback weights list works smoothly across almost all Google Fonts
  for (const fontName of toLoad) {
    loadedFonts.add(fontName);
    const id = `gf-${fontName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    if (document.getElementById(id)) continue;

    const link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    const encoded = encodeURIComponent(fontName).replace(/%20/g, "+");
    link.href = `https://fonts.googleapis.com/css2?family=${encoded}:wght@400;500;600;700&display=swap`;
    link.onerror = () => {
      // Retry without explicit weights for single-weight display fonts (e.g. Anton, Bebas Neue)
      const fallback = document.createElement("link");
      fallback.rel = "stylesheet";
      fallback.href = `https://fonts.googleapis.com/css2?family=${encoded}&display=swap`;
      document.head.appendChild(fallback);
    };
    document.head.appendChild(link);
  }
}

export function getContrastText(hex: string): string {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return "#141413";
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 145 ? "#141413" : "#F7F6F2";
}

export function buildPinterestSearchUrl(query: string): string {
  return `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(query)}`;
}

export function buildBehanceSearchUrl(query: string): string {
  return `https://www.behance.net/search/projects?search=${encodeURIComponent(query)}`;
}

export function buildGoogleImagesUrl(query: string): string {
  return `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(query)}`;
}

export function buildArenaSearchUrl(query: string): string {
  return `https://www.are.na/search/blocks?q=${encodeURIComponent(query)}`;
}
