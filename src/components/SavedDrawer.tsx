import { X, Trash2 } from "lucide-react";
import type { PosterBrief } from "../types/poster";
import { Y2KStarMark } from "./PosterCanvas";

interface SavedDrawerProps {
  isOpen: boolean;
  briefs: PosterBrief[];
  activeId: string;
  onClose: () => void;
  onSelect: (brief: PosterBrief) => void;
  onDelete: (id: string) => void;
}

export function SavedDrawer({
  isOpen,
  briefs,
  activeId,
  onClose,
  onSelect,
  onDelete,
}: SavedDrawerProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#18191C]/28 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Saved poster briefs"
      onClick={onClose}
    >
      <div
        className="y2k-drawer-in w-full max-w-md bg-[#F2F3F4] h-full border-l border-[#9FA3AA] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="y2k-titlebar flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <Y2KStarMark className="w-3 h-3 text-[#5C616A]" />
            <span className="font-mono text-[11px] text-[#35383E] tabular-nums">
              saved_briefs ({briefs.length})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved briefs"
            className="y2k-btn-chrome p-1 rounded-[2px]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-4 border-b border-dashed border-[#B7BBC2]">
          <h2 className="text-2xl font-medium text-[#18191C]">
            Saved Archive
          </h2>
          <p className="text-xs text-[#585C63] mt-0.5">Stored locally in your browser</p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-2">
          {briefs.length === 0 ? (
            <div className="py-14 text-center">
              <Y2KStarMark className="w-5 h-5 text-[#9FA3AA] mx-auto mb-3 y2k-star-idle" />
              <p className="text-sm font-medium text-[#18191C]">No saved briefs yet</p>
              <p className="text-xs text-[#585C63] mt-1">
                Save any movie or event prompt to return to it while you practice.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-dashed divide-[#B7BBC2]">
              {briefs.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(item);
                        onClose();
                      }}
                      className="flex-1 text-left group min-w-0"
                    >
                      <div className="flex items-center gap-2 font-mono text-[10.5px] text-[#585C63] mb-1">
                        <span>{item.format === "movie" ? "Movie" : "Event"}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.genre}</span>
                        {isActive && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#18191C] font-medium">Open</span>
                          </>
                        )}
                      </div>
                      <p className="font-display text-2xl font-medium text-[#18191C] group-hover:text-[#4F5761] transition-colors truncate">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-1 mt-2.5">
                        {item.palette.colors.map((c, idx) => (
                          <span
                            key={idx}
                            className="w-5 h-5 border border-[#8A8F98]"
                            style={{ backgroundColor: c.hex }}
                            title={`${c.name} ${c.hex}`}
                          />
                        ))}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="y2k-btn-chrome p-2 rounded-[2px] shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
