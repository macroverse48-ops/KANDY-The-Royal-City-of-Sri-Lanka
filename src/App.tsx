import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  VIDEO_CHAPTERS,
  type DestinationItem,
  type HeroScene,
  type VideoChapter,
} from './data/kandyData';
import { soundEngine, type SoundMode } from './utils/soundEngine';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExploreSoundStudio } from './components/ExploreSoundStudio';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { DestinationsSection } from './components/DestinationsSection';
import { CultureSection } from './components/CultureSection';
import { GallerySection } from './components/GallerySection';
import { DeveloperSection } from './components/DeveloperSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { VideoModal } from './components/VideoModal';
import { DestinationModal } from './components/DestinationModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [soundMode, setSoundMode] = useState<SoundMode>('video');
  const [volume, setVolume] = useState(0.65);

  const [activeVideo, setActiveVideo] = useState<VideoChapter | null>(null);
  const [activeDestination, setActiveDestination] = useState<DestinationItem | null>(null);

  const appRef = useRef<HTMLDivElement | null>(null);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleChangeMode = useCallback(
    (mode: SoundMode) => {
      setSoundMode(mode);
      soundEngine.setMode(mode);
      if (!soundEnabled) {
        setSoundEnabled(true);
        soundEngine.setEnabled(true);
      }
    },
    [soundEnabled]
  );

  const handleChangeVolume = useCallback((vol: number) => {
    setVolume(vol);
    soundEngine.setVolume(vol);
  }, []);

  const handleWatchExperience = useCallback((scene: HeroScene) => {
    const heroFilm: VideoChapter = {
      id: scene.id,
      number: '00',
      title: scene.title,
      subtitle: 'Aerial Kandy Experience',
      location: 'Kandy Valley, Sri Lanka',
      duration: '01:30',
      description: scene.caption,
      videoUrl: scene.videoUrl,
      posterImage: scene.fallbackImage,
      ambienceType: 'video',
    };
    setActiveVideo(heroFilm || VIDEO_CHAPTERS[0]);
  }, []);

  // Pause ambient sound engine smoothly whenever a VideoModal is open
  useEffect(() => {
    soundEngine.setPausedForModal(Boolean(activeVideo));
  }, [activeVideo]);

  // GSAP ScrollTrigger choreography across sections
  useEffect(() => {
    if (!appRef.current) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('section h2').forEach((heading) => {
        gsap.from(heading, {
          y: 24,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.from('.dest-card', {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#destinations',
          start: 'top 82%',
          once: true,
        },
      });
    }, appRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef} className="min-h-screen bg-[#0B0D0C] text-[#F4F1EA]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <CustomCursor />

      <Navbar soundEnabled={soundEnabled} onToggleSound={handleToggleSound} />

      <main>
        <HeroSection
          soundEnabled={soundEnabled}
          soundMode={soundMode}
          volume={volume}
          onToggleHeroSound={handleToggleSound}
          onWatchExperience={handleWatchExperience}
        />

        <ExploreSoundStudio
          soundEnabled={soundEnabled}
          soundMode={soundMode}
          volume={volume}
          onToggleSound={handleToggleSound}
          onChangeMode={handleChangeMode}
          onChangeVolume={handleChangeVolume}
        />

        <VideoShowcaseSection onSelectVideo={setActiveVideo} />

        <DestinationsSection onSelectDestination={setActiveDestination} />

        <CultureSection onPlayCultureFilm={setActiveVideo} />

        <GallerySection />

        <DeveloperSection />

        <ContactSection />
      </main>

      <FloatingWhatsApp />

      <VideoModal chapter={activeVideo} onClose={() => setActiveVideo(null)} />
      <DestinationModal
        destination={activeDestination}
        onClose={() => setActiveDestination(null)}
      />
    </div>
  );
}
