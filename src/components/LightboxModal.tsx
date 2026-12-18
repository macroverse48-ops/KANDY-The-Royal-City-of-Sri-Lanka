import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/kandyData';
import { computeNextIndex } from '../utils/kandyHelpers';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  activeIndex,
  onChangeIndex,
  onClose,
}) => {
  const photo = photos[activeIndex];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex(computeNextIndex(activeIndex, photos.length, 1));
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex(computeNextIndex(activeIndex, photos.length, -1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onChangeIndex, onClose, photos.length]);

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Lightbox viewer: ${photo.title}`}
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/95 backdrop-blur-lg p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl flex flex-col gap-4"
      >
        <div className="flex items-center justify-between text-[#F4F1EA]">
          <div>
            <p className="font-mono-num text-xs text-[#C89B3C]">
              {activeIndex + 1} / {photos.length} · {photo.category} · {photo.location}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold">
              {photo.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="p-2.5 rounded-full bg-white/10 text-[#F4F1EA] hover:bg-[#C89B3C] hover:text-[#0B0D0C] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative rounded-2xl overflow-hidden bg-black border border-white/15 max-h-[70vh] flex items-center justify-center">
          <ResilientImage
            key={photo.id}
            src={photo.image}
            fallbackSrc={photo.fallbackImage}
            alt={photo.title}
            loading="eager"
            className="max-h-[70vh] w-auto object-contain mx-auto"
          />

          <button
            type="button"
            onClick={() => onChangeIndex(computeNextIndex(activeIndex, photos.length, -1))}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-[#F4F1EA] flex items-center justify-center hover:border-[#C89B3C] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex(computeNextIndex(activeIndex, photos.length, 1))}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/70 border border-white/20 text-[#F4F1EA] flex items-center justify-center hover:border-[#C89B3C] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#F4F1EA]/75">
          <p>{photo.caption}</p>
          <p className="font-mono-num text-xs text-[#C89B3C] shrink-0">
            {photo.cameraMeta} · {photo.credit}
          </p>
        </div>
      </div>
    </div>
  );
};
