import React, { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        window.setTimeout(onComplete, 380);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      data-testid="preloader-overlay"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070908] text-[#F4F1EA] transition-all duration-500 ${
        closing ? 'opacity-0 pointer-events-none scale-[1.02]' : 'opacity-100'
      }`}
    >
      <div className="max-w-md px-6 text-center">
        <p className="font-mono-num text-[11px] tracking-[0.32em] text-[#C89B3C] uppercase mb-3">
          Senkadagalapura · Est. 1469
        </p>
        <h2 className="font-display text-5xl md:text-6xl font-semibold tracking-wide text-[#F4F1EA]">
          KANDY
        </h2>
        <p className="mt-2 text-xs tracking-[0.22em] text-[#F4F1EA]/65 uppercase">
          The Royal City of Sri Lanka
        </p>

        <div className="mt-8 w-56 mx-auto h-[2px] bg-white/10 overflow-hidden">
          <div
            className="h-full bg-[#C89B3C] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#F4F1EA]/55 font-mono-num">
          <span>{progress}%</span>
          <button
            type="button"
            onClick={() => {
              setClosing(true);
              onComplete();
            }}
            className="text-[#C89B3C] hover:text-[#E5BC63] underline underline-offset-4 cursor-pointer"
          >
            Enter Experience
          </button>
        </div>
      </div>
    </div>
  );
};
