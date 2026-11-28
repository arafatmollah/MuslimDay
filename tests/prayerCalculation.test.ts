import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePrayerTimes } from '../src/features/prayer/services/prayerCalculationService';

test('Prayer Calculation - Dhaka Coordinates (Hanafi vs Shafi)', () => {
  const dhakaLat = 23.8103;
  const dhakaLng = 90.4125;
  const testDate = new Date(2026, 10, 24, 12, 0, 0); // Nov 24, 2026

  const hanafiSchedule = calculatePrayerTimes(dhakaLat, dhakaLng, testDate, 'Karachi', 'Hanafi');
  const shafiSchedule = calculatePrayerTimes(dhakaLat, dhakaLng, testDate, 'Karachi', 'Shafi');

  assert.ok(hanafiSchedule.fajr instanceof Date, 'Fajr must be a valid Date');
  assert.ok(hanafiSchedule.sunrise instanceof Date, 'Sunrise must be a valid Date');
  assert.ok(hanafiSchedule.dhuhr instanceof Date, 'Dhuhr must be a valid Date');
  assert.ok(hanafiSchedule.asr instanceof Date, 'Asr must be a valid Date');
  assert.ok(hanafiSchedule.maghrib instanceof Date, 'Maghrib must be a valid Date');
  assert.ok(hanafiSchedule.isha instanceof Date, 'Isha must be a valid Date');
  assert.ok(hanafiSchedule.tahajjud instanceof Date, 'Tahajjud must be a valid Date');

  // Verify chronological order: Fajr < Sunrise < Dhuhr < Asr < Maghrib < Isha
  assert.ok(
    hanafiSchedule.fajr.getTime() < hanafiSchedule.sunrise.getTime(),
    'Fajr must precede Sunrise'
  );
  assert.ok(
    hanafiSchedule.sunrise.getTime() < hanafiSchedule.dhuhr.getTime(),
    'Sunrise must precede Dhuhr'
  );
  assert.ok(
    hanafiSchedule.dhuhr.getTime() < hanafiSchedule.asr.getTime(),
    'Dhuhr must precede Asr'
  );
  assert.ok(
    hanafiSchedule.asr.getTime() < hanafiSchedule.maghrib.getTime(),
    'Asr must precede Maghrib'
  );
  assert.ok(
    hanafiSchedule.maghrib.getTime() < hanafiSchedule.isha.getTime(),
    'Maghrib must precede Isha'
  );

  // Jurisprudence verification: Hanafi Asr (shadow factor 2x) MUST be strictly later than Shafi Asr (shadow factor 1x)
  assert.ok(
    hanafiSchedule.asr.getTime() > shafiSchedule.asr.getTime(),
    `Hanafi Asr (${hanafiSchedule.asr.toISOString()}) must be later than Shafi Asr (${shafiSchedule.asr.toISOString()})`
  );

  // Verify all 6 prayer items exist in schedule
  assert.equal(hanafiSchedule.items.length, 6);
  const prayerIds = hanafiSchedule.items.map((i) => i.id);
  assert.deepEqual(prayerIds, ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha']);
});

test('Prayer Calculation - Next Prayer & Countdown', () => {
  const makkahLat = 21.3891;
  const makkahLng = 39.8579;
  const schedule = calculatePrayerTimes(makkahLat, makkahLng, new Date(), 'UmmAlQura', 'Shafi');

  assert.ok(schedule.nextPrayer, 'nextPrayer must be determined');
  assert.ok(schedule.nextPrayerTime instanceof Date, 'nextPrayerTime must be a valid Date');
  assert.ok(typeof schedule.secondsToNextPrayer === 'number', 'secondsToNextPrayer must be a number');
  assert.ok(schedule.secondsToNextPrayer >= 0, 'countdown seconds must be non-negative');
});
