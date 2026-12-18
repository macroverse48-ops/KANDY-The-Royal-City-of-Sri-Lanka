import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateScrollProgress,
  clampVolume,
  computeNextIndex,
  convertSriLankanPhoneToIntl,
  filterGalleryItems,
  formatWhatsAppUrl,
  validateContactForm,
} from './kandyHelpers';
import { GALLERY_ITEMS, WHATSAPP_CONFIG } from '../data/kandyData';

test('converts Sri Lankan mobile 0707380188 to 94707380188', () => {
  assert.equal(convertSriLankanPhoneToIntl('0707380188'), '94707380188');
  assert.equal(convertSriLankanPhoneToIntl('94707380188'), '94707380188');
});

test('formats exact pre-filled WhatsApp contact link', () => {
  const url = formatWhatsAppUrl(
    WHATSAPP_CONFIG.localNumber,
    WHATSAPP_CONFIG.prefilledMessage
  );
  assert.ok(url.startsWith('https://wa.me/94707380188?text='));
  assert.ok(decodeURIComponent(url).includes('Hello Rusiru Thanuja!'));
  assert.ok(decodeURIComponent(url).includes('website development services.'));
});

test('filters gallery items accurately by category', () => {
  const all = filterGalleryItems(GALLERY_ITEMS, 'All');
  assert.equal(all.length, GALLERY_ITEMS.length);

  const sacred = filterGalleryItems(GALLERY_ITEMS, 'Sacred Heritage');
  assert.ok(sacred.length > 0 && sacred.every((g) => g.category === 'Sacred Heritage'));

  const arch = filterGalleryItems(GALLERY_ITEMS, 'Architecture');
  assert.ok(arch.length > 0 && arch.every((g) => g.category === 'Architecture'));
});

test('clamps volume and wraps carousel indices safely', () => {
  assert.equal(clampVolume(-0.4), 0);
  assert.equal(clampVolume(1.5), 1);
  assert.equal(clampVolume(0.65), 0.65);

  assert.equal(computeNextIndex(0, 5, -1), 4);
  assert.equal(computeNextIndex(4, 5, 1), 0);
});

test('calculates bounded scroll progress percentage', () => {
  assert.equal(calculateScrollProgress(0, 3000, 900), 0);
  assert.equal(calculateScrollProgress(1050, 3000, 900), 50);
  assert.equal(calculateScrollProgress(2500, 3000, 900), 100);
  assert.equal(calculateScrollProgress(0, 900, 900), 0);
});

test('validates contact form fields properly', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Kasun Perera',
    email: 'kasun@example.com',
    subject: 'Custom Luxury Web Project',
    message: 'I would love to build a digital showcase for our boutique hotel in Kandy.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
