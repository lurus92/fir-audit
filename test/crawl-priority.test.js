import test from 'node:test';
import assert from 'node:assert/strict';
import { isServicePage, rankLinks } from '../src/crawl.js';

// Regression: on bergfreunde.de "hilfe" inside product slugs used up the page
// budget, so the plain-HTML help pages were never opened.
test('real help pages outrank products and job ads whose slug contains "hilfe" or "service"', () => {
  const base = 'https://shop.example';
  const help = ['/faq/', '/rueckgabe/', '/lieferung-und-zahlung/', '/kontakt/'];
  const noise = ['/tatonka-first-aid-school-erste-hilfe-set/', '/zoggs-pull-buoy-schwimmhilfe/', '/jobs/mitarbeiter_im_kundenservice_m_w_d'];
  const links = [...noise, ...help].map((p) => ({ href: base + p, text: '' }));
  const order = rankLinks(links, ['hilfe', 'kundenservice', 'versand'], new Set(), 'shop.example').map((l) => new URL(l.href).pathname);
  assert.deepEqual(new Set(order.slice(0, 4)), new Set(help));
});

// Regression: mammut.com sells a "Contact Sling"; product pages are never help pages.
test('product pages are not help pages, whatever their name', () => {
  assert.equal(isServicePage({ url: 'https://shop.example/en/products/2040/contact-sling-8-0', title: 'Contact Sling', text: 'x'.repeat(500) }), false);
  assert.equal(isServicePage({ url: 'https://shop.example/en/support/contact', title: 'Contact', text: 'x'.repeat(500) }), true);
});
