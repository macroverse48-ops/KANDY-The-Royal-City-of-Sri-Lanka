import React from 'react';
import {
  Bird,
  Compass,
  Music,
  Trees,
  Volume2,
  VolumeX,
  Waves,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import type { SoundMode } from '../utils/soundEngine';
import { GENERATED_IMAGES, LOCAL_WIKIMEDIA_IMAGES } from '../data/kandyData';
import { ResilientImage } from './ResilientImage';

interface ExploreSoundStudioProps {
  soundEnabled: boolean;
  soundMode: SoundMode;
  volume: number;
  onToggleSound: () => void;
  onChangeMode: (mode: SoundMode) => void;
  onChangeVolume: (vol: number) => void;
}

const SOUND_MODES: {
  id: SoundMode;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'video',
    label: 'Video Original Audio',
    subtitle: 'Live atmospheric audio from active footage',
    icon: <Volume2 className="w-4 h-4" />,
  },
  {
    id: 'cinematic',
    label: 'Ceylon Cinematic Score',
    subtitle: 'Warm ambient score & harmonic temple drone',
    icon: <Music className="w-4 h-4" />,
  },
  {
    id: 'nature',
    label: 'Forest & Waterfall',
    subtitle: 'Highland cascades & tropical rainforest canopy',
    icon: <Waves className="w-4 h-4" />,
  },
  {
    id: 'birds',
    label: 'Sanctuary Birdsong',
    subtitle: 'Dawn chorus in Udawattakele Forest Reserve',
    icon: <Bird className="w-4 h-4" />,
  },
];

const HERITAGE_SLIDES = [
  {
    title: 'Last Capital of Sinhalese Kings',
    metric: '1469 – 1815 AD',
    copy: 'Protected by emerald mountain ramparts and the winding Mahaweli River, Senkadagalapura preserved sovereign Sri Lankan art, statecraft, and monastic learning.',
    image: GENERATED_IMAGES.sunriseAerial,
    fallback: LOCAL_WIKIMEDIA_IMAGES.kandyLake,
  },
  {
    title: 'UNESCO World Heritage Sanctuary',
    metric: 'Sacred Tooth Relic',
    copy: 'Sri Dalada Maligawa stands at the spiritual center of Kandy, where daily dawn and twilight rituals echo across lotus-filled moats.',
    image: GENERATED_IMAGES.sacredTooth,
    fallback: GENERATED_IMAGES.sunriseAerial,
  },
  {
    title: 'Highland Botanical & Forest Realm',
    metric: '500m – 1,160m ASL',
    copy: 'From Udawattakele’s primeval lianas to Peradeniya’s Royal Palm avenues and misty Hanthana tea ridges, nature cradles the city.',
    image: GENERATED_IMAGES.peradeniya,
    fallback: LOCAL_WIKIMEDIA_IMAGES.udawattakele,
  },
];

export const ExploreSoundStudio: React.FC<ExploreSoundStudioProps> = ({
  soundEnabled,
  soundMode,
  volume,
  onToggleSound,
  onChangeMode,
  onChangeVolume,
}) => {
  return (
    <section
      id="explore"
      className="relative py-20 lg:py-28 bg-[#101412] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle floating highland mist particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span
          className="particle-float absolute top-16 left-[12%] w-2 h-2 rounded-full bg-[#C89B3C]/40"
          style={{ ['--dur' as string]: '10s', ['--delay' as string]: '0s' }}
        />
        <span
          className="particle-float absolute top-40 right-[18%] w-1.5 h-1.5 rounded-full bg-[#C89B3C]/35"
          style={{ ['--dur' as string]: '12s', ['--delay' as string]: '2s' }}
        />
        <span
          className="particle-float absolute bottom-24 left-[38%] w-2.5 h-2.5 rounded-full bg-[#5B8E7D]/30"
          style={{ ['--dur' as string]: '14s', ['--delay' as string]: '1s' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro + Swiper Highlights */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono-num text-xs tracking-[0.22em] uppercase text-[#C89B3C]">
                01. The Royal Highland Sanctuary
              </p>
              <h2
                className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F1EA] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Where Sacred Heritage Meets Misty Peaks
              </h2>
              <p className="mt-5 text-[#F4F1EA]/80 leading-relaxed text-[15px] sm:text-base">
                Cradled in a lush amphitheater of hills in central Sri Lanka, Kandy is a living
                chronicle of royal courts, sacred relics, woodcarvers, and emerald tea valleys.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-[#C89B3C]">
                    1988
                  </p>
                  <p className="mt-1 text-xs text-[#F4F1EA]/65">UNESCO Listing</p>
                </div>
                <div>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-[#C89B3C]">
                    10+
                  </p>
                  <p className="mt-1 text-xs text-[#F4F1EA]/65">Royal Landmarks</p>
                </div>
                <div>
                  <p className="font-mono-num text-xl sm:text-2xl font-semibold text-[#C89B3C]">
                    500m
                  </p>
                  <p className="mt-1 text-xs text-[#F4F1EA]/65">Valley Elevation</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4 text-xs text-[#F4F1EA]/70">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#C89B3C]" />
                <span>7.2906° N · 80.6337° E</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Trees className="w-4 h-4 text-[#C89B3C]" />
                <span>Central Province</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 5000, disableOnInteraction: true }}
              pagination={{ clickable: true }}
              spaceBetween={20}
              className="rounded-2xl overflow-hidden border border-white/10 h-full min-h-[340px]"
            >
              {HERITAGE_SLIDES.map((slide) => (
                <SwiperSlide key={slide.title}>
                  <div className="relative h-[380px] sm:h-[430px] w-full">
                    <ResilientImage
                      src={slide.image}
                      fallbackSrc={slide.fallback}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0C]/90 via-[#0B0D0C]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <p className="font-mono-num text-xs text-[#C89B3C] tracking-wider uppercase">
                        {slide.metric}
                      </p>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
                        {slide.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#F4F1EA]/80 max-w-xl leading-relaxed">
                        {slide.copy}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Interactive Luxury Soundscape System */}
        <div
          id="sound-studio"
          className="mt-16 rounded-2xl border border-[#C89B3C]/25 bg-[#151A17] p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
            <div className="flex items-start gap-4">
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Mute website audio' : 'Activate website audio'}
                className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                  soundEnabled
                    ? 'bg-[#C89B3C] text-[#0B0D0C]'
                    : 'bg-white/10 text-[#F4F1EA] hover:bg-white/20'
                }`}
              >
                {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
                  Kandy Sensory Soundscape
                </h3>
                <p className="mt-1 text-sm text-[#F4F1EA]/70">
                  Audio remains muted until you activate it. Blend video audio, highland waterfalls,
                  dawn birdsong, or the Ceylon ambient score with smooth crossfades.
                </p>
              </div>
            </div>

            {/* Volume Slider Control */}
            <div className="flex items-center gap-4 min-w-[230px]">
              <label
                htmlFor="master-volume-slider"
                className="text-xs font-medium text-[#F4F1EA]/80 whitespace-nowrap"
              >
                Volume
              </label>
              <input
                id="master-volume-slider"
                type="range"
                min={0}
                max={100}
                value={Math.round(volume * 100)}
                onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                className="w-full accent-[#C89B3C] cursor-pointer"
              />
              <span className="font-mono-num text-xs text-[#C89B3C] w-10 text-right">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOUND_MODES.map((m) => {
              const isSelected = soundMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeMode(m.id)}
                  aria-pressed={isSelected}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#C89B3C]/15 border-[#C89B3C] text-[#F4F1EA]'
                      : 'bg-[#0B0D0C]/50 border-white/10 text-[#F4F1EA]/80 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[#C89B3C]">{m.icon}</span>
                    {isSelected && soundEnabled && (
                      <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
                        <span className="w-[2px] h-full bg-[#C89B3C] animate-eq-1" />
                        <span className="w-[2px] h-full bg-[#C89B3C] animate-eq-2" />
                        <span className="w-[2px] h-full bg-[#C89B3C] animate-eq-3" />
                        <span className="w-[2px] h-full bg-[#C89B3C] animate-eq-4" />
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm font-semibold">{m.label}</p>
                  <p className="mt-1 text-xs text-[#F4F1EA]/65 leading-relaxed">{m.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
