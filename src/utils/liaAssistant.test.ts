import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOrderWhatsAppMessage,
  calculateCartTotals,
  generateLiaReply,
} from './liaAssistant';
import { PRICING_PLANS, CATALOG_MODELS } from '../data/biositesData';
import {
  filterAndSortCatalogModels,
  formatSixInstallments,
} from './catalogUtils';

test('LIA answers pricing questions with both plan amounts', () => {
  const reply = generateLiaReply('Quanto custa?');
  assert.equal(reply.sender, 'lia');
  assert.match(reply.text, /397,00/);
  assert.match(reply.text, /297,00/);
  assert.ok(reply.actionUrl?.includes('5567993174612'));
});

test('LIA answers device compatibility questions accurately', () => {
  const reply = generateLiaReply('Funciona no iPhone e Android?');
  assert.match(reply.text, /NFC/);
  assert.match(reply.text, /QR Code/);
});

test('LIA answers human handoff with official WhatsApp number', () => {
  const reply = generateLiaReply('Quero falar com alguém');
  assert.match(reply.text, /\(67\) 99317-4612/);
  assert.ok(reply.actionUrl?.includes('5567993174612'));
});

test('Cart totals compute quantities, subtotal and AI maintenance flag', () => {
  const totals = calculateCartTotals([
    { plan: PRICING_PLANS[0], quantity: 1 },
    { plan: PRICING_PLANS[1], quantity: 2 },
  ]);
  assert.equal(totals.totalItems, 3);
  assert.equal(totals.subtotal, 397 + 297 * 2);
  assert.equal(totals.hasAiMaintenance, true);
});

test('Order WhatsApp message formats plan details and customer info', () => {
  const msg = buildOrderWhatsAppMessage({
    cart: [{ plan: PRICING_PLANS[0], quantity: 1 }],
    customerName: 'Mariana Souza',
    businessSegment: 'Consultoria',
    paymentMethod: 'Pix',
  });
  assert.match(msg, /COM AGENTE DE IA LIA/);
  assert.match(msg, /Mariana Souza/);
  assert.match(msg, /Consultoria/);
  assert.match(msg, /Pix/);
});

test('Catalog filters by category and sorts by price ascending/descending', () => {
  const allByRel = filterAndSortCatalogModels(CATALOG_MODELS, 'tudo', 'relevance');
  assert.equal(allByRel.length, CATALOG_MODELS.length);

  const nfcOnly = filterAndSortCatalogModels(CATALOG_MODELS, 'nfc', 'price-asc');
  assert.equal(nfcOnly.every((m) => m.category === 'nfc'), true);
  assert.ok(nfcOnly[0].price <= nfcOnly[nfcOnly.length - 1].price);

  const descAll = filterAndSortCatalogModels(CATALOG_MODELS, 'tudo', 'price-desc');
  assert.ok(descAll[0].price >= descAll[descAll.length - 1].price);
});

test('Catalog formats 6x installment string cleanly', () => {
  const text = formatSixInstallments(297);
  assert.match(text, /^ou 6x de R\$/);
  assert.match(text, /49,50/);
});

