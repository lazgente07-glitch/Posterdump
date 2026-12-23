import { useState } from "react";
import { ArrowUpRight, Search, Loader2 } from "lucide-react";
import type { ResearchResult } from "../types/poster";
import {
  buildArenaSearchUrl,
  buildBehanceSearchUrl,
  buildGoogleImagesUrl,
  buildPinterestSearchUrl,
} from "../utils/fonts";
import { Y2KStarMark } from "./PosterCanvas";

interface ResearchSectionProps {
  suggestedQueries: string[];
  posterContext: string;
  initialQuery: string;
}

export function ResearchSection({
  suggestedQueries,
  posterContext,
  initialQuery,
}: ResearchSectionProps) {
  const [query, setQuery] = useState(initialQuery);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runSearch = async (targetQuery: string) => {
    const cleaned = targetQuery.trim();
    if (!cleaned) return;
    setQuery(cleaned);
    setIsSearching(true);
    setError(null);

    try {
      const response = await fetch("/api/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: cleaned, posterContext }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Search failed. Please try again.");
      }
      setResult(data as ResearchResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not complete research search.");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runSearch(query);
  };

  const activeQuery = (query.trim() || initialQuery || posterContext).trim();

  return (
    <section
      id="research"
      className="scroll-mt-20 py-14"
    >
      <div className="y2k-window rounded-[2px] overflow-hidden">
        <div className="y2k-titlebar px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Y2KStarMark className="w-3 h-3 text-[#5C616A]" />
            <span className="font-mono text-[11px] text-[#35383E]">
              03 · Theme Research · Web Search
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#5C616A]">
            archive browser
          </span>
        </div>

        <div className="p-6 md:p-8">
          <div className="max-w-2xl mb-7">
            <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.01em] text-[#18191C]">
              Research your poster theme
            </h2>
            <p className="text-sm text-[#585C63] mt-1.5 leading-relaxed">
              Search any subject, era, or fashion reference to uncover visual motifs, poster traditions, and live web sources—or jump straight to visual mood boards.
            </p>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-3xl mb-5"
          >
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#6B7078] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a theme, fashion archive, film genre, or visual era..."
                className="y2k-input w-full pl-10 pr-4 py-3 text-sm rounded-[2px] text-[#18191C] placeholder:text-[#868A92]"
              />
            </div>
            <button
              type="submit"
              disabled={isSearching || !query.trim()}
              className="y2k-btn-dark inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.04em] rounded-[2px] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {isSearching ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>Searching...</span>
                </>
              ) : (
                <span>Search Theme</span>
              )}
            </button>
          </form>

          {/* Suggested queries */}
          {suggestedQueries.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7 text-xs">
              <span className="font-mono text-[11px] text-[#585C63]">Suggested:</span>
              {suggestedQueries.map((sq) => (
                <button
                  key={sq}
                  type="button"
                  onClick={() => void runSearch(sq)}
                  className="text-[#18191C] underline underline-offset-4 decoration-[#A8ACB3] hover:decoration-[#18191C] transition-colors text-left"
                >
                  {sq}
                </button>
              ))}
            </div>
          )}

          {/* Visual Reference Launchers */}
          <div className="flex flex-wrap items-center gap-2.5 pt-6 border-t border-dashed border-[#B7BBC2]">
            <span className="font-mono text-[11px] text-[#585C63] mr-1">Open visual boards:</span>
            <a
              href={buildPinterestSearchUrl(activeQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="y2k-btn-chrome inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
            >
              <span>Pinterest</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={buildBehanceSearchUrl(activeQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="y2k-btn-chrome inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
            >
              <span>Behance</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={buildArenaSearchUrl(activeQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="y2k-btn-chrome inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
            >
              <span>Are.na</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={buildGoogleImagesUrl(activeQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="y2k-btn-chrome inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
            >
              <span>Google Images</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 max-w-3xl px-4 py-3 text-sm text-[#4F3B3A] bg-[#EAE3E2] border border-[#C6B8B6] rounded-[2px]"
            >
              {error}
            </div>
          )}

          {/* Results panel */}
          {result && (
            <div className="y2k-enter mt-8 pt-8 border-t border-dashed border-[#B7BBC2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 bg-[#F9FAFB] border border-[#B7BBC2] rounded-[2px] p-6 md:p-8">
                <p className="font-mono text-[11px] text-[#585C63] mb-3">
                  Notes for “{result.query}”
                </p>
                <ResearchProse text={result.summary} />
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <h3 className="font-mono text-[11px] font-medium text-[#18191C]">
                  Web Sources ({result.sources.length})
                </h3>
                {result.sources.length === 0 ? (
                  <p className="text-xs text-[#585C63]">
                    No external links returned for this query. Try one of the visual board buttons above.
                  </p>
                ) : (
                  <ul className="divide-y divide-dashed divide-[#B7BBC2] border-y border-dashed border-[#B7BBC2]">
                    {result.sources.map((src, i) => {
                      let host = src.url;
                      try {
                        host = new URL(src.url).hostname.replace(/^www\./, "");
                      } catch {
                        host = src.url;
                      }
                      return (
                        <li key={`${src.url}-${i}`}>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-start justify-between gap-3 py-3 text-sm text-[#18191C] hover:text-[#4F5761] transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="font-medium leading-snug truncate">
                                {src.title || host}
                              </p>
                              <p className="font-mono text-[10.5px] text-[#585C63] truncate mt-0.5">
                                {host}
                              </p>
                            </div>
                            <ArrowUpRight
                              className="w-4 h-4 shrink-0 text-[#6B7078] group-hover:text-[#18191C] mt-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ResearchProse({ text }: { text: string }) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  return (
    <div className="flex flex-col gap-3 text-sm text-[#35383E] leading-relaxed">
      {lines.map((line, idx) => {
        const clean = line.replace(/\*\*/g, "").replace(/^#+\s*/, "");
        const isHeading =
          /^#+\s*/.test(line) ||
          (/^\d+\.\s+[A-Z]/.test(clean) && clean.length < 75 && !clean.includes("—")) ||
          /^(Visual Motifs|Historical|Lighting|Suggested Keywords)/i.test(clean);

        if (isHeading) {
          const [headingPart, ...restParts] = clean.split("—");
          return (
            <div key={idx} className={idx > 0 ? "pt-2" : ""}>
              <h4 className="font-sans font-semibold text-[#18191C] text-sm">
                {headingPart.trim()}
              </h4>
              {restParts.length > 0 && (
                <p className="mt-1 text-[#3E4147]">{restParts.join("—").trim()}</p>
              )}
            </div>
          );
        }

        const isBullet = /^[-*•]\s+/.test(line);
        if (isBullet) {
          return (
            <p key={idx} className="pl-4 relative text-[#3E4147]">
              <span className="absolute left-0 text-[#6B7078]" aria-hidden="true">
                –
              </span>
              {clean.replace(/^[-*•]\s+/, "")}
            </p>
          );
        }

        return (
          <p key={idx} className="text-[#3E4147]">
            {clean}
          </p>
        );
      })}
    </div>
  );
}
