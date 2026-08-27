import React, { useEffect, useCallback, useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

interface PhotoLightboxProps {
  title: string;
  photos: string[];
  startIndex?: number;
  onClose: () => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  title,
  photos,
  startIndex = 0,
  onClose
}) => {
  const [index, setIndex] = useState(
    Math.min(Math.max(startIndex, 0), Math.max(photos.length - 1, 0))
  );

  const hasMultiple = photos.length > 1;
  const current = photos[index] || photos[0];

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + photos.length) % photos.length);
  }, [photos.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasMultiple) goPrev();
      if (e.key === "ArrowRight" && hasMultiple) goNext();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, goPrev, goNext, hasMultiple]);

  if (!photos.length) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photos`}
      onClick={onClose}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between gap-3 px-4 pt-safe py-3 border-b border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-white truncate">{title}</h3>
          {hasMultiple && (
            <p className="text-[11px] text-white/60">
              Photo {index + 1} of {photos.length}
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          className="touch-target flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Close gallery"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main image */}
      <div
        className="flex-1 relative flex items-center justify-center px-4 py-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            onClick={goPrev}
            className="absolute left-2 md:left-4 z-10 w-11 h-11 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-black/70 transition-colors touch-target"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        <img
          key={current}
          src={current}
          alt={`${title} — photo ${index + 1}`}
          className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
        />

        {hasMultiple && (
          <button
            onClick={goNext}
            className="absolute right-2 md:right-4 z-10 w-11 h-11 rounded-full bg-black/50 border border-white/20 text-white flex items-center justify-center hover:bg-black/70 transition-colors touch-target"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Thumbnails */}
      {hasMultiple && (
        <div
          className="px-4 pb-safe pb-4 pt-2 border-t border-white/10"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex gap-2 overflow-x-auto no-scrollbar justify-center py-1">
            {photos.map((src, i) => (
              <button
                key={src}
                onClick={() => setIndex(i)}
                className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                  i === index
                    ? "border-primary scale-105"
                    : "border-white/20 opacity-70 hover:opacity-100"
                }`}
                aria-label={`View photo ${i + 1}`}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface ClickableCoverProps {
  title: string;
  coverUrl: string;
  photos: string[];
  className?: string;
  imgClassName?: string;
  onOpen: (title: string, photos: string[], startIndex?: number) => void;
  children?: React.ReactNode;
  badgeCount?: boolean;
}

/** Clickable cover image that opens the photo lightbox */
export const ClickableCover: React.FC<ClickableCoverProps> = ({
  title,
  coverUrl,
  photos,
  className = "",
  imgClassName = "w-full h-full object-cover",
  onOpen,
  children,
  badgeCount = true
}) => {
  const startIndex = Math.max(0, photos.indexOf(coverUrl));
  const count = photos.length;

  return (
    <button
      type="button"
      onClick={() => onOpen(title, photos, startIndex >= 0 ? startIndex : 0)}
      className={`relative block w-full overflow-hidden cursor-zoom-in text-left group/photo ${className}`}
      aria-label={count > 1 ? `View ${count} photos of ${title}` : `View photo of ${title}`}
    >
      <img alt={title} className={imgClassName} src={coverUrl} />
      {children}
      {badgeCount && count > 1 && (
        <span className="absolute bottom-2 right-2 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-md">
          <Images className="w-3 h-3" />
          {count}
        </span>
      )}
    </button>
  );
};
