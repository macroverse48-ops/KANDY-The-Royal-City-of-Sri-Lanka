import React, { useState } from 'react';
import { Clock, MapPin, Maximize2, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { VIDEO_CHAPTERS, type VideoChapter } from '../data/kandyData';
import { ResilientImage } from './ResilientImage';

interface VideoShowcaseSectionProps {
  onSelectVideo: (chapter: VideoChapter) => void;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  onSelectVideo,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="videos"
      className="py-20 lg:py-28 bg-[#0B0D0C] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-num text-xs tracking-[0.22em] uppercase text-[#C89B3C]">
              02. Cinematic Motion Chapters
            </p>
            <h2
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F1EA]"
              style={{ textWrap: 'balance' }}
            >
              Eight Films Across the Royal Valley
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F4F1EA]/70 leading-relaxed">
            Every landmark in Kandy carries its own atmosphere. Select any film chapter to launch
            widescreen cinema playback with original sound and fullscreen mode.
          </p>
        </div>

        {/* Interactive Featured Swiper Reel */}
        <div className="mb-12">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1180: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {VIDEO_CHAPTERS.map((chapter) => (
              <SwiperSlide key={chapter.id}>
                <article
                  onMouseEnter={() => setHoveredId(chapter.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group rounded-2xl overflow-hidden border border-white/10 bg-[#131715] flex flex-col h-full"
                >
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <ResilientImage
                      src={chapter.posterImage}
                      fallbackSrc={chapter.posterImage}
                      alt={chapter.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {hoveredId === chapter.id && (
                      <video
                        src={chapter.videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0C]/85 via-black/20 to-transparent" />

                    <button
                      type="button"
                      data-cursor="play"
                      onClick={() => onSelectVideo(chapter)}
                      aria-label={`Play video: ${chapter.title}`}
                      className="absolute inset-0 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
                    >
                      <span className="w-14 h-14 rounded-full bg-[#C89B3C]/95 text-[#0B0D0C] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </button>

                    <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between text-xs font-mono-num text-[#F4F1EA]/90">
                      <span>Chapter {chapter.number}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#C89B3C]" />
                        {chapter.duration}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="text-xs text-[#C89B3C] font-medium">{chapter.subtitle}</p>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F4F1EA]">
                        {chapter.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#F4F1EA]/75 leading-relaxed line-clamp-3">
                        {chapter.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#F4F1EA]/60 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
                        <span className="truncate">{chapter.location}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectVideo(chapter)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#C89B3C] hover:text-[#E5C983] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Watch Film</span>
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Quick-Access 8-Chapter Index Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {VIDEO_CHAPTERS.map((chapter) => (
            <button
              key={`${chapter.id}-index`}
              type="button"
              onClick={() => onSelectVideo(chapter)}
              className="text-left p-4 rounded-xl border border-white/10 bg-[#121614] hover:border-[#C89B3C]/60 transition-colors flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="min-w-0">
                <p className="font-mono-num text-[11px] text-[#C89B3C]">
                  {chapter.number} · {chapter.duration}
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#F4F1EA] truncate">
                  {chapter.title}
                </p>
              </div>
              <Play className="w-4 h-4 text-[#C89B3C] shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
