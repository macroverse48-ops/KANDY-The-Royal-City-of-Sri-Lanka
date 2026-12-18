import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { CULTURE_HERITAGE, VIDEO_CHAPTERS, type VideoChapter } from '../data/kandyData';
import { ResilientImage } from './ResilientImage';

interface CultureSectionProps {
  onPlayCultureFilm: (chapter: VideoChapter) => void;
}

export const CultureSection: React.FC<CultureSectionProps> = ({ onPlayCultureFilm }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeItem = CULTURE_HERITAGE[selectedIdx];

  const triggerRelevantFilm = (title: string) => {
    const match =
      title.includes('Perahera')
        ? VIDEO_CHAPTERS.find((v) => v.id === 'vid-esala-perahera')
        : VIDEO_CHAPTERS.find((v) => v.id === 'vid-kandyan-culture');
    if (match) {
      onPlayCultureFilm(match);
    }
  };

  return (
    <section
      id="culture"
      className="py-20 lg:py-28 bg-[#F4EFE6] text-[#141715] border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="font-mono-num text-xs tracking-[0.22em] uppercase text-[#8E691E]">
              04. Living Traditions & Royal Craft
            </p>
            <h2
              className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#141715] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Kandy Culture & Heritage
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#141715]/75 leading-relaxed">
              Every beat of the Geta Bera drum, silver Ves crown, and hand-carved timber pillar
              preserves the living soul of the Kingdom of Kandy.
            </p>
          </div>
        </div>

        {/* Interactive Feature Spotlight */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-14">
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#141715] min-h-[340px] sm:min-h-[420px]">
            <ResilientImage
              src={activeItem.image}
              fallbackSrc={activeItem.fallbackImage}
              alt={activeItem.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-[#F4F1EA]">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#E5C983]">
                  {activeItem.category} · {activeItem.era}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                data-cursor="play"
                onClick={() => triggerRelevantFilm(activeItem.title)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C89B3C] text-[#0B0D0C] text-xs font-semibold uppercase tracking-wider hover:bg-[#E0B75D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play Heritage Film</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-2xl border border-black/10 p-6 sm:p-8">
            <div>
              <p className="font-mono-num text-xs text-[#8E691E] uppercase tracking-widest">
                Selected Cultural Pillar
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#141715]">
                {activeItem.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#141715]/80 leading-relaxed">
                {activeItem.summary}
              </p>
              <p className="mt-4 text-sm text-[#141715]/70 leading-relaxed border-t border-black/10 pt-4">
                {activeItem.details}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2">
              {CULTURE_HERITAGE.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-pressed={idx === selectedIdx}
                  className={`text-left px-3 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer truncate ${
                    idx === selectedIdx
                      ? 'bg-[#141715] text-[#F4F1EA]'
                      : 'bg-[#F4EFE6] text-[#141715]/80 hover:bg-[#EAE2D3]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}. {item.title.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Swiper Cultural Strip */}
        <Swiper
          modules={[EffectCoverflow, Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {CULTURE_HERITAGE.map((item, idx) => (
            <SwiperSlide key={`${item.id}-card`}>
              <button
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="w-full text-left rounded-2xl overflow-hidden border border-black/10 bg-white group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                  <ResilientImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-mono-num text-[#8E691E] uppercase tracking-wider">
                    {item.category} · {item.era}
                  </p>
                  <h4 className="mt-1 font-display text-xl font-semibold text-[#141715]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs text-[#141715]/70 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
