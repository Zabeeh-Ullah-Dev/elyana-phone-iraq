import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUSINESS,
  buildAccessoryMessage,
  buildProblemMessage,
  buildServiceMessage,
  buildWhatsAppUrl,
} from './whatsapp.js';

test('buildWhatsAppUrl returns base link when message is blank', () => {
  assert.equal(buildWhatsAppUrl('   '), BUSINESS.whatsappBase);
});

test('buildWhatsAppUrl encodes spaces, newlines, and Arabic characters properly', () => {
  const msg = 'Hello Elyana Phone\nIssue: Screen';
  const url = buildWhatsAppUrl(msg);
  assert.equal(
    url,
    `${BUSINESS.whatsappBase}?text=${encodeURIComponent(msg)}`,
  );

  const arMsg = 'مرحباً إليانا فون';
  const arUrl = buildWhatsAppUrl(arMsg);
  assert.ok(arUrl.startsWith('https://wa.me/9647518537192?text='));
  assert.equal(decodeURIComponent(arUrl.split('?text=')[1]), arMsg);
});

test('buildProblemMessage builds English message with optional model note', () => {
  const withoutModel = buildProblemMessage({
    lang: 'en',
    problemLabel: 'Battery',
    brandLabel: 'Samsung',
  });
  assert.ok(withoutModel.includes('Issue: Battery'));
  assert.ok(withoutModel.includes('Device: Samsung'));
  assert.ok(!withoutModel.includes('()'));

  const withModel = buildProblemMessage({
    lang: 'en',
    problemLabel: 'Screen',
    brandLabel: 'iPhone',
    modelNote: '  14 Pro  ',
  });
  assert.ok(withModel.includes('Device: iPhone (14 Pro)'));
});

test('buildProblemMessage builds Arabic message with RTL-friendly copy', () => {
  const msg = buildProblemMessage({
    lang: 'ar',
    problemLabel: 'البطارية',
    brandLabel: 'سامسونج',
    modelNote: 'S24',
  });
  assert.ok(msg.includes('إليانا فون'));
  assert.ok(msg.includes('نوع المشكلة: البطارية'));
  assert.ok(msg.includes('الجهاز: سامسونج (S24)'));
});

test('buildServiceMessage creates concise inquiry in English and Arabic', () => {
  const en = buildServiceMessage('en', 'Screen Replacement');
  assert.equal(
    en,
    'Hello Elyana Phone, I would like to ask the price for: Screen Replacement.',
  );

  const ar = buildServiceMessage('ar', 'تبديل الشاشة');
  assert.equal(ar, 'مرحباً إليانا فون، أود الاستفسار عن سعر خدمة: تبديل الشاشة.');
});

test('buildAccessoryMessage creates availability and price inquiry in English and Arabic', () => {
  const en = buildAccessoryMessage('en', 'Protective Cases');
  assert.equal(
    en,
    'Hello Elyana Phone, I would like to ask availability and price for: Protective Cases.',
  );

  const ar = buildAccessoryMessage('ar', 'أغطية الحماية');
  assert.equal(ar, 'مرحباً إليانا فون، أود الاستفسار عن توفر وسعر: أغطية الحماية.');
});
