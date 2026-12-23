import { useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import type { FontRecommendation } from "../types/poster";
import { Y2KStarMark } from "./PosterCanvas";

interface FontsSectionProps {
  fonts: FontRecommendation[];
  isLoading: boolean;
  onShuffle: (count: 2 | 3) => void;
  error: string | null;
}

export function FontsSection({
  fonts,
  isLoading,
  onShuffle,
  error,
}: FontsSectionProps) {
  const [previewOverride, setPreviewOverride] = useState("");
  const [pairCount, setPairCount] = useState<2 | 3>(fonts.length === 2 ? 2 : 3);

  useEffect(() => {
    setPairCount(fonts.length === 2 ? 2 : 3);
  }, [fonts.length]);

  const handleToggleCount = (count: 2 | 3) => {
    setPairCount(count);
    onShuffle(count);
  };

  return (
    <section
      id="fonts"
      className="scroll-mt-20 py-14"
    >
      <div className="y2k-window rounded-[2px] overflow-hidden">
        <div className="y2k-titlebar px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Y2KStarMark className="w-3 h-3 text-[#5C616A]" />
            <span className="font-mono text-[11px] text-[#35383E]">
              02 · Type Specimens · Free Open-Source
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#5C616A] tabular-nums">
            {fonts.length} families
          </span>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.01em] text-[#18191C]">
                Recommended Fonts ({fonts.length})
              </h2>
              <p className="text-sm text-[#585C63] mt-1">
                Live Google Fonts specimens you can test here and download free for personal or commercial practice.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="flex items-center gap-1 p-1 bg-[#D8DADF] border border-[#9FA3AA] rounded-[2px]">
                <button
                  type="button"
                  onClick={() => handleToggleCount(2)}
                  disabled={isLoading}
                  className={`px-3 py-1.5 text-xs font-medium rounded-[1px] transition-colors whitespace-nowrap shrink-0 ${
                    pairCount === 2
                      ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                      : "text-[#4D5158] hover:text-[#18191C] border border-transparent"
                  }`}
                >
                  2 Fonts
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleCount(3)}
                  disabled={isLoading}
                  className={`px-3 py-1.5 text-xs font-medium rounded-[1px] transition-colors whitespace-nowrap shrink-0 ${
                    pairCount === 3
                      ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                      : "text-[#4D5158] hover:text-[#18191C] border border-transparent"
                  }`}
                >
                  3 Fonts
                </button>
              </div>

              <button
                type="button"
                onClick={() => onShuffle(pairCount)}
                disabled={isLoading}
                className="y2k-btn-dark inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-[2px] disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>{isLoading ? "Pairing..." : "Shuffle Fonts"}</span>
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 px-4 py-3 text-sm text-[#4F3B3A] bg-[#EAE3E2] border border-[#C6B8B6] rounded-[2px]"
            >
              {error}
            </div>
          )}

          {/* Editable live specimen input */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-3 pb-6 border-b border-dashed border-[#B7BBC2]">
            <label
              htmlFor="specimen-text-input"
              className="font-mono text-[11px] text-[#585C63] whitespace-nowrap shrink-0"
            >
              Preview text:
            </label>
            <input
              id="specimen-text-input"
              type="text"
              value={previewOverride}
              onChange={(e) => setPreviewOverride(e.target.value)}
              placeholder="Type any headline, date, or tagline to test across all fonts..."
              className="y2k-input w-full max-w-lg px-3.5 py-2 text-sm rounded-[2px] text-[#18191C] placeholder:text-[#868A92]"
            />
            {previewOverride && (
              <button
                type="button"
                onClick={() => setPreviewOverride("")}
                className="text-xs text-[#585C63] hover:text-[#18191C] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Reset
              </button>
            )}
          </div>

          {/* Font specimen rows */}
          <div className="divide-y divide-dashed divide-[#B7BBC2]">
            {fonts.map((font, index) => {
              const sample = previewOverride.trim() || font.sampleText;
              const isHeadline = index === 0;
              return (
                <div
                  key={`${font.name}-${index}`}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className="y2k-enter py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-4 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] text-[#585C63]">
                      <span>{font.role}</span>
                      <span aria-hidden="true">·</span>
                      <span>{font.category}</span>
                    </div>
                    <h3 className="text-2xl font-medium text-[#18191C]">
                      {font.name}
                    </h3>
                    <p className="text-sm text-[#585C63] leading-relaxed">
                      {font.whyItWorks}
                    </p>
                    <div className="pt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-[#585C63] font-mono tabular-nums">
                      <span>Weights: {font.weights}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sans">{font.license}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-6 flex items-center min-h-[72px]">
                    <p
                      className={`text-[#18191C] leading-tight break-words w-full ${
                        isHeadline
                          ? "text-3xl md:text-5xl font-medium"
                          : index === 1
                          ? "text-2xl md:text-3xl font-normal"
                          : "text-base md:text-lg"
                      }`}
                      style={{ fontFamily: `"${font.name}", sans-serif` }}
                    >
                      {sample}
                    </p>
                  </div>

                  <div className="lg:col-span-2 flex lg:justify-end">
                    <a
                      href={font.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="y2k-btn-chrome inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download Free</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
