import { useRef, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Pipette,
  RefreshCw,
  Upload,
  X,
} from "lucide-react";
import type { ColorPalette, PaletteColor } from "../types/poster";
import { buildPinterestSearchUrl, getContrastText } from "../utils/fonts";
import {
  extractPaletteFromImage,
  samplePixelHex,
} from "../utils/colorExtractor";
import { Y2KStarMark } from "./PosterCanvas";

interface PaletteSectionProps {
  palette: ColorPalette;
  isLoading: boolean;
  onShuffle: () => void;
  onApplyPalette: (palette: ColorPalette) => void;
  onUpdateSwatch: (index: number, hex: string) => void;
  error: string | null;
}

const ROLE_LABELS: Record<string, string> = {
  background: "Background",
  surface: "Surface",
  primary: "Primary",
  accent: "Accent",
  ink: "Ink",
};

export function PaletteSection({
  palette,
  isLoading,
  onShuffle,
  onApplyPalette,
  onUpdateSwatch,
  error,
}: PaletteSectionProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedCss, setCopiedCss] = useState(false);

  // Client-side upload & eyedropper state (no API key needed)
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [uploadedSrc, setUploadedSrc] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);
  const [mutedExtract, setMutedExtract] = useState(true);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      setCopiedHex(null);
    }
  };

  const copyCssVars = async () => {
    const css = palette.colors
      .map((c) => `  --poster-${c.role}: ${c.hex}; /* ${c.name} */`)
      .join("\n");
    const block = `:root {\n${css}\n}`;
    try {
      await navigator.clipboard.writeText(block);
      setCopiedCss(true);
      window.setTimeout(() => setCopiedCss(false), 1800);
    } catch {
      setCopiedCss(false);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setUploadError("Please upload a JPG, PNG, WebP, or GIF image.");
      return;
    }
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) return;
      setUploadedSrc(dataUrl);
      setUploadedName(file.name);
      setActiveSlot(null);

      const tempImg = new Image();
      tempImg.onload = () => {
        const extracted = extractPaletteFromImage(
          tempImg,
          file.name,
          mutedExtract
        );
        onApplyPalette(extracted);
      };
      tempImg.onerror = () => {
        setUploadError("Could not read colors from that image file.");
      };
      tempImg.src = dataUrl;
    };
    reader.onerror = () => {
      setUploadError("Failed to open that image file.");
    };
    reader.readAsDataURL(file);
  };

  const handleToggleMuted = (nextMuted: boolean) => {
    setMutedExtract(nextMuted);
    if (imgRef.current && uploadedSrc) {
      const reExtracted = extractPaletteFromImage(
        imgRef.current,
        uploadedName,
        nextMuted
      );
      onApplyPalette(reExtracted);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleImagePick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (activeSlot === null || !imgRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    const sampled = samplePixelHex(imgRef.current, normX, normY);
    onUpdateSwatch(activeSlot, sampled);
  };

  const clearUpload = () => {
    setUploadedSrc(null);
    setUploadedName("");
    setActiveSlot(null);
    setUploadError(null);
  };

  const pinterestUrl = buildPinterestSearchUrl(palette.pinterestQuery);

  return (
    <section id="palette" className="scroll-mt-20 py-14">
      <div className="y2k-window rounded-[2px] overflow-hidden">
        <div className="y2k-titlebar px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Y2KStarMark className="w-3 h-3 text-[#5C616A]" />
            <span className="font-mono text-[11px] text-[#35383E]">
              01 · Color Palette · Upload or Shuffle (No API Needed)
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#5C616A] tabular-nums">
            5 swatches
          </span>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium tracking-[-0.01em] text-[#18191C]">
                {palette.name}
              </h2>
              <p className="text-sm text-[#585C63] mt-1">{palette.mood}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={copyCssVars}
                className="y2k-btn-chrome inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
              >
                {copiedCss ? (
                  <Check className="w-3.5 h-3.5 text-[#3F4D44]" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedCss ? "Copied CSS" : "Copy CSS"}</span>
              </button>

              <a
                href={pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="y2k-btn-chrome inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
              >
                <span>Browse on Pinterest</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onShuffle}
                disabled={isLoading}
                className="y2k-btn-dark inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-[2px] disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>{isLoading ? "Generating..." : "Shuffle Palette"}</span>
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

          {/* Upload Any Image (Pinterest Screenshot, Photo, Film Still) -> Extract Colors */}
          <div className="mb-7 pb-7 border-b border-dashed border-[#B7BBC2]">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload an image to extract its color palette"
            />

            {!uploadedSrc ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-5 border border-dashed transition-colors rounded-[2px] ${
                  isDragging
                    ? "bg-[#E2E4E8] border-[#18191C]"
                    : "bg-[#F8F9FA] border-[#9FA3AA]"
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#18191C]">
                    Extract colors from any Pinterest screenshot or photo
                  </p>
                  <p className="text-xs text-[#585C63] mt-0.5">
                    Drop a JPG, PNG, or WebP here—runs completely in your browser, no API needed.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <div className="flex items-center gap-1 p-0.5 bg-[#D8DADF] border border-[#9FA3AA] rounded-[2px]">
                    <button
                      type="button"
                      onClick={() => setMutedExtract(true)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-[1px] whitespace-nowrap shrink-0 ${
                        mutedExtract
                          ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                          : "text-[#4D5158] border border-transparent"
                      }`}
                    >
                      Muted
                    </button>
                    <button
                      type="button"
                      onClick={() => setMutedExtract(false)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-[1px] whitespace-nowrap shrink-0 ${
                        !mutedExtract
                          ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                          : "text-[#4D5158] border border-transparent"
                      }`}
                    >
                      Original
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="y2k-btn-chrome inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-[2px] whitespace-nowrap shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Upload Image</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="y2k-enter grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-[#F8F9FA] border border-[#9FA3AA] p-4 rounded-[2px]">
                <div className="md:col-span-4 relative">
                  <img
                    ref={imgRef}
                    src={uploadedSrc}
                    alt={`Uploaded reference: ${uploadedName}`}
                    onClick={handleImagePick}
                    className={`w-full max-h-48 object-contain bg-[#E6E7E9] border border-[#B7BBC2] ${
                      activeSlot !== null ? "cursor-crosshair" : "cursor-default"
                    }`}
                  />
                </div>

                <div className="md:col-span-8 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[10.5px] text-[#585C63] truncate">
                        {uploadedName}
                      </p>
                      <p className="text-sm font-medium text-[#18191C] mt-0.5">
                        {activeSlot !== null
                          ? `Click any spot on the image to replace ${ROLE_LABELS[palette.colors[activeSlot]?.role ?? ""] ?? "swatch"}`
                          : "Select a swatch below to pick a custom color from this image"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={clearUpload}
                      aria-label="Remove uploaded image"
                      className="y2k-btn-chrome p-1.5 rounded-[2px] shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Quick eyedropper target buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#585C63] mr-1">
                      <Pipette className="w-3 h-3" aria-hidden="true" />
                      <span>Eyedropper slot:</span>
                    </span>
                    {palette.colors.map((c: PaletteColor, idx: number) => {
                      const selected = activeSlot === idx;
                      return (
                        <button
                          key={c.role}
                          type="button"
                          onClick={() => setActiveSlot(selected ? null : idx)}
                          className={`${
                            selected ? "y2k-btn-dark" : "y2k-btn-chrome"
                          } inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-[2px] whitespace-nowrap shrink-0`}
                        >
                          <span
                            className="w-2.5 h-2.5 border border-black/20"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{ROLE_LABELS[c.role] ?? c.role}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <div className="flex items-center gap-1 p-0.5 bg-[#D8DADF] border border-[#9FA3AA] rounded-[2px]">
                      <button
                        type="button"
                        onClick={() => handleToggleMuted(true)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-[1px] whitespace-nowrap shrink-0 ${
                          mutedExtract
                            ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                            : "text-[#4D5158] border border-transparent"
                        }`}
                      >
                        Soft Muted
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleMuted(false)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-[1px] whitespace-nowrap shrink-0 ${
                          !mutedExtract
                            ? "bg-[#F8F9FA] text-[#18191C] border border-[#8A8F98]"
                            : "text-[#4D5158] border border-transparent"
                        }`}
                      >
                        Original Tone
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="y2k-btn-chrome inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium rounded-[2px] whitespace-nowrap shrink-0"
                    >
                      <Upload className="w-3 h-3" aria-hidden="true" />
                      <span>Replace Image</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {uploadError && (
              <p className="mt-2.5 text-xs text-[#4F3B3A]" role="alert">
                {uploadError}
              </p>
            )}
          </div>

          {/* 5 Swatch Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
            {palette.colors.map((swatch, idx) => {
              const textColor = getContrastText(swatch.hex);
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={`${palette.id}-${swatch.role}-${idx}`}
                  type="button"
                  onClick={() => copyHex(swatch.hex)}
                  style={{ animationDelay: `${idx * 45}ms` }}
                  className="y2k-enter group text-left flex flex-col focus-visible:outline-offset-4"
                >
                  <div
                    className="w-full h-36 sm:h-44 border border-[#8A8F98] flex flex-col justify-between p-3.5 transition-transform duration-150 group-hover:-translate-y-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                    style={{ backgroundColor: swatch.hex, color: textColor }}
                  >
                    <span className="font-mono text-[10px] tracking-[0.06em] opacity-85">
                      {ROLE_LABELS[swatch.role] ?? swatch.role}
                    </span>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium tabular-nums">
                        {swatch.hex}
                      </span>
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy
                          className="w-3.5 h-3.5 opacity-0 group-hover:opacity-85 transition-opacity"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                  <div className="pt-2 flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[#18191C] truncate">
                      {swatch.name}
                    </span>
                    {isCopied && (
                      <span className="font-mono text-[10px] text-[#3F4D44] shrink-0">
                        Copied
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-[#585C63]">
            Click any swatch to copy its hex code. Both uploading an image and shuffling palettes run right in your browser with no API key required.
          </p>
        </div>
      </div>
    </section>
  );
}
