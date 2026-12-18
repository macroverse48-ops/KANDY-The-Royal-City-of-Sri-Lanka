import React, { useState } from 'react';
import { ArrowUpRight, Compass, MapPin } from 'lucide-react';
import { DESTINATIONS, type DestinationItem } from '../data/kandyData';
import { ResilientImage } from './ResilientImage';

interface DestinationsSectionProps {
  onSelectDestination: (destination: DestinationItem) => void;
}

interface TiltCardProps {
  destination: DestinationItem;
  index: number;
  onExplore: () => void;
}

const DestinationCard: React.FC<TiltCardProps> = ({ destination, index, onExplore }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 7).toFixed(2)),
      ry: Number((x * 7).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="dest-card group rounded-2xl overflow-hidden border border-white/10 bg-[#141816] flex flex-col justify-between will-change-transform hover:border-[#C89B3C]/50"
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#0B0D0C]">
          <ResilientImage
            src={destination.image}
            fallbackSrc={destination.fallbackImage}
            alt={destination.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141816] via-transparent to-black/30" />
          <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono-num text-[#F4F1EA]/90">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className="inline-flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-[#C89B3C]" />
              {destination.coordinates}
            </span>
          </div>
        </div>

        <div className="p-6">
          <p className="text-xs text-[#C89B3C] font-medium">{destination.subtitle}</p>
          <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F4F1EA] leading-snug">
            {destination.name}
          </h3>
          <p className="mt-2.5 text-sm text-[#F4F1EA]/75 leading-relaxed line-clamp-3">
            {destination.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-[#F4F1EA]/65 truncate">
          <MapPin className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
          <span className="truncate">{destination.location}</span>
        </span>
        <button
          type="button"
          data-cursor="explore"
          onClick={onExplore}
          aria-label={`Explore ${destination.name}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C89B3C] text-[#0B0D0C] text-xs font-semibold tracking-wider uppercase hover:bg-[#E0B75D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          <span>Explore</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
};

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  onSelectDestination,
}) => {
  return (
    <section
      id="destinations"
      className="py-20 lg:py-28 bg-[#0E1210] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-num text-xs tracking-[0.22em] uppercase text-[#C89B3C]">
              03. Sacred & Scenic Landmarks
            </p>
            <h2
              className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F1EA]"
              style={{ textWrap: 'balance' }}
            >
              Ten Iconic Destinations of Kandy
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F4F1EA]/70 leading-relaxed">
            From 14th-century stone and timber sanctuaries to cloud-piercing towers and botanical
            avenues, explore the treasures of Sri Lanka’s highland capital.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((dest, idx) => (
            <DestinationCard
              key={dest.id}
              destination={dest}
              index={idx}
              onExplore={() => onSelectDestination(dest)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
