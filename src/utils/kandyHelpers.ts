import type { GalleryCategory, GalleryPhoto } from '../data/kandyData';

export function convertSriLankanPhoneToIntl(localNumber: string): string {
  const digits = localNumber.replace(/\D/g, '');
  if (digits.startsWith('94') && digits.length >= 11) {
    return digits;
  }
  if (digits.startsWith('0') && digits.length >= 10) {
    return `94${digits.slice(1)}`;
  }
  return `94${digits}`;
}

export function formatWhatsAppUrl(localOrIntlNumber: string, message: string): string {
  const intl = convertSriLankanPhoneToIntl(localOrIntlNumber);
  return `https://wa.me/${intl}?text=${encodeURIComponent(message)}`;
}

export function filterGalleryItems(
  items: GalleryPhoto[],
  category: GalleryCategory
): GalleryPhoto[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function clampVolume(value: number): number {
  if (!Number.isFinite(value)) return 0.5;
  return Math.min(1, Math.max(0, Number(value.toFixed(2))));
}

export function computeNextIndex(current: number, total: number, delta: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export function calculateScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  if (maxScroll === 0) return 0;
  return Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function validateContactForm(input: ContactFormInput): {
  valid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailTrimmed = input.email.trim();
  if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please specify a brief inquiry subject.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please include a message of at least 10 characters.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
