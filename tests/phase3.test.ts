import { describe, it } from 'node:test';
import assert from 'node:assert';
import { FastingService } from '../src/features/ramadan/services/fastingService';
import { CalendarService } from '../src/features/calendar/services/calendarService';
import { ALL_99_NAMES } from '../src/features/asmaul-husna/data/names99';
import { KNOWLEDGE_ARTICLES, KNOWLEDGE_CATEGORIES } from '../src/features/knowledge/data/articles';
import { MosqueService, calculateDistance } from '../src/features/mosque/services/mosqueService';
import { SAMPLE_MOSQUES } from '../src/features/mosque/types/mosque';

describe('Phase 3: Advanced Islamic Services Test Suite', () => {
  // 1. Ramadan & Fasting Service
  describe('Ramadan & Fasting Service', () => {
    it('should calculate valid Sehri and Iftar times for Dhaka coordinates', () => {
      const dhakaLat = 23.8103;
      const dhakaLon = 90.4125;
      const info = FastingService.getTodaySehriAndIftar(dhakaLat, dhakaLon);

      assert.ok(info.sehriEnd instanceof Date, 'Sehri end should be a valid Date');
      assert.ok(info.iftar instanceof Date, 'Iftar should be a valid Date');
      assert.ok(info.sehriEnd.getTime() < info.iftar.getTime(), 'Sehri should be earlier than Iftar');
      assert.ok(typeof info.sehriEndFormatted === 'string' && info.sehriEndFormatted.length > 0);
      assert.ok(typeof info.iftarFormatted === 'string' && info.iftarFormatted.length > 0);
      assert.ok(info.targetName === 'sehri' || info.targetName === 'iftar');
      assert.ok(info.secondsLeft >= 0, 'Seconds left should be non-negative');
    });

    it('should correctly identify Monday and Thursday as Sunnah fasting days', () => {
      // Find a Monday
      const monday = new Date('2026-11-23T10:00:00Z'); // Monday (day 1)
      const resMon = FastingService.checkSunnahFasting(monday);
      assert.strictEqual(resMon.isSunnah, true);
      assert.ok(resMon.reasonBn.includes('সোমবার') || resMon.reasonEn.includes('Monday'));

      // Find a Thursday
      const thursday = new Date('2026-11-26T10:00:00Z'); // Thursday (day 4)
      const resThu = FastingService.checkSunnahFasting(thursday);
      assert.strictEqual(resThu.isSunnah, true);
      assert.ok(resThu.reasonBn.includes('বৃহস্পতিবার') || resThu.reasonEn.includes('Thursday'));
    });

    it('should generate a 30-day Ramadan schedule with formatted dates and times', () => {
      const schedule = FastingService.generateRamadanSchedule(23.8103, 90.4125, new Date('2026-03-01'));
      assert.strictEqual(schedule.length, 30, 'Should generate exactly 30 days');
      assert.strictEqual(schedule[0].dayNumber, 1);
      assert.strictEqual(schedule[29].dayNumber, 30);

      // Verify each day has valid fields
      schedule.forEach((day, idx) => {
        assert.strictEqual(day.dayNumber, idx + 1);
        assert.ok(day.date.length === 10, 'ISO date string YYYY-MM-DD');
        assert.ok(day.sehriEndFormatted.includes(':'));
        assert.ok(day.iftarFormatted.includes(':'));
      });
    });
  });

  // 2. Islamic Dual Calendar Service
  describe('Islamic Dual Calendar Service', () => {
    it('should generate complete calendar grid divisible by 7', () => {
      // March 2026 (index 2)
      const days = CalendarService.getMonthDays(2026, 2, 0);
      assert.ok(days.length > 0);
      assert.strictEqual(days.length % 7, 0, 'Calendar grid must be a multiple of 7 for 7-day columns');

      const currentMonthDays = days.filter((d) => d.isCurrentMonth);
      assert.strictEqual(currentMonthDays.length, 31, 'March has 31 days');
    });

    it('should retrieve authentic Islamic events accurately', () => {
      const allEvents = CalendarService.getAllEvents();
      assert.ok(allEvents.length >= 10, 'Should have at least 10 key Islamic annual events');

      // Check Ramadan 1
      const ramadanEvents = CalendarService.getEventsForHijri(9, 1);
      assert.ok(ramadanEvents.length > 0);
      assert.ok(ramadanEvents[0].nameBn.includes('রমজান') || ramadanEvents[0].nameEn.includes('Ramadan'));

      // Check Eid al-Fitr (Shawwal 1)
      const eidFitrEvents = CalendarService.getEventsForHijri(10, 1);
      assert.ok(eidFitrEvents.length > 0);
      assert.ok(eidFitrEvents[0].nameBn.includes('ঈদুল ফিতর') || eidFitrEvents[0].nameEn.includes('Eid'));

      // Check Day of Arafah (Dhul Hijjah 9)
      const arafahEvents = CalendarService.getEventsForHijri(12, 9);
      assert.ok(arafahEvents.length > 0);
      assert.ok(arafahEvents[0].nameBn.includes('আরাফাহ') || arafahEvents[0].nameEn.includes('Arafah'));

      // Check Eid al-Adha (Dhul Hijjah 10)
      const eidAdhaEvents = CalendarService.getEventsForHijri(12, 10);
      assert.ok(eidAdhaEvents.length > 0);
      assert.ok(eidAdhaEvents[0].nameBn.includes('ঈদুল আজহা') || eidAdhaEvents[0].nameEn.includes('Eid'));
    });
  });

  // 3. Asmaul Husna (99 Names of Allah)
  describe('Asmaul Husna (99 Names)', () => {
    it('should contain all 99 names in exact sequence from 1 to 99', () => {
      assert.strictEqual(ALL_99_NAMES.length, 99, 'Must have exactly 99 names');

      for (let i = 0; i < 99; i++) {
        const name = ALL_99_NAMES[i];
        assert.strictEqual(name.id, i + 1, `Name at index ${i} must have id ${i + 1}`);
        assert.ok(name.arabic.length > 0, `Name ${name.id} must have Arabic text`);
        assert.ok(name.transliterationBn.length > 0, `Name ${name.id} must have Bengali transliteration`);
        assert.ok(name.transliterationEn.length > 0, `Name ${name.id} must have English transliteration`);
        assert.ok(name.meaningBn.length > 0, `Name ${name.id} must have Bengali meaning`);
        assert.ok(name.meaningEn.length > 0, `Name ${name.id} must have English meaning`);
        assert.ok(name.explanationBn.length > 0, `Name ${name.id} must have Bengali explanation`);
      }
    });

    it('should verify critical names of Allah', () => {
      const first = ALL_99_NAMES[0];
      assert.strictEqual(first.id, 1);
      assert.strictEqual(first.transliterationEn, 'Ar-Rahmaan');
      assert.strictEqual(first.meaningBn, 'পরম দয়ালু');

      const samad = ALL_99_NAMES.find((n) => n.id === 68);
      assert.ok(samad);
      assert.strictEqual(samad?.transliterationEn, 'As-Samad');

      const noor = ALL_99_NAMES.find((n) => n.id === 93);
      assert.ok(noor);
      assert.strictEqual(noor?.transliterationEn, 'An-Noor');

      const last = ALL_99_NAMES[98];
      assert.strictEqual(last.id, 99);
      assert.strictEqual(last.transliterationEn, 'As-Saboor');
    });
  });

  // 4. Islamic Knowledge Library
  describe('Islamic Knowledge Library', () => {
    it('should provide authentic knowledge categories and articles', () => {
      assert.ok(KNOWLEDGE_CATEGORIES.length >= 6);
      assert.ok(KNOWLEDGE_ARTICLES.length >= 4);

      KNOWLEDGE_ARTICLES.forEach((art) => {
        assert.ok(art.id.length > 0);
        assert.ok(art.titleBn.length > 0);
        assert.ok(art.titleEn.length > 0);
        assert.ok(art.readTimeMinutes > 0);
        assert.ok(art.contentBn.length > 50, `Article ${art.id} must have authentic body content`);
        assert.ok(art.references.length > 0, `Article ${art.id} must cite authentic references`);
      });
    });
  });

  // 5. Mosque Finder & Haversine Distance Formula
  describe('Mosque Finder & Distance Engine', () => {
    it('should calculate distance accurately using Haversine formula', () => {
      // Distance between same point should be 0
      const distZero = calculateDistance(23.8103, 90.4125, 23.8103, 90.4125);
      assert.strictEqual(distZero, 0);

      // Dhaka (23.8103, 90.4125) to Chittagong (22.3569, 91.7832) is ~210-220 km
      const dhakaToCtg = calculateDistance(23.8103, 90.4125, 22.3569, 91.7832);
      assert.ok(dhakaToCtg > 200 && dhakaToCtg < 250, `Distance should be ~215 km, got ${dhakaToCtg}`);
    });

    it('should sort nearby mosques by distance and support search queries', () => {
      const userLat = 23.7297; // Baitul Mukarram coordinates
      const userLon = 90.4128;

      const nearby = MosqueService.getNearbyMosques(userLat, userLon, '', SAMPLE_MOSQUES);
      assert.strictEqual(nearby.length, SAMPLE_MOSQUES.length);
      assert.strictEqual(nearby[0].id, 'baitul-mukarram', 'Closest should be Baitul Mukarram with distance 0');
      assert.strictEqual(nearby[0].distanceKm, 0);

      // Search query test
      const searchRes = MosqueService.getNearbyMosques(userLat, userLon, 'চকবাজার', SAMPLE_MOSQUES);
      assert.ok(searchRes.length > 0);
      assert.strictEqual(searchRes[0].id, 'chawkbazar-shahi');
    });
  });
});
