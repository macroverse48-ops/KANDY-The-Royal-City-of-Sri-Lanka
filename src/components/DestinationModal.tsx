import React, { useEffect } from 'react';
import { Calendar, Compass, MapPin, Sparkles, X } from 'lucide-react';
import type { DestinationItem } from '../data/kandyData';
import { ResilientImage } from './ResilientImage';

interface DestinationModalProps {
  destination: DestinationItem | null;
  onClose: () => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  onClose,
}) => {
  useEffect(() => {
    if (!destination) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [destination, onClose]);

  if (!destination) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Destination dossier: ${destination.name}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-2xl overflow-hidden border border-[#C89B3C]/30 bg-[#121614] shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="relative h-64 sm:h-80 bg-black">
          <ResilientImage
            src={destination.image}
            fallbackSrc={destination.fallbackImage}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121614] via-[#121614]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination dossier"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-[#F4F1EA] border border-white/20 hover:bg-[#C89B3C] hover:text-[#0B0D0C] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <p className="text-xs font-medium text-[#C89B3C]">{destination.subtitle}</p>
            <h3 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA]">
              {destination.name}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid sm:grid-cols-3 gap-4 pb-6 border-b border-white/10 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#F4F1EA]/55 uppercase tracking-wider">Location</p>
                <p className="mt-0.5 text-sm text-[#F4F1EA]">{destination.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#F4F1EA]/55 uppercase tracking-wider">Best Time</p>
                <p className="mt-0.5 text-sm text-[#F4F1EA]">{destination.bestTime}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Compass className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <p className="text-[#F4F1EA]/55 uppercase tracking-wider">Coordinates & Era</p>
                <p className="mt-0.5 text-sm font-mono-num text-[#F4F1EA]">
                  {destination.coordinates} · {destination.era}
                </p>
              </div>
            </div>
          </div>

          <p className="text-base text-[#F4F1EA]/85 leading-relaxed">{destination.description}</p>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#C89B3C] font-semibold mb-3">
              Signature Experiences
            </h4>
            <ul className="space-y-2.5">
              {destination.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#F4F1EA]/80">
                  <Sparkles className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C89B3C] text-[#0B0D0C] text-xs font-semibold uppercase tracking-wider hover:bg-[#DFB559] transition-colors"
            >
              Inquire About Custom Guide
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-medium text-[#F4F1EA] hover:border-[#C89B3C] transition-colors cursor-pointer"
            >
              Close Dossier
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
