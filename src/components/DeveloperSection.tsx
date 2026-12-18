import React from 'react';
import { Code2, Globe, MessageCircle, Sparkles } from 'lucide-react';
import { CREATOR_PROFILE, WHATSAPP_CONFIG } from '../data/kandyData';
import { formatWhatsAppUrl } from '../utils/kandyHelpers';

export const DeveloperSection: React.FC = () => {
  const whatsappHref = formatWhatsAppUrl(
    WHATSAPP_CONFIG.localNumber,
    WHATSAPP_CONFIG.prefilledMessage
  );

  return (
    <section
      id="about-developer"
      className="relative py-20 lg:py-28 bg-[#101412] border-t border-white/10 overflow-hidden"
    >
      {/* Animated warm radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#C89B3C]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="font-mono-num text-xs tracking-[0.26em] uppercase text-[#C89B3C]">
            {CREATOR_PROFILE.heading}
          </p>
          <h2
            className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F1EA]"
            style={{ textWrap: 'balance' }}
          >
            &ldquo;{CREATOR_PROFILE.tagline}&rdquo;
          </h2>
        </div>

        {/* Professional Developer Profile Card */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-[#C89B3C]/30 bg-[#151A17] p-7 sm:p-10 shadow-xl">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-32 h-32 rounded-full border-2 border-[#C89B3C] bg-gradient-to-br from-[#232A26] via-[#171C19] to-[#0B0D0C] flex items-center justify-center shadow-lg">
                <span className="font-display text-4xl font-semibold tracking-wider text-[#C89B3C]">
                  RT
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F4F1EA]">
                {CREATOR_PROFILE.name}
              </h3>
              <p className="mt-1 text-xs text-[#C89B3C] font-medium">
                {CREATOR_PROFILE.role}
              </p>
              <p className="mt-1 text-xs font-mono-num text-[#F4F1EA]/60">
                {CREATOR_PROFILE.location} · +{WHATSAPP_CONFIG.internationalNumber}
              </p>
            </div>

            <div className="md:col-span-8 space-y-5">
              <p className="font-display text-xl sm:text-2xl leading-relaxed text-[#F4F1EA]">
                &ldquo;{CREATOR_PROFILE.statement}&rdquo;
              </p>

              <div className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
                {CREATOR_PROFILE.highlights.map((item, idx) => (
                  <div
                    key={item}
                    className="p-3 rounded-xl bg-[#0B0D0C]/60 border border-white/10 text-xs text-[#F4F1EA]/85 flex items-start gap-2"
                  >
                    {idx === 0 ? (
                      <Globe className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                    ) : idx === 1 ? (
                      <Sparkles className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                    ) : (
                      <Code2 className="w-4 h-4 text-[#C89B3C] shrink-0 mt-0.5" />
                    )}
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C89B3C] text-[#0B0D0C] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#E0B75D] transition-colors whitespace-nowrap"
                >
                  Contact Developer
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#16A34A] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#15803D] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
