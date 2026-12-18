import React, { useEffect, useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { calculateScrollProgress } from '../utils/kandyHelpers';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore Kandy', href: '#explore' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Culture', href: '#culture' },
  { label: 'Videos', href: '#videos' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Developer', href: '#about-developer' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ soundEnabled, onToggleSound }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 40);
      setScrollProgress(
        calculateScrollProgress(
          top,
          document.documentElement.scrollHeight,
          window.innerHeight
        )
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0B0D0C]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#0B0D0C]/75 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
        >
          KANDY
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#F4F1EA]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#C89B3C] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#C89B3C] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-[#C89B3C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary sound control + compact mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute soundscape' : 'Enable soundscape'}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C89B3C] ${
              soundEnabled
                ? 'bg-[#C89B3C] text-[#0B0D0C] border-[#C89B3C]'
                : 'bg-white/5 text-[#F4F1EA] border-white/20 hover:border-[#C89B3C]/60'
            }`}
          >
            {soundEnabled ? (
              <>
                <span className="flex items-end gap-[2px] h-3" aria-hidden="true">
                  <span className="w-[2px] h-full bg-[#0B0D0C] animate-eq-1" />
                  <span className="w-[2px] h-full bg-[#0B0D0C] animate-eq-2" />
                  <span className="w-[2px] h-full bg-[#0B0D0C] animate-eq-3" />
                </span>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 opacity-80" />
                <span>Sound Off</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-[#F4F1EA] hover:border-[#C89B3C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div
        role="progressbar"
        aria-label="Page reading progress"
        aria-valuenow={scrollProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-[2px] w-full bg-white/5"
      >
        <div
          className="h-full bg-[#C89B3C] transition-[width] duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="xl:hidden bg-[#0B0D0C]/98 backdrop-blur-xl border-b border-white/10 px-6 py-5"
        >
          <div className="grid grid-cols-2 gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#F4F1EA]/90 hover:text-[#C89B3C] hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
