import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { WHATSAPP_CONFIG } from '../data/kandyData';
import {
  formatWhatsAppUrl,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/kandyHelpers';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = formatWhatsAppUrl(
    WHATSAPP_CONFIG.localNumber,
    WHATSAPP_CONFIG.prefilledMessage
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm({ name, email, subject, message });
    setErrors(result.errors);
    if (!result.valid) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  return (
    <>
      <section
        id="contact"
        className="py-20 lg:py-28 bg-[#0B0D0C] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info & Direct WhatsApp Card */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono-num text-xs tracking-[0.22em] uppercase text-[#C89B3C]">
                  06. Direct Inquiry & Web Services
                </p>
                <h2
                  className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F4F1EA]"
                  style={{ textWrap: 'balance' }}
                >
                  Connect With Us
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#F4F1EA]/75 leading-relaxed">
                  Planning a curated visit to Kandy or commissioning a bespoke digital experience
                  from developer Rusiru Thanuja? Reach out directly via WhatsApp or send an inquiry.
                </p>
              </div>

              <div className="rounded-2xl border border-[#16A34A]/35 bg-[#111915] p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#25D366] text-[#07140D] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#F4F1EA]">Instant WhatsApp Chat</p>
                    <p className="font-mono-num text-xs text-[#86EFAC]">
                      +{WHATSAPP_CONFIG.internationalNumber} ({WHATSAPP_CONFIG.localNumber})
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#F4F1EA]/70 leading-relaxed">
                  Opens WhatsApp directly with a ready-to-send greeting to Rusiru Thanuja.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#25D366] text-[#06180E] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#34E074] transition-all hover:scale-[1.01]"
                >
                  <MessageCircle className="w-4 h-4 transition-transform group-hover:rotate-12" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="space-y-3 pt-2 text-sm text-[#F4F1EA]/75">
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C89B3C]" />
                  <span className="font-mono-num">+{WHATSAPP_CONFIG.internationalNumber}</span>
                </p>
                <p className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#C89B3C]" />
                  <span>Kandy, Central Province, Sri Lanka</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C89B3C]" />
                  <span>Rusiru Thanuja · Digital Experience Studio</span>
                </p>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-[#131715] p-6 sm:p-8">
                {submitted ? (
                  <div
                    role="status"
                    className="py-10 text-center space-y-4"
                  >
                    <CheckCircle2 className="w-12 h-12 text-[#25D366] mx-auto" />
                    <h3 className="font-display text-3xl font-semibold text-[#F4F1EA]">
                      Inquiry Prepared
                    </h3>
                    <p className="text-sm text-[#F4F1EA]/75 max-w-md mx-auto leading-relaxed">
                      Thank you, {name}. Your message has been validated. For immediate response,
                      you can also launch WhatsApp directly with your message below.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={formatWhatsAppUrl(
                          WHATSAPP_CONFIG.localNumber,
                          `Hello Rusiru Thanuja! My name is ${name} (${email}). Subject: ${subject}. ${message}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-[#06180E] text-xs font-bold uppercase tracking-wider hover:bg-[#34E074] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setSubject('');
                          setMessage('');
                          setErrors({});
                        }}
                        className="px-5 py-3 rounded-full border border-white/20 text-xs font-medium text-[#F4F1EA] hover:border-[#C89B3C] cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#F4F1EA]/80 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-4 py-3 rounded-xl bg-[#0B0D0C] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 focus:outline-none focus:border-[#C89B3C]"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#F4F1EA]/80 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#0B0D0C] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 focus:outline-none focus:border-[#C89B3C]"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium text-[#F4F1EA]/80 mb-2"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Kandy travel inquiry or website development project"
                        className="w-full px-4 py-3 rounded-xl bg-[#0B0D0C] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 focus:outline-none focus:border-[#C89B3C]"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#F4F1EA]/80 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your Kandy itinerary or web development goals..."
                        className="w-full px-4 py-3 rounded-xl bg-[#0B0D0C] border border-white/15 text-sm text-[#F4F1EA] placeholder:text-[#F4F1EA]/35 focus:outline-none focus:border-[#C89B3C] resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C89B3C] text-[#0B0D0C] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#DFB559] transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#070908] border-t border-white/10 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#F4F1EA]/60">
          <div className="text-center md:text-left">
            <p className="font-display text-xl font-semibold tracking-[0.14em] text-[#F4F1EA]">
              KANDY
            </p>
            <p className="mt-1">
              The Royal City of Sri Lanka · Designed &amp; Developed by{' '}
              <span className="text-[#C89B3C] font-medium">Rusiru Thanuja</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a href="#home" className="hover:text-[#C89B3C] transition-colors">
              Home
            </a>
            <a href="#explore" className="hover:text-[#C89B3C] transition-colors">
              Explore
            </a>
            <a href="#destinations" className="hover:text-[#C89B3C] transition-colors">
              Destinations
            </a>
            <a href="#culture" className="hover:text-[#C89B3C] transition-colors">
              Culture
            </a>
            <a href="#videos" className="hover:text-[#C89B3C] transition-colors">
              Videos
            </a>
            <a href="#gallery" className="hover:text-[#C89B3C] transition-colors">
              Gallery
            </a>
            <a href="#about-developer" className="hover:text-[#C89B3C] transition-colors">
              About Developer
            </a>
            <a href="#contact" className="hover:text-[#C89B3C] transition-colors">
              Contact
            </a>
          </div>

          <p className="text-center md:text-right font-mono-num text-[11px]">
            Photography: Wikimedia Commons (CC-BY-SA) &amp; Curated Heritage Archives
          </p>
        </div>
      </footer>
    </>
  );
};
