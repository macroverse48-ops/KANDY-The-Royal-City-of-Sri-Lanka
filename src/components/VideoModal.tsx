import React, { useEffect, useRef, useState } from 'react';
import { Maximize, Minimize, Volume2, VolumeX, X } from 'lucide-react';
import type { VideoChapter } from '../data/kandyData';

interface VideoModalProps {
  chapter: VideoChapter | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ chapter, onClose }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!chapter) return;
    setHasError(false);
    setMuted(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);

    if (videoRef.current) {
      videoRef.current.muted = false;
      void videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          setMuted(true);
          void videoRef.current.play().catch(() => undefined);
        }
      });
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [chapter, onClose]);

  if (!chapter) return null;

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.().catch(() => undefined);
    } else {
      void document.exitFullscreen?.().catch(() => undefined);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !muted;
    videoRef.current.muted = next;
    setMuted(next);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Cinema player: ${chapter.title}`}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        ref={containerRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl rounded-2xl overflow-hidden border border-[#C89B3C]/30 bg-[#0D100F] shadow-2xl"
      >
        {/* Player Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono-num text-xs text-[#C89B3C]">
              Chapter {chapter.number} · {chapter.location}
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#F4F1EA] truncate">
              {chapter.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="p-2.5 rounded-full border border-white/15 text-[#F4F1EA] hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#C89B3C]" />}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="p-2.5 rounded-full border border-white/15 text-[#F4F1EA] hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="p-2.5 rounded-full bg-white/10 text-[#F4F1EA] hover:bg-[#C89B3C] hover:text-[#0B0D0C] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Frame */}
        <div className="relative aspect-video bg-black">
          {hasError ? (
            <img
              src={chapter.posterImage}
              alt={chapter.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              key={chapter.id}
              src={chapter.videoUrl}
              poster={chapter.posterImage}
              controls
              autoPlay
              playsInline
              onError={() => setHasError(true)}
              className="w-full h-full object-contain bg-black"
            />
          )}
        </div>

        {/* Caption Bar */}
        <div className="px-5 py-4 bg-[#121614] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[#F4F1EA]/80">
          <p>{chapter.description}</p>
          <span className="font-mono-num text-xs text-[#C89B3C] shrink-0">
            Duration {chapter.duration}
          </span>
        </div>
      </div>
    </div>
  );
};
