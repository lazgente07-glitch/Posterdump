import type { ColorPalette, PaletteColor } from "../types/poster";

interface RGB {
  r: number;
  g: number;
  b: number;
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function rgbToHex({ r, g, b }: RGB): string {
  const toHex = (v: number) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return { r: 128, g: 128, b: 128 };
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
  };
}

function rgbToHsl({ r, g, b }: RGB): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

function hslToRgb(h: number, s: number, l: number): RGB {
  const hn = ((h % 360) + 360) % 360 / 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;

  if (sn === 0) {
    const v = ln * 255;
    return { r: v, g: v, b: v };
  }

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue2rgb = (t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  return {
    r: hue2rgb(hn + 1 / 3) * 255,
    g: hue2rgb(hn) * 255,
    b: hue2rgb(hn - 1 / 3) * 255,
  };
}

function getLuminance({ r, g, b }: RGB): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function colorDist(a: RGB, b: RGB): number {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

export function desaturateHex(hex: string, factor = 0.52): string {
  const hsl = rgbToHsl(hexToRgb(hex));
  const softS = Math.min(hsl.s * factor, 26);
  return rgbToHex(hslToRgb(hsl.h, softS, hsl.l));
}

function describeSwatch(hex: string): string {
  const { h, s, l } = rgbToHsl(hexToRgb(hex));
  if (l < 16) return "Obsidian";
  if (l > 90 && s < 14) return "Chalk";
  if (s < 9) {
    if (l < 35) return "Charcoal";
    if (l < 62) return "Pewter";
    return "Mist";
  }
  const tonePrefix = l < 32 ? "Deep " : l > 74 ? "Pale " : s < 22 ? "Muted " : "";
  if (h < 18 || h >= 342) return `${tonePrefix}Clay`;
  if (h < 42) return `${tonePrefix}Taupe`;
  if (h < 68) return `${tonePrefix}Oat`;
  if (h < 155) return `${tonePrefix}Sage`;
  if (h < 205) return `${tonePrefix}Slate`;
  if (h < 258) return `${tonePrefix}Steel`;
  if (h < 305) return `${tonePrefix}Plum`;
  return `${tonePrefix}Rosewood`;
}

/**
 * Extracts a 5-color poster palette directly from an HTMLImageElement on the client.
 * Uses quantized sampling + greedy farthest-distinct picking so no API key is required.
 */
export function extractPaletteFromImage(
  img: HTMLImageElement,
  fileName: string,
  mutedMode: boolean
): ColorPalette {
  const canvas = document.createElement("canvas");
  const size = 96;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    return generateRandomMutedPalette(fileName);
  }

  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);

  // Quantize RGB into 24-step buckets for fast dominant color clustering
  const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 180) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const qr = Math.round(r / 24) * 24;
    const qg = Math.round(g / 24) * 24;
    const qb = Math.round(b / 24) * 24;
    const key = `${qr},${qg},${qb}`;
    const existing = buckets.get(key);
    if (existing) {
      existing.r += r;
      existing.g += g;
      existing.b += b;
      existing.count += 1;
    } else {
      buckets.set(key, { r, g, b, count: 1 });
    }
  }

  const candidates = Array.from(buckets.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 48)
    .map((b) => ({
      r: b.r / b.count,
      g: b.g / b.count,
      b: b.b / b.count,
      count: b.count,
    }));

  const picked: RGB[] = [];
  if (candidates.length > 0) {
    picked.push(candidates[0]);
  }

  // Pick next 4 distinct dominant colors
  while (picked.length < 5 && candidates.length > picked.length) {
    let best: RGB | null = null;
    let bestScore = -1;
    for (const cand of candidates) {
      const minDist = Math.min(...picked.map((p) => colorDist(cand, p)));
      if (minDist < 28) continue;
      // Favor visual distance balanced with prevalence in the image
      const score = minDist * Math.pow(cand.count, 0.28);
      if (score > bestScore) {
        bestScore = score;
        best = cand;
      }
    }
    if (!best) {
      // Relax threshold if image is very monochromatic
      const fallback = candidates.find(
        (c) => Math.min(...picked.map((p) => colorDist(c, p))) > 10
      );
      if (!fallback) break;
      picked.push(fallback);
    } else {
      picked.push(best);
    }
  }

  // Pad cleanly if uploaded image is solid or near-monochrome
  const baseHsl = rgbToHsl(picked[0] ?? { r: 120, g: 120, b: 124 });
  const fallbackLs = [18, 38, 62, 78, 92];
  let padIdx = 0;
  while (picked.length < 5) {
    picked.push(hslToRgb(baseHsl.h, Math.min(baseHsl.s, 14), fallbackLs[padIdx % fallbackLs.length]));
    padIdx += 1;
  }

  // Sort dark -> light so role assignment preserves readable poster contrast
  const sorted = [...picked].sort((a, b) => getLuminance(a) - getLuminance(b));
  const orderedRoles: Array<{ rgb: RGB; role: PaletteColor["role"] }> = [
    { rgb: sorted[4], role: "surface" },    // lightest
    { rgb: sorted[3], role: "background" }, // light/mid ground
    { rgb: sorted[2], role: "primary" },    // midtone
    { rgb: sorted[1], role: "accent" },     // deeper muted accent
    { rgb: sorted[0], role: "ink" },        // darkest
  ];

  const colors: PaletteColor[] = orderedRoles.map(({ rgb, role }) => {
    const rawHex = rgbToHex(rgb);
    const hex = mutedMode ? desaturateHex(rawHex, 0.5) : rawHex;
    return {
      name: describeSwatch(hex),
      hex,
      role,
    };
  });

  const cleanLabel = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .trim()
    .slice(0, 32);

  return {
    id: `pal-upload-${Date.now()}`,
    name: cleanLabel ? `From “${cleanLabel}”` : "Extracted Image Palette",
    mood: mutedMode
      ? "Extracted in browser · softened to muted saturation"
      : "Extracted directly from your uploaded image",
    pinterestQuery: `${cleanLabel || "minimalist fashion"} editorial color palette`,
    colors,
  };
}

/**
 * Samples a single pixel hex from normalized coordinates (0..1) on an image.
 */
export function samplePixelHex(
  img: HTMLImageElement,
  normX: number,
  normY: number
): string {
  const canvas = document.createElement("canvas");
  const w = Math.max(1, img.naturalWidth || 256);
  const h = Math.max(1, img.naturalHeight || 256);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return "#5B5650";
  ctx.drawImage(img, 0, 0, w, h);
  const px = clamp(Math.floor(normX * w), 0, w - 1);
  const py = clamp(Math.floor(normY * h), 0, h - 1);
  const data = ctx.getImageData(px, py, 1, 1).data;
  return rgbToHex({ r: data[0], g: data[1], b: data[2] });
}

const BOARD_ADJECTIVES = [
  "Washed",
  "Silver",
  "Dusty",
  "Tailored",
  "Archive",
  "Quiet",
  "Overcast",
  "Brushed",
  "Mineral",
  "Faded",
];

const BOARD_NOUNS = [
  "Linen & Steel",
  "Plaster & Slate",
  "Wool & Ash",
  "Concrete & Fig",
  "Chrome & Taupe",
  "Chalk & Olive",
  "Pewter & Bone",
  "Stone & Indigo",
  "Cashmere & Mist",
  "Silk & Graphite",
];

/**
 * Generates an instant, harmonious low-saturation fashion-Y2K palette locally (no API key needed).
 */
export function generateRandomMutedPalette(theme?: string): ColorPalette {
  const baseHue = Math.floor(Math.random() * 360);
  const harmonyOffset = [24, 38, 155, 185, 210][Math.floor(Math.random() * 5)];
  const accentHue = (baseHue + harmonyOffset) % 360;
  const darkGround = Math.random() < 0.32;

  const sLow = 4 + Math.random() * 9;   // 4–13%
  const sMid = 10 + Math.random() * 13; // 10–23%
  const sAcc = 12 + Math.random() * 14; // 12–26%

  const background = darkGround
    ? hslToRgb(baseHue, sLow, 15 + Math.random() * 8)
    : hslToRgb(baseHue, sLow, 88 + Math.random() * 6);
  const surface = darkGround
    ? hslToRgb(baseHue, sLow, 88 + Math.random() * 6)
    : hslToRgb(baseHue, sLow, 95 + Math.random() * 3);
  const primary = hslToRgb(baseHue, sMid, darkGround ? 52 + Math.random() * 10 : 42 + Math.random() * 12);
  const accent = hslToRgb(accentHue, sAcc, 44 + Math.random() * 12);
  const ink = hslToRgb(baseHue, sLow, 10 + Math.random() * 6);

  const colors: PaletteColor[] = [
    { role: "background", hex: rgbToHex(background), name: describeSwatch(rgbToHex(background)) },
    { role: "surface", hex: rgbToHex(surface), name: describeSwatch(rgbToHex(surface)) },
    { role: "primary", hex: rgbToHex(primary), name: describeSwatch(rgbToHex(primary)) },
    { role: "accent", hex: rgbToHex(accent), name: describeSwatch(rgbToHex(accent)) },
    { role: "ink", hex: rgbToHex(ink), name: describeSwatch(rgbToHex(ink)) },
  ];

  const adj = BOARD_ADJECTIVES[Math.floor(Math.random() * BOARD_ADJECTIVES.length)];
  const noun = BOARD_NOUNS[Math.floor(Math.random() * BOARD_NOUNS.length)];

  return {
    id: `pal-local-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: `${adj} ${noun}`,
    mood: "Instant low-saturation editorial harmony (generated offline)",
    pinterestQuery: `${theme ? theme + " " : ""}muted fashion color palette ${adj.toLowerCase()}`,
    colors,
  };
}
