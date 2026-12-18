import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Play, Volume2, VolumeX } from 'lucide-react';
import { HERO_SCENES, type HeroScene } from '../data/kandyData';
import type { SoundMode } from '../utils/soundEngine';

interface HeroSectionProps {
  soundEnabled: boolean;
  soundMode: SoundMode;
  volume: number;
  onToggleHeroSound: () => void;
  onWatchExperience: (scene: HeroScene) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  soundEnabled,
  soundMode,
  volume,
  onToggleHeroSound,
  onWatchExperience,
}) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroContainerRef = useRef<HTMLElement | null>(null);

  const activeScene = HERO_SCENES[sceneIndex];
  const shouldUnmuteHeroVideo = soundEnabled && soundMode === 'video';

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroContainerRef);

    return () => ctx.revert();
  }, []);

  // Rotate scenes gently every 14 seconds for aerial & sunrise progression
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 14000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setVideoFailed(false);
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !shouldUnmuteHeroVideo;
    vid.volume = shouldUnmuteHeroVideo ? volume : 0;
    const playPromise = vid.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Fallback to muted autoplay if browser rejects unmuted playback
        vid.muted = true;
        void vid.play().catch(() => undefined);
      });
    }
  }, [activeScene.videoUrl, shouldUnmuteHeroVideo, volume]);

  return (
    <section
      id="home"
      ref={heroContainerRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#0B0D0C]"
    >
      {/* Background Aerial Video Layer with Fallback Image */}
      <div className="absolute inset-0">
        <img
          src={activeScene.fallbackImage}
          alt={activeScene.title}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {!videoFailed && (
          <video
            key={activeScene.id}
            ref={videoRef}
            src={activeScene.videoUrl}
            poster={activeScene.fallbackImage}
            autoPlay
            loop
            muted={!shouldUnmuteHeroVideo}
            playsInline
            preload="auto"
            onError={() => setVideoFailed(true)}
            className="relative w-full h-full object-cover object-center transition-opacity duration-700"
          />
        )}
        {/* Measured scrim for crisp WCAG AA contrast across all frames */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0C] via-[#0B0D0C]/45 to-[#0B0D0C]/55" />
      </div>

      {/* Hero Foreground Editorial Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10 md:pb-14">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="hero-stagger font-mono-num text-xs tracking-[0.26em] uppercase text-[#C89B3C] mb-4">
              Sri Lanka · Central Highlands · {activeScene.elevation}
            </p>
            <h1
              className="hero-stagger font-display text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.94] font-semibold tracking-tight text-[#F4F1EA]"
              style={{ textWrap: 'balance' }}
            >
              KANDY
            </h1>
            <p className="hero-stagger mt-3 font-display text-xl sm:text-2xl md:text-3xl tracking-[0.16em] uppercase text-[#E5C983]">
              THE ROYAL CITY OF SRI LANKA
            </p>
            <p className="hero-stagger mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#F4F1EA]/85">
              &ldquo;Discover the timeless beauty, culture and heritage of Kandy.&rdquo;
            </p>

            {/* Primary CTAs + Sound ON/OFF Button */}
            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#explore"
                data-cursor="explore"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C89B3C] text-[#0B0D0C] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase hover:bg-[#DFB559] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>EXPLORE KANDY</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                data-cursor="play"
                onClick={() => onWatchExperience(activeScene)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#F4F1EA]/35 bg-[#0B0D0C]/45 backdrop-blur-md text-[#F4F1EA] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase hover:border-[#C89B3C] hover:text-[#E5C983] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>WATCH EXPERIENCE</span>
              </button>

              <button
                type="button"
                onClick={onToggleHeroSound}
                aria-pressed={soundEnabled}
                aria-label={
                  soundEnabled ? 'Turn off hero video audio' : 'Turn on hero video audio'
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#F4F1EA] text-xs font-medium tracking-[0.1em] uppercase hover:border-[#C89B3C]/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-4 h-4 text-[#C89B3C]" />
                    <span>Audio Active</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-[#F4F1EA]/70" />
                    <span>Enable Audio</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Scene Selector Strip */}
          <div className="lg:col-span-4 hero-stagger">
            <div className="border-t border-white/15 pt-4">
              <div className="flex items-center justify-between text-xs text-[#F4F1EA]/65 mb-2.5">
                <span className="uppercase tracking-[0.18em]">Aerial Reel Scenes</span>
                <span className="font-mono-num">
                  0{sceneIndex + 1} / 0{HERO_SCENES.length}
                </span>
              </div>
              <p className="text-sm font-medium text-[#F4F1EA]">{activeScene.title}</p>
              <p className="text-xs text-[#F4F1EA]/70 mt-1 leading-relaxed">
                {activeScene.caption}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {HERO_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    aria-label={`Switch hero scene to ${scene.title}`}
                    aria-pressed={idx === sceneIndex}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      idx === sceneIndex
                        ? 'bg-[#C89B3C] text-[#0B0D0C]'
                        : 'bg-white/10 text-[#F4F1EA]/80 hover:bg-white/20'
                    }`}
                  >
                    {idx + 1}. {scene.title.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
