import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_CONFIG } from '../data/kandyData';
import { formatWhatsAppUrl } from '../utils/kandyHelpers';

export const FloatingWhatsApp: React.FC = () => {
  const whatsappUrl = formatWhatsAppUrl(
    WHATSAPP_CONFIG.localNumber,
    WHATSAPP_CONFIG.prefilledMessage
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Rusiru Thanuja on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#25D366] text-[#06180E] font-semibold text-xs shadow-xl border border-white/25 hover:bg-[#34E074] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-white"
    >
      <MessageCircle className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
    </a>
  );
};
