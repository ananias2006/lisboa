import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  getRotatedItems,
  getServiceById,
  wrapIndex,
  WHATSAPP_BASE_URL,
} from './booking';

test('buildWhatsAppUrl returns base link when message is omitted or blank', () => {
  assert.equal(buildWhatsAppUrl(), WHATSAPP_BASE_URL);
  assert.equal(buildWhatsAppUrl('   '), WHATSAPP_BASE_URL);
});

test('buildWhatsAppUrl encodes Portuguese booking messages correctly', () => {
  const url = buildWhatsAppUrl('Olá! Gostaria de agendar Loiros de Luxo na Alameda, Lisboa.');
  assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
  assert.equal(
    decodeURIComponent(url.split('?text=')[1]),
    'Olá! Gostaria de agendar Loiros de Luxo na Alameda, Lisboa.'
  );
});

test('wrapIndex handles negative, zero, and overflowing indices', () => {
  assert.equal(wrapIndex(0, 5), 0);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(7, 5), 2);
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(-6, 5), 4);
  assert.equal(wrapIndex(3, 0), 0);
});

test('getRotatedItems shifts order without mutating input array', () => {
  const input = ['a', 'b', 'c', 'd'];
  assert.deepEqual(getRotatedItems(input, 1), ['b', 'c', 'd', 'a']);
  assert.deepEqual(getRotatedItems(input, -1), ['d', 'a', 'b', 'c']);
  assert.deepEqual(input, ['a', 'b', 'c', 'd']);
});

test('getServiceById locates matching service or returns undefined', () => {
  const services = [
    { id: 'loiros', title: 'Loiros de Luxo' },
    { id: 'mega-hair', title: 'Mega Hair Premium' },
  ];
  assert.deepEqual(getServiceById(services, 'mega-hair'), {
    id: 'mega-hair',
    title: 'Mega Hair Premium',
  });
  assert.equal(getServiceById(services, 'unknown'), undefined);
});
