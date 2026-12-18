import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import {
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/kandyData';
import { filterGalleryItems } from '../utils/kandyHelpers';
import { ResilientImage } from './ResilientImage';
import { LightboxModal } from './LightboxModal';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Sacred Heritage',
  'Nature & Highlands',
  'Festivals & Dance',
  'Architecture',
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(
    () => filterGalleryItems(GALLERY_ITEMS, activeCategory),
    [activeCategory]
  );

  const openPhoto = (photo: GalleryPhoto) => {
    const idx = filteredPhotos.findIndex((p) => p.id === photo.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="gallery"
      className="py-20 lg:py-28 bg-[#0B0D0C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono-num text-xs tracking-[0.22em] uppercase text-[#C89B3C]">
              05. Photographic Monograph
            </p>
            <h2
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F1EA]"
              style={{ textWrap: 'balance' }}
            >
              Kandy Through the Lens
            </h2>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter gallery photographs by category"
            className="flex flex-wrap items-center gap-2 bg-[#141816] p-1.5 rounded-xl border border-white/10"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-[#C89B3C] text-[#0B0D0C] font-semibold'
                      : 'text-[#F4F1EA]/75 hover:text-[#F4F1EA]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count Indicator */}
        <p className="mb-6 text-xs font-mono-num text-[#F4F1EA]/60">
          Showing {filteredPhotos.length} of {GALLERY_ITEMS.length} archival photographs
        </p>

        {/* True Masonry Layout with CSS Columns */}
        <div
          data-testid="gallery-masonry"
          className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
        >
          {filteredPhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              data-cursor="zoom"
              onClick={() => openPhoto(photo)}
              aria-label={`Open photograph: ${photo.title}`}
              className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden border border-white/10 bg-[#141816] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
            >
              <div
                className={`overflow-hidden ${
                  photo.aspect === 'portrait'
                    ? 'aspect-[3/4]'
                    : photo.aspect === 'wide'
                      ? 'aspect-[16/10]'
                      : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={photo.image}
                  fallbackSrc={photo.fallbackImage}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 border border-white/20 text-[#F4F1EA] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-mono-num text-[#C89B3C]">
                  {photo.category} · {photo.location}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#F4F1EA]">
                  {photo.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          photos={filteredPhotos}
          activeIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
};
