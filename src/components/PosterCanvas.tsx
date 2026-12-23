import { useEffect, useState } from "react";
import { RefreshCw, Columns, AlignLeft, Minus, Image as ImageIcon } from "lucide-react";
import type { LayoutPreset, PosterBrief } from "../types/poster";
import { getContrastText } from "../utils/fonts";

interface PosterCanvasProps {
  brief: PosterBrief;
  onChangeLayout: (layout: LayoutPreset) => void;
  onCyclePaletteRole: () => void;
}

const LAYOUT_OPTIONS: Array<{ id: LayoutPreset; label: string; icon: typeof AlignLeft }> = [
  { id: "editorial", label: "Editorial", icon: AlignLeft },
  { id: "bold-band", label: "Band", icon: Minus },
  { id: "split", label: "Split", icon: Columns },
  { id: "minimal", label: "Minimal", icon: ImageIcon },
];

export function PosterCanvas({
  brief,
  onChangeLayout,
  onCyclePaletteRole,
}: PosterCanvasProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [brief.imageUrl]);

  const byRole = (role: string, fallback: string) =>
    brief.palette.colors.find((c) => c.role === role)?.hex ?? fallback;

  const bg = byRole("background", "#2A2927");
  const surface = byRole("surface", "#EAE7E1");
  const primary = byRole("primary", "#8B847B");
  const accent = byRole("accent", "#63574E");
  const ink = byRole("ink", "#191817");

  const headlineFont = brief.fonts[0]?.name ?? "Cormorant Garamond";
  const subtitleFont = brief.fonts[1]?.name ?? brief.fonts[0]?.name ?? "DM Sans";
  const bodyFont = brief.fonts[2]?.name ?? brief.fonts[1]?.name ?? "DM Sans";

  const onBg = getContrastText(bg);
  const onSurface = getContrastText(surface);
  const onPrimary = getContrastText(primary);

  const showPhoto = Boolean(brief.imageUrl) && !imgFailed;

  return (
    <div className="flex flex-col gap-3.5 w-full">
      {/* Y2K Brushed Chrome Preview Window */}
      <div className="y2k-window rounded-[2px] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5">
        <div className="y2k-titlebar px-3.5 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Y2KStarMark className="w-3 h-3 text-[#5C616A] shrink-0" />
            <span className="font-mono text-[10.5px] tracking-[0.04em] text-[#35383E] truncate">
              preview_{brief.format}.psd
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#5C616A] shrink-0 tabular-nums">
            <span>3:4</span>
            <span className="inline-block w-3 h-3 border border-[#8A8F98] bg-[#F5F6F7]" aria-hidden="true" />
          </div>
        </div>

        {/* Live 3:4 Fashion Editorial Poster Frame */}
        <div className="p-3 bg-[#E9EAEC]">
          <div
            key={`${brief.id}-${brief.layoutPreset}`}
            className="y2k-enter relative w-full aspect-[3/4] overflow-hidden border border-black/10 transition-colors duration-200"
            style={{ backgroundColor: bg }}
          >
            {/* Minimal photo-led layout */}
            {brief.layoutPreset === "minimal" && (
              <div className="relative w-full h-full flex flex-col justify-between p-7">
                {showPhoto ? (
                  <>
                    <img
                      src={brief.imageUrl}
                      alt={brief.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/32 via-transparent to-black/72" />
                  </>
                ) : (
                  <GeometricBackdrop primary={primary} accent={accent} surface={surface} />
                )}
                <div
                  className="relative z-10 flex items-center justify-between gap-2 text-[10px] tracking-[0.1em]"
                  style={{
                    color: showPhoto ? "#F4F2EE" : onBg,
                    fontFamily: `"${bodyFont}", sans-serif`,
                  }}
                >
                  <span>{brief.clientOrStudio}</span>
                  <span className="tabular-nums">
                    {brief.format === "movie" ? "Feature Film" : "Salon Event"}
                  </span>
                </div>
                <div className="relative z-10 flex flex-col gap-2">
                  <p
                    className="text-xs tracking-[0.06em] opacity-90"
                    style={{
                      color: showPhoto ? "#F4F2EE" : onBg,
                      fontFamily: `"${subtitleFont}", sans-serif`,
                    }}
                  >
                    {brief.metaLine}
                  </p>
                  <h3
                    className="text-[clamp(2.1rem,3.6vw,2.95rem)] leading-[0.98] font-medium tracking-[-0.01em]"
                    style={{
                      color: showPhoto ? "#FBFAF8" : onBg,
                      fontFamily: `"${headlineFont}", serif`,
                    }}
                  >
                    {brief.title}
                  </h3>
                  <p
                    className="text-sm leading-snug max-w-[32ch] opacity-90 italic"
                    style={{
                      color: showPhoto ? "#ECE9E2" : onBg,
                      fontFamily: `"${headlineFont}", serif`,
                    }}
                  >
                    {brief.tagline}
                  </p>
                  <div
                    className="pt-3 mt-1 border-t text-[9.5px] tracking-[0.08em] opacity-85"
                    style={{
                      borderColor: showPhoto ? "rgba(255,255,255,0.28)" : `${onBg}30`,
                      color: showPhoto ? "#E8E5DE" : onBg,
                      fontFamily: `"${bodyFont}", sans-serif`,
                    }}
                  >
                    {brief.creditsLine}
                  </div>
                </div>
              </div>
            )}

            {/* Editorial Monograph layout */}
            {brief.layoutPreset === "editorial" && (
              <div className="relative w-full h-full flex flex-col justify-between p-6">
                <div
                  className="flex items-center justify-between text-[10px] tracking-[0.1em] pb-2.5 border-b"
                  style={{
                    borderColor: `${onBg}24`,
                    color: onBg,
                    fontFamily: `"${bodyFont}", sans-serif`,
                  }}
                >
                  <span className="truncate">{brief.clientOrStudio}</span>
                  <span className="whitespace-nowrap shrink-0 tabular-nums">{brief.genre}</span>
                </div>

                <div className="flex flex-col gap-1 py-3.5">
                  <h3
                    className="text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[0.98] font-medium tracking-[-0.01em]"
                    style={{ color: onBg, fontFamily: `"${headlineFont}", serif` }}
                  >
                    {brief.title}
                  </h3>
                  <p
                    className="text-xs tracking-[0.03em] opacity-80 italic"
                    style={{ color: onBg, fontFamily: `"${subtitleFont}", serif` }}
                  >
                    {brief.subtitle}
                  </p>
                </div>

                <div
                  className="relative flex-1 w-full overflow-hidden min-h-[150px]"
                  style={{ backgroundColor: surface }}
                >
                  {showPhoto ? (
                    <img
                      src={brief.imageUrl}
                      alt={brief.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <GeometricArtwork primary={primary} accent={accent} ink={ink} bg={bg} />
                  )}
                </div>

                <div
                  className="flex items-end justify-between gap-4 pt-2.5 mt-2.5 border-t text-[9.5px] tracking-[0.04em] leading-relaxed"
                  style={{
                    borderColor: `${onBg}24`,
                    color: onBg,
                    fontFamily: `"${bodyFont}", sans-serif`,
                  }}
                >
                  <div className="max-w-[76%]">
                    <p className="font-medium">{brief.metaLine}</p>
                    <p className="opacity-75">{brief.creditsLine}</p>
                  </div>
                  <Y2KStarMark className="w-3.5 h-3.5 shrink-0" color={accent} />
                </div>
              </div>
            )}

            {/* Quiet Band layout */}
            {brief.layoutPreset === "bold-band" && (
              <div className="relative w-full h-full flex flex-col">
                <div className="relative h-[60%] w-full overflow-hidden" style={{ backgroundColor: surface }}>
                  {showPhoto ? (
                    <img
                      src={brief.imageUrl}
                      alt={brief.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <GeometricArtwork primary={primary} accent={accent} ink={ink} bg={bg} />
                  )}
                </div>
                <div
                  className="flex-1 flex flex-col justify-between p-6"
                  style={{ backgroundColor: primary, color: onPrimary }}
                >
                  <div className="flex flex-col gap-1.5">
                    <span
                      className="text-[10px] tracking-[0.1em] opacity-80"
                      style={{ fontFamily: `"${bodyFont}", sans-serif` }}
                    >
                      {brief.clientOrStudio} · {brief.genre}
                    </span>
                    <h3
                      className="text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.0] font-medium tracking-[-0.01em]"
                      style={{ fontFamily: `"${headlineFont}", serif` }}
                    >
                      {brief.title}
                    </h3>
                    <p
                      className="text-xs leading-snug opacity-85 max-w-[36ch] italic"
                      style={{ fontFamily: `"${subtitleFont}", serif` }}
                    >
                      {brief.tagline}
                    </p>
                  </div>
                  <div
                    className="flex items-center justify-between gap-2 text-[9.5px] tracking-[0.04em] pt-2.5 border-t"
                    style={{
                      borderColor: `${onPrimary}2E`,
                      fontFamily: `"${bodyFont}", sans-serif`,
                    }}
                  >
                    <span className="truncate font-medium">{brief.metaLine}</span>
                    <span className="shrink-0 opacity-80">
                      {brief.format === "movie" ? "Film" : "Exhibition"}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Split Lookbook layout */}
            {brief.layoutPreset === "split" && (
              <div className="relative w-full h-full grid grid-cols-12">
                <div
                  className="col-span-5 flex flex-col justify-between p-4"
                  style={{ backgroundColor: surface, color: onSurface }}
                >
                  <div
                    className="text-[9.5px] tracking-[0.1em] opacity-75"
                    style={{ fontFamily: `"${bodyFont}", sans-serif` }}
                  >
                    {brief.genre}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3
                      className="text-[clamp(1.45rem,2.4vw,2rem)] leading-[1.02] font-medium tracking-[-0.01em] break-words"
                      style={{ fontFamily: `"${headlineFont}", serif` }}
                    >
                      {brief.title}
                    </h3>
                    <div className="w-7 h-[1px]" style={{ backgroundColor: accent }} />
                    <p
                      className="text-[11px] leading-snug opacity-80 italic"
                      style={{ fontFamily: `"${subtitleFont}", serif` }}
                    >
                      {brief.subtitle}
                    </p>
                  </div>
                  <div
                    className="text-[9px] leading-relaxed opacity-80"
                    style={{ fontFamily: `"${bodyFont}", sans-serif` }}
                  >
                    <p className="font-medium">{brief.metaLine}</p>
                    <p>{brief.creditsLine}</p>
                  </div>
                </div>
                <div className="col-span-7 relative overflow-hidden" style={{ backgroundColor: bg }}>
                  {showPhoto ? (
                    <img
                      src={brief.imageUrl}
                      alt={brief.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <GeometricArtwork primary={primary} accent={accent} ink={ink} bg={bg} />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Studio Preview Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1 p-1 bg-[#D8DADF] border border-[#9FA3AA] rounded-[2px]">
          {LAYOUT_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = brief.layoutPreset === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLayout(opt.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium rounded-[1px] transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                    : "text-[#4D5158] hover:text-[#18191C] border border-transparent"
                }`}
              >
                <Icon className="w-3 h-3" aria-hidden="true" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onCyclePaletteRole}
          className="y2k-btn-chrome inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium rounded-[2px] whitespace-nowrap shrink-0"
        >
          <RefreshCw className="w-3 h-3" aria-hidden="true" />
          <span>Swap Colors</span>
        </button>
      </div>
    </div>
  );
}

export function Y2KStarMark({
  className = "w-3.5 h-3.5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden="true">
      <path d="M12 0 C12.8 8.2 15.8 11.2 24 12 C15.8 12.8 12.8 15.8 12 24 C11.2 15.8 8.2 12.8 0 12 C8.2 11.2 11.2 8.2 12 0 Z" />
    </svg>
  );
}

function GeometricArtwork({
  primary,
  accent,
  ink,
  bg,
}: {
  primary: string;
  accent: string;
  ink: string;
  bg: string;
}) {
  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full h-full object-cover"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="360" height="360" fill={ink} opacity="0.06" />
      <rect x="64" y="54" width="232" height="252" fill={primary} opacity="0.32" />
      <circle cx="180" cy="182" r="88" fill={bg} opacity="0.65" />
      <line x1="64" y1="306" x2="296" y2="54" stroke={accent} strokeWidth="1" opacity="0.8" />
      <path
        d="M180 126 C183 166 196 179 236 182 C196 185 183 198 180 238 C177 198 164 185 124 182 C164 179 177 166 180 126 Z"
        fill={accent}
        opacity="0.7"
      />
    </svg>
  );
}

function GeometricBackdrop({
  primary,
  accent,
  surface,
}: {
  primary: string;
  accent: string;
  surface: string;
}) {
  return (
    <svg
      viewBox="0 0 360 480"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect x="52" y="88" width="256" height="304" fill={surface} opacity="0.1" />
      <circle cx="180" cy="200" r="96" fill={primary} opacity="0.52" />
      <path
        d="M180 144 C182 184 196 198 236 200 C196 202 182 216 180 256 C178 216 164 202 124 200 C164 198 178 184 180 144 Z"
        fill={accent}
        opacity="0.7"
      />
    </svg>
  );
}
