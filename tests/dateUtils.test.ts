import test from 'node:test';
import assert from 'node:assert/strict';
import {
  toBengaliNumerals,
  getHijriDate,
  formatGregorianDate,
  formatTime12Hour,
} from '../src/shared/utils/dateUtils';

test('Date Utils - toBengaliNumerals', () => {
  assert.equal(toBengaliNumerals(0), '০');
  assert.equal(toBengaliNumerals(12345), '১২৩৪৫');
  assert.equal(toBengaliNumerals('2026-11-24'), '২০২৬-১১-২৪');
  assert.equal(toBengaliNumerals('33/33'), '৩৩/৩৩');
});

test('Date Utils - formatTime12Hour', () => {
  const d1 = new Date(2026, 10, 24, 5, 5, 0); // 5:05 AM
  assert.equal(formatTime12Hour(d1), '5:05 AM');

  const d2 = new Date(2026, 10, 24, 17, 30, 0); // 5:30 PM
  assert.equal(formatTime12Hour(d2), '5:30 PM');

  const d3 = new Date(2026, 10, 24, 0, 0, 0); // 12:00 AM
  assert.equal(formatTime12Hour(d3), '12:00 AM');

  const d4 = new Date(2026, 10, 24, 12, 15, 0); // 12:15 PM
  assert.equal(formatTime12Hour(d4), '12:15 PM');
});

test('Date Utils - getHijriDate', () => {
  const testDate = new Date(2026, 10, 24);
  const hijri = getHijriDate(testDate);

  assert.ok(hijri.day >= 1 && hijri.day <= 30, 'Hijri day must be between 1 and 30');
  assert.ok(hijri.month >= 1 && hijri.month <= 12, 'Hijri month must be between 1 and 12');
  assert.ok(hijri.year >= 1446, 'Hijri year must be >= 1446');
  assert.ok(hijri.monthNameEn.length > 0, 'Hijri month name EN must be populated');
  assert.ok(hijri.monthNameBn.length > 0, 'Hijri month name BN must be populated');
  assert.ok(hijri.formattedBn.includes('হিজরি'), 'Formatted BN string must contain হিজরি');
});

test('Date Utils - formatGregorianDate', () => {
  const testDate = new Date(2026, 10, 24);
  const formatted = formatGregorianDate(testDate);

  assert.ok(formatted.en.includes('2026'), 'Gregorian EN must contain 2026');
  assert.ok(formatted.bn.includes('২০২৬'), 'Gregorian BN must contain ২০২৬');
});
