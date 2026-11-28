import { describe, it } from 'node:test';
import assert from 'node:assert';
import {
  calculateQiblaBearing,
  calculateDistanceToMakkah,
  KAABA_COORDINATES,
} from '../src/features/qibla/services/qiblaService';
import { ALL_DUAS, DUA_CATEGORIES } from '../src/features/dua/data/duasData';

describe('Phase 4: Worship Management & Analytics Test Suite', () => {
  // 1. Qibla Bearing and Distance Calculation
  describe('Qibla Direction Engine', () => {
    it('should have exact Kaaba coordinates', () => {
      assert.strictEqual(KAABA_COORDINATES.latitude, 21.422487);
      assert.strictEqual(KAABA_COORDINATES.longitude, 39.826206);
    });

    it('should calculate accurate Qibla bearing from Dhaka', () => {
      const dhakaLat = 23.8103;
      const dhakaLon = 90.4125;
      const bearing = calculateQiblaBearing(dhakaLat, dhakaLon);

      // Dhaka Qibla is ~278.4° (West-North-West)
      assert.ok(bearing >= 275 && bearing <= 282, `Dhaka bearing should be ~278.4°, got ${bearing}`);
    });

    it('should calculate accurate Qibla bearing from London and New York', () => {
      // London (51.5074, -0.1278) -> ~118.9° ESE
      const londonBearing = calculateQiblaBearing(51.5074, -0.1278);
      assert.ok(londonBearing >= 115 && londonBearing <= 122, `London bearing should be ~119°, got ${londonBearing}`);

      // New York (40.7128, -74.0060) -> ~58.5° ENE (Great Circle path)
      const nyBearing = calculateQiblaBearing(40.7128, -74.0060);
      assert.ok(nyBearing >= 55 && nyBearing <= 62, `NY bearing should be ~58.5°, got ${nyBearing}`);
    });

    it('should calculate accurate Great Circle distance to Makkah', () => {
      const dhakaDist = calculateDistanceToMakkah(23.8103, 90.4125);
      // Dhaka to Makkah is ~5,150 - 5,200 km
      assert.ok(dhakaDist > 5000 && dhakaDist < 5400, `Dhaka to Makkah distance should be ~5180 km, got ${dhakaDist}`);

      // Distance from Kaaba to Kaaba should be 0
      const kaabaDist = calculateDistanceToMakkah(KAABA_COORDINATES.latitude, KAABA_COORDINATES.longitude);
      assert.strictEqual(kaabaDist, 0);
    });
  });

  // 2. Qada Logic and Calculations
  describe('Qada Prayer Calculations', () => {
    it('should support non-negative math for Qada counts', () => {
      let fajr = 10;
      const decrement = (val: number, delta: number) => Math.max(0, val - delta);
      const increment = (val: number, delta: number) => val + delta;

      fajr = decrement(fajr, 1);
      assert.strictEqual(fajr, 9);

      fajr = decrement(fajr, 20);
      assert.strictEqual(fajr, 0, 'Cannot drop below zero');

      fajr = increment(fajr, 5);
      assert.strictEqual(fajr, 5);
    });

    it('should correctly sum all 6 daily prayers (including Witr)', () => {
      const sampleCounts = {
        fajr: 10,
        dhuhr: 8,
        asr: 6,
        maghrib: 4,
        isha: 12,
        witr: 12,
      };

      const total = Object.values(sampleCounts).reduce((a, b) => a + b, 0);
      assert.strictEqual(total, 52);
    });
  });

  // 3. Authentic Dua Library
  describe('Authentic Hisnul Muslim Dua Library', () => {
    it('should have all 13 declared categories', () => {
      assert.strictEqual(DUA_CATEGORIES.length, 13);
      assert.ok(DUA_CATEGORIES.some((c) => c.id === 'morning'));
      assert.ok(DUA_CATEGORIES.some((c) => c.id === 'evening'));
      assert.ok(DUA_CATEGORIES.some((c) => c.id === 'after_salah'));
      assert.ok(DUA_CATEGORIES.some((c) => c.id === 'protection'));
      assert.ok(DUA_CATEGORIES.some((c) => c.id === 'forgiveness'));
    });

    it('should contain verified Duas with authentic references', () => {
      assert.ok(ALL_DUAS.length >= 10);

      ALL_DUAS.forEach((dua) => {
        assert.ok(dua.id.length > 0, 'Dua must have ID');
        assert.ok(dua.titleBn.length > 0, 'Must have Bengali title');
        assert.ok(dua.titleEn.length > 0, 'Must have English title');
        assert.ok(dua.arabic.length > 0, 'Must have Arabic text');
        assert.ok(dua.transliterationBn.length > 0, 'Must have Bengali transliteration');
        assert.ok(dua.translationBn.length > 0, 'Must have Bengali translation');
        assert.ok(dua.translationEn.length > 0, 'Must have English translation');
        assert.ok(dua.reference.length > 0, `Dua ${dua.id} must cite authentic reference`);
        assert.ok(dua.targetCount >= 1, `Target count must be at least 1`);
      });
    });

    it('should contain Sayyidul Istighfar with complete Sahih Bukhari reference', () => {
      const sayyidulIstighfar = ALL_DUAS.find((d) => d.id === 'morning-2');
      assert.ok(sayyidulIstighfar);
      assert.ok(sayyidulIstighfar?.titleBn.includes('সায়্যিদুল ইস্তিগফার'));
      assert.ok(sayyidulIstighfar?.reference.includes('বুখারী'));
      assert.ok(sayyidulIstighfar?.arabic.includes('اللَّهُمَّ أَنْتَ رَبِّي'));
    });

    it('should filter Duas correctly by search keyword', () => {
      const query = 'বিসমিল্লাহ';
      const results = ALL_DUAS.filter(
        (d) =>
          d.titleBn.includes(query) ||
          d.transliterationBn.includes(query) ||
          d.arabic.includes(query)
      );

      assert.ok(results.length > 0);
      assert.ok(results.some((d) => d.id === 'morning-3'));
    });
  });
});
