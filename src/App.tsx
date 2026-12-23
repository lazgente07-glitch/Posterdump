import { useEffect, useState } from "react";
import { Bookmark, Check, Copy, Loader2, RefreshCw } from "lucide-react";
import type { LayoutPreset, PosterBrief } from "./types/poster";
import {
  STARTER_BRIEFS,
  STARTER_FONT_PAIRINGS,
  STARTER_PALETTES,
} from "./data/presets";
import { loadGoogleFonts } from "./utils/fonts";
import { generateRandomMutedPalette } from "./utils/colorExtractor";
import { generateLocalBrief, pickRandomFonts } from "./data/briefEngine";
import { PosterCanvas, Y2KStarMark } from "./components/PosterCanvas";
import { PaletteSection } from "./components/PaletteSection";
import { FontsSection } from "./components/FontsSection";
import { ResearchSection } from "./components/ResearchSection";
import { SavedDrawer } from "./components/SavedDrawer";

const STORAGE_KEY = "posterbrief_saved_v1";

function loadSavedBriefs(): PosterBrief[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [brief, setBrief] = useState<PosterBrief>(STARTER_BRIEFS[0]);
  const [savedBriefs, setSavedBriefs] = useState<PosterBrief[]>(() =>
    loadSavedBriefs()
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Generator filters
  const [formatFilter, setFormatFilter] = useState<"any" | "movie" | "event">(
    "any"
  );
  const [levelFilter, setLevelFilter] = useState<"beginner" | "intermediate">(
    "beginner"
  );
  const [moodInput, setMoodInput] = useState("");

  // Async loading & error states
  const [isGeneratingBrief, setIsGeneratingBrief] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [isShufflingPalette, setIsShufflingPalette] = useState(false);
  const [paletteError, setPaletteError] = useState<string | null>(null);
  const [isShufflingFonts, setIsShufflingFonts] = useState(false);
  const [fontsError, setFontsError] = useState<string | null>(null);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  useEffect(() => {
    loadGoogleFonts(brief.fonts);
  }, [brief.fonts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBriefs));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [savedBriefs]);

  const isSaved = savedBriefs.some((item) => item.id === brief.id);

  const toggleSaveBrief = () => {
    setSavedBriefs((prev) => {
      if (prev.some((item) => item.id === brief.id)) {
        return prev.filter((item) => item.id !== brief.id);
      }
      return [brief, ...prev];
    });
  };

  const removeSavedBrief = (id: string) => {
    setSavedBriefs((prev) => prev.filter((item) => item.id !== id));
  };

  const handleGenerateBrief = () => {
    setBriefError(null);
    setPaletteError(null);
    setFontsError(null);
    setIsGeneratingBrief(true);
    const nextBrief = generateLocalBrief({
      type: formatFilter,
      level: levelFilter,
      mood: moodInput.trim(),
      excludeTitle: brief.title,
    });
    setBrief(nextBrief);
    window.setTimeout(() => setIsGeneratingBrief(false), 180);
  };

  const handleShufflePalette = () => {
    setPaletteError(null);
    setIsShufflingPalette(true);
    const nextPalette = generateRandomMutedPalette(brief.genre);
    setBrief((prev) => ({ ...prev, palette: nextPalette }));
    window.setTimeout(() => setIsShufflingPalette(false), 180);
  };

  const handleApplyPalette = (nextPalette: PosterBrief["palette"]) => {
    setPaletteError(null);
    setBrief((prev) => ({ ...prev, palette: nextPalette }));
  };

  const handleUpdateSwatch = (index: number, hex: string) => {
    setBrief((prev) => {
      const updated = prev.palette.colors.map((c, idx) =>
        idx === index ? { ...c, hex } : c
      );
      return {
        ...prev,
        palette: { ...prev.palette, colors: updated },
      };
    });
  };

  const handleShuffleFonts = (count: 2 | 3) => {
    setFontsError(null);
    setIsShufflingFonts(true);
    const nextFonts = pickRandomFonts(count, brief.fonts[0]?.name);
    setBrief((prev) => ({ ...prev, fonts: nextFonts }));
    window.setTimeout(() => setIsShufflingFonts(false), 180);
  };

  const handleCyclePaletteRole = () => {
    setBrief((prev) => {
      const roles = ["background", "surface", "primary", "accent", "ink"] as const;
      const rotated = prev.palette.colors.map((c, idx) => ({
        ...c,
        role: roles[(idx + 1) % roles.length],
      }));
      return {
        ...prev,
        palette: { ...prev.palette, colors: rotated },
      };
    });
  };

  const handleChangeLayout = (layout: LayoutPreset) => {
    setBrief((prev) => ({ ...prev, layoutPreset: layout }));
  };

  const handleCopyMarkdown = async () => {
    const md = [
      `# ${brief.title}`,
      `${brief.format === "movie" ? "Movie Poster" : "Event Poster"} · ${brief.genre} · ${brief.dimensions}`,
      "",
      `> ${brief.tagline}`,
      "",
      brief.summary,
      "",
      "## Must-Include Elements",
      ...brief.mandatoryElements.map((item) => `- ${item}`),
      "",
      "## Beginner Practice Tips",
      ...brief.practiceTips.map((tip) => `- ${tip}`),
      "",
      `## Color Palette — ${brief.palette.name}`,
      ...brief.palette.colors.map((c) => `- ${c.role}: ${c.name} (${c.hex})`),
      "",
      "## Free Font Pairing",
      ...brief.fonts.map(
        (f) => `- **${f.name}** (${f.role}, ${f.weights}) — ${f.downloadUrl}`
      ),
    ].join("\n");

    try {
      await navigator.clipboard.writeText(md);
      setCopiedMarkdown(true);
      window.setTimeout(() => setCopiedMarkdown(false), 1800);
    } catch {
      setCopiedMarkdown(false);
    }
  };

  const marqueePhrase =
    "PosterBrief Archive · Muted Color Palettes · Free Open-Source Type · Theme Research · Editorial & Film Posters · ";

  return (
    <div className="min-h-screen text-[#18191C] flex flex-col">
      {/* Strict 3-zone Brushed Chrome Top Bar Contract */}
      <header className="sticky top-0 z-30 y2k-titlebar backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#studio"
            className="font-display text-2xl font-medium italic tracking-[0.01em] text-[#18191C] whitespace-nowrap shrink-0"
          >
            PosterBrief
          </a>

          <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] tracking-[0.03em] text-[#4D5158]">
            <a
              href="#studio"
              className="hover:text-[#18191C] transition-colors whitespace-nowrap shrink-0"
            >
              Brief Studio
            </a>
            <a
              href="#palette"
              className="hover:text-[#18191C] transition-colors whitespace-nowrap shrink-0"
            >
              Palette
            </a>
            <a
              href="#fonts"
              className="hover:text-[#18191C] transition-colors whitespace-nowrap shrink-0"
            >
              Type Pairings
            </a>
            <a
              href="#research"
              className="hover:text-[#18191C] transition-colors whitespace-nowrap shrink-0"
            >
              Research
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="y2k-btn-dark px-4 py-1.5 font-mono text-[11px] font-medium rounded-[2px] whitespace-nowrap shrink-0 tabular-nums"
          >
            Saved ({savedBriefs.length})
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-6">
        {/* Hero / Generator Console Window */}
        <section id="studio" className="scroll-mt-20 pt-10 pb-8">
          <div className="y2k-window rounded-[2px] overflow-hidden y2k-enter">
            <div className="y2k-titlebar px-4 py-2 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Y2KStarMark className="w-3 h-3 text-[#5C616A] y2k-star-idle" />
                <span className="font-mono text-[11px] text-[#35383E]">
                  PosterBrief — Generator Console
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#5C616A] tabular-nums">
                issue 01
              </span>
            </div>

            <div className="p-6 md:p-9">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="max-w-2xl">
                  <h1 className="text-[clamp(2.4rem,4.6vw,3.9rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#18191C]">
                    Practice movie &amp; event posters with{" "}
                    <span className="italic font-normal text-[#4F5761]">editorial</span>{" "}
                    restraint.
                  </h1>
                  <p className="text-[15px] text-[#585C63] mt-4 max-w-[58ch] leading-relaxed">
                    Generate a fresh creative brief, pair it with a muted Pinterest-inspired palette and 2–3 free Google Fonts, and research references inside a chrome lookbook studio.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateBrief}
                  disabled={isGeneratingBrief}
                  className="y2k-btn-dark inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs font-medium tracking-[0.04em] rounded-[2px] disabled:opacity-60 whitespace-nowrap shrink-0 self-start lg:self-end"
                >
                  {isGeneratingBrief ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      <span>Generating Brief...</span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Generate New Brief</span>
                    </>
                  )}
                </button>
              </div>

              {/* Filter & Optional Direction Toolbar */}
              <div className="mt-8 pt-6 border-t border-dashed border-[#B7BBC2] flex flex-wrap items-center gap-3.5">
                <div className="flex items-center gap-1 p-1 bg-[#D8DADF] border border-[#9FA3AA] rounded-[2px]">
                  {(["any", "movie", "event"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormatFilter(option)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-[1px] transition-colors whitespace-nowrap shrink-0 ${
                        formatFilter === option
                          ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                          : "text-[#4D5158] hover:text-[#18191C] border border-transparent"
                      }`}
                    >
                      {option === "any"
                        ? "Any Type"
                        : option === "movie"
                        ? "Movie Poster"
                        : "Event Poster"}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#D8DADF] border border-[#9FA3AA] rounded-[2px]">
                  {(["beginner", "intermediate"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLevelFilter(lvl)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-[1px] transition-colors whitespace-nowrap shrink-0 ${
                        levelFilter === lvl
                          ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                          : "text-[#4D5158] hover:text-[#18191C] border border-transparent"
                      }`}
                    >
                      {lvl === "beginner" ? "Beginner" : "Stepping Up"}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={moodInput}
                  onChange={(e) => setMoodInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      void handleGenerateBrief();
                    }
                  }}
                  placeholder="Optional mood or theme (e.g., couture archive, overcast drama)..."
                  className="y2k-input flex-1 min-w-[220px] max-w-md px-3.5 py-2 text-xs rounded-[2px] text-[#18191C] placeholder:text-[#868A92]"
                />
              </div>

              {briefError && (
                <div
                  role="alert"
                  className="mt-5 px-4 py-3 text-sm text-[#4F3B3A] bg-[#EAE3E2] border border-[#C6B8B6] rounded-[2px]"
                >
                  {briefError}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Main 2-Column Brief & Live Poster Mockup */}
        <section className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Structured Design Brief Window */}
          <div key={brief.id} className="lg:col-span-7 y2k-window rounded-[2px] overflow-hidden y2k-enter">
            <div className="y2k-titlebar px-4 py-2 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Y2KStarMark className="w-3 h-3 text-[#5C616A]" />
                <span className="font-mono text-[11px] text-[#35383E]">
                  brief_sheet.txt
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#5C616A] tabular-nums">
                {brief.dimensions}
              </span>
            </div>

            <div className="p-6 md:p-8 flex flex-col gap-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#585C63] mb-3">
                  <span>{brief.format === "movie" ? "Movie Poster" : "Event Poster"}</span>
                  <span aria-hidden="true">·</span>
                  <span>{brief.genre}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{brief.skillLevel}</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-medium tracking-[-0.015em] text-[#18191C] leading-[1.05]">
                  {brief.title}
                </h2>
                <p className="font-display text-xl text-[#4F5761] mt-2 italic">
                  “{brief.tagline}”
                </p>

                <p className="text-[15px] text-[#3E4147] mt-4 leading-relaxed max-w-[62ch]">
                  {brief.summary}
                </p>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={toggleSaveBrief}
                  className={`${
                    isSaved ? "y2k-btn-dark" : "y2k-btn-chrome"
                  } inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0`}
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    fill={isSaved ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                  <span>{isSaved ? "Saved Brief" : "Save Brief"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="y2k-btn-chrome inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
                >
                  {copiedMarkdown ? (
                    <Check className="w-3.5 h-3.5 text-[#3F4D44]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedMarkdown ? "Copied Brief" : "Copy Brief"}</span>
                </button>
              </div>

              {/* Copy sheet metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-dashed border-[#B7BBC2] text-sm">
                <div>
                  <p className="font-mono text-[10.5px] text-[#585C63] mb-1">Client / Studio</p>
                  <p className="font-medium text-[#18191C]">{brief.clientOrStudio}</p>
                </div>
                <div>
                  <p className="font-mono text-[10.5px] text-[#585C63] mb-1">Key Credit or Date</p>
                  <p className="font-medium text-[#18191C]">{brief.metaLine}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="font-mono text-[10.5px] text-[#585C63] mb-1">Billing / Venue Line</p>
                  <p className="text-[#3E4147]">{brief.creditsLine}</p>
                </div>
              </div>

              {/* Checklist & Tips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-mono text-[11px] font-medium text-[#18191C] mb-3.5">
                    Must-Include Elements
                  </h3>
                  <ul className="flex flex-col gap-3 text-sm text-[#3E4147] leading-relaxed">
                    {brief.mandatoryElements.map((item, idx) => (
                      <li key={idx} className="pl-6 relative">
                        <span
                          className="absolute left-0 text-[11px] font-mono text-[#6B7078] top-0.5 tabular-nums"
                          aria-hidden="true"
                        >
                          0{idx + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] font-medium text-[#18191C] mb-3.5">
                    Beginner Practice Tips
                  </h3>
                  <ul className="flex flex-col gap-3 text-sm text-[#3E4147] leading-relaxed">
                    {brief.practiceTips.map((tip, idx) => (
                      <li key={idx} className="pl-4 relative">
                        <span
                          className="absolute left-0 text-[#6B7078] font-medium"
                          aria-hidden="true"
                        >
                          –
                        </span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quick Starter Examples switcher */}
              <div className="pt-5 border-t border-dashed border-[#B7BBC2]">
                <p className="font-mono text-[10.5px] text-[#585C63] mb-3">
                  Starter practice briefs
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {STARTER_BRIEFS.map((starter) => {
                    const active = brief.id === starter.id;
                    return (
                      <button
                        key={starter.id}
                        type="button"
                        onClick={() => setBrief(starter)}
                        className={`${
                          active ? "y2k-btn-dark" : "y2k-btn-chrome"
                        } px-3.5 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0`}
                      >
                        {starter.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live 3:4 Poster Canvas Window */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <PosterCanvas
              brief={brief}
              onChangeLayout={handleChangeLayout}
              onCyclePaletteRole={handleCyclePaletteRole}
            />
            <p className="font-mono text-[10.5px] text-[#585C63] mt-3 leading-relaxed">
              Type: {brief.fonts.map((f) => f.name).join(" + ")} · Palette: {brief.palette.name}
            </p>
          </div>
        </section>

        {/* Subtle Y2K Editorial Marquee Divider */}
        <div
          className="y2k-marquee-wrap my-8 overflow-hidden border-y border-[#9FA3AA] bg-[#ECEDEF]/80 py-2.5 select-none"
          aria-hidden="true"
        >
          <div className="y2k-marquee-track font-mono text-[11px] tracking-[0.06em] text-[#585C63]">
            <span>{marqueePhrase.repeat(4)}</span>
            <span>{marqueePhrase.repeat(4)}</span>
          </div>
        </div>

        {/* Color Palette Section */}
        <PaletteSection
          palette={brief.palette}
          isLoading={isShufflingPalette}
          onShuffle={handleShufflePalette}
          onApplyPalette={handleApplyPalette}
          onUpdateSwatch={handleUpdateSwatch}
          error={paletteError}
        />

        {/* Quick local palette presets strip */}
        <div className="pb-6 -mt-8 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-[#585C63] mr-1">Muted boards:</span>
          {STARTER_PALETTES.map((pal) => (
            <button
              key={pal.id}
              type="button"
              onClick={() => setBrief((prev) => ({ ...prev, palette: pal }))}
              className={`${
                brief.palette.id === pal.id ? "y2k-btn-dark" : "y2k-btn-chrome"
              } inline-flex items-center gap-2 px-3 py-1.5 text-xs rounded-[2px] whitespace-nowrap shrink-0`}
            >
              <span className="flex items-center gap-0.5">
                {pal.colors.slice(0, 3).map((c, idx) => (
                  <span
                    key={idx}
                    className="w-2.5 h-2.5 border border-black/15"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </span>
              <span>{pal.name.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        {/* Free Fonts Section */}
        <FontsSection
          fonts={brief.fonts}
          isLoading={isShufflingFonts}
          onShuffle={(count) => void handleShuffleFonts(count)}
          error={fontsError}
        />

        {/* Quick local font pairing selector */}
        <div className="pb-6 -mt-8 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-[#585C63] mr-1">Preset pairings:</span>
          {STARTER_FONT_PAIRINGS.map((pairing, idx) => {
            const label = pairing.map((f) => f.name).join(" + ");
            const isCurrent =
              brief.fonts.length === pairing.length &&
              brief.fonts[0]?.name === pairing[0]?.name;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setBrief((prev) => ({ ...prev, fonts: pairing }))}
                className={`${
                  isCurrent ? "y2k-btn-dark" : "y2k-btn-chrome"
                } px-3 py-1.5 text-xs rounded-[2px] whitespace-nowrap shrink-0`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Theme Research Search Engine */}
        <ResearchSection
          key={brief.id}
          suggestedQueries={brief.researchQueries}
          posterContext={`${brief.format} poster titled "${brief.title}" (${brief.genre})`}
          initialQuery={brief.researchQueries[0] ?? `${brief.genre} poster design`}
        />
      </main>

      <footer className="y2k-titlebar border-t border-b-0 border-[#9FA3AA] mt-10">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4D5158]">
          <p className="flex items-center gap-2">
            <Y2KStarMark className="w-3 h-3 text-[#6B7078]" />
            <span>PosterBrief — Fashion editorial poster studio with muted Y2K chrome UI.</span>
          </p>
          <p className="font-mono text-[10.5px]">Free Google Fonts · Live Theme Search</p>
        </div>
      </footer>

      <SavedDrawer
        isOpen={isDrawerOpen}
        briefs={savedBriefs}
        activeId={brief.id}
        onClose={() => setIsDrawerOpen(false)}
        onSelect={(item) => {
          setBrief(item);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onDelete={removeSavedBrief}
      />
    </div>
  );
}
