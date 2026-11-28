# NoorDaily (নূর ডেইলি / نُور) - Islamic Lifestyle Super App
## Architecture, Master Development Plan & Progress Tracker

---

## 1. Product Identity & Design Vision

**Brand Name:** **NoorDaily** (*Noor* meaning Divine Light / Spiritual Illumination)  
**Tagline:** Your daily companion for mindful Islamic living, Quran, and Salah.  
**Inspiration:** Inspired by modern lifestyle companions (such as Muslims Day, Quranly, Apple Health, Muslim Pro) with an **original, minimalist, peaceful aesthetic** rooted in emerald tones, warm sand, and muted gold.

---

## 2. Directory & Modular Structure

```
Muslim Day/
├── tests/                               # Automated unit test suite
│   ├── prayerCalculation.test.ts        # Adhan calculation & Madhab comparison tests
│   ├── dateUtils.test.ts                # Bengali & Hijri date utility tests
│   └── quranEngine.test.ts              # 114 Surahs metadata, word-by-word, audio URL tests
├── src/
│   ├── app/                             # Expo Router Navigation Routes
│   │   ├── _layout.tsx                  # Root layout, SQLite migrations, ThemeProvider
│   │   ├── (tabs)/                      # 5-Tab Navigation Shell
│   │   │   ├── _layout.tsx              # Tab bar configuration & Lucide icons
│   │   │   ├── index.tsx                # Tab 1: Home Dashboard (Modular Feed)
│   │   │   ├── quran.tsx                # Tab 2: The Holy Quran Hub (114 Surahs, 30 Juz, Bookmarks)
│   │   │   ├── worship.tsx              # Tab 3: Worship Hub (Salah, Tasbeeh, Duas)
│   │   │   ├── discover.tsx             # Tab 4: Discover (Calendar, Asmaul Husna, Mosques)
│   │   │   └── profile.tsx              # Tab 5: Profile & App Settings
│   │   ├── quran/                       # Quran Dynamic Routes
│   │   │   └── [id].tsx                 # Dynamic Quran Reader (Verse-by-Verse, Word-by-Word, Mushaf)
│   │   ├── onboarding/                  # First-run onboarding flow
│   │   │   └── index.tsx                # 4-Step setup (Welcome, GPS/City, Madhab, Notifs)
│   │   └── modal/                       # Modal dialog screens
│   │       ├── widget-settings.tsx      # Reorder & toggle dashboard widgets
│   │       ├── prayer-settings.tsx      # Configure calculation authority & Madhab
│   │       └── quran-settings.tsx       # Typography, Font Sizes, Display Toggles & Reciter Selector
│   ├── core/                            # Foundational Core Services
│   │   ├── theme/                       # Centralized Design System
│   │   └── database/                    # Offline-first SQLite database
│   │       ├── db.ts                    # Native SQLite database singleton
│   │       ├── db.web.ts                # Web storage fallback
│   │       ├── schema.ts                # DDL statements
│   │       └── repositories/            # Offline Repository Pattern
│   │           ├── settingsRepository.ts
│   │           ├── widgetRepository.ts
│   │           ├── prayerLogRepository.ts
│   │           ├── worshipChecklistRepository.ts
│   │           ├── tasbeehRepository.ts
│   │           └── quranRepository.ts   # Bookmarks & Last-read persistence
│   ├── features/                        # Feature-based business logic
│   │   ├── prayer/                      # Salah calculation (Adhan engine, Madhab, Timings)
│   │   ├── dashboard/                   # Home widgets, customizable feed
│   │   ├── tracker/                     # Daily worship checklist store
│   │   └── quran/                       # Complete Quran Engine (Module C)
│   │       ├── types/quran.ts           # Types for Surahs, Ayahs, Words, Reciters, Settings
│   │       ├── data/
│   │       │   ├── surahsMetadata.ts    # Complete 114 Surahs offline metadata
│   │       │   ├── juzMetadata.ts       # Complete 30 Juz/Paras metadata
│   │       │   ├── reciters.ts          # Multi-reciter audio catalogue & CDN URLs
│   │       │   └── offlineSurahs.ts     # Offline Uthmani, Bengali, English & Word-by-Word datasets
│   │       ├── services/
│   │       │   └── quranService.ts      # Offline-first Surah loader, cache, search
│   │       ├── stores/
│   │       │   ├── useQuranStore.ts     # Bookmarks, Last Read, Reader Settings state
│   │       │   └── useQuranAudioStore.ts# Multi-reciter audio player state (play/pause/repeat/speed)
│   │       └── components/
│   │           ├── SurahCard.tsx        # Surah card with revelation badge & Arabic title
│   │           ├── JuzCard.tsx          # Juz card with start/end Surahs and Ayahs
│   │           ├── AyahVerseItem.tsx    # Ayah renderer with Word-by-Word expander & action row
│   │           └── QuranAudioBar.tsx    # Floating audio player bar with speed & repeat controls
```

---

## 3. Quran Engine (Module C) Specifications

1. **Complete 114 Surahs Metadata:**
   - Every single Surah (1 to 114) indexed with Arabic name, English name, English translation, Bengali name, Bengali translation, total Ayahs, revelation type (Meccan / Medinan), and starting Juz.
2. **Complete 30 Juz / Paras:**
   - Full mapping of all 30 Paras with Arabic titles, Bengali names, and exact Surah/Ayah boundary ranges.
3. **Verified Islamic Texts & Translations:**
   - Arabic script: Uthmani script with customized Quranic typography and verse-end glyphs (`﴿১﴾`).
   - Bengali translation: Authentic Bengali translation.
   - English translation: Sahih International.
   - Transliteration: English phonetic transliteration.
4. **Word-by-Word Breakdown Mode:**
   - Interactive word-level breakdown displaying Arabic word, phonetic transliteration, Bengali meaning, and English meaning.
5. **Multi-Reciter Audio Engine:**
   - Reciters supported:
     1. **Mishary Rashid Alafasy** (Kuwait)
     2. **Abdul Basit (Murattal)** (Egypt)
     3. **Saad Al-Ghamdi** (Saudi Arabia)
     4. **Abu Bakr Al-Shatri** (Saudi Arabia)
     5. **Maher Al-Muaiqly** (Imam of Masjid al-Haram, Makkah)
   - Features: Play, Pause, Next Ayah, Previous Ayah, Repeat Ayah, Repeat Surah, Playback speed (0.75x, 1.0x, 1.25x, 1.5x), live Ayah highlight during playback.
6. **Bookmarking & Last Read:**
   - Persistent bookmarks stored in SQLite with Surah name, Ayah number, and Bengali preview text.
   - Automatic Last Read position tracking with 1-click "Resume Reading" banner.
7. **Reader Customization:**
   - Adjustable Arabic font size (20px - 42px).
   - Adjustable Translation font size (12px - 24px).
   - Individual visibility toggles for Arabic, Bengali, English, Transliteration, and Word-by-Word view.

---

## 4. Phase-by-Phase Roadmap & Status

| Phase | Description | Status |
|---|---|---|
| **Phase 1** | Foundation: Expo Setup, TypeScript, Navigation, Design System, SQLite Database, Onboarding, Home Dashboard | 🟢 **COMPLETED** |
| **Phase 2** | Core Islamic Services: Prayer Times & Azan Engine, **Quran Engine (Module C)**, Dua & Dhikr, Digital Tasbeeh, Qibla Compass | 🟢 **COMPLETED** |
| **Phase 3** | Advanced Islamic Services: Ramadan Dashboard, Dual Islamic Calendar, Asmaul Husna, Islamic Knowledge, Mosque Finder, Personal Journal | 🟢 **COMPLETED** |
| **Phase 4** | Worship Management: Daily Salah Tracker, Habit Tracker, Statistics, Qada Management, Hisnul Muslim Duas, Digital Tasbeeh, Qibla Compass | 🟢 **COMPLETED** |
| **Phase 5** | Premium & Backend: RevenueCat Abstraction, Feature Tiers, Cloud Backup & Sync (optional), Export/Import | 🟡 **IN PROGRESS** |
| **Phase 6** | Testing, Optimization, Accessibility, Android/iOS Builds & Production Readiness | ⚪ Pending |

---

## 5. Phase 3 Architecture & Service Specifications

1. **Ramadan & Fasting Hub (Module G):**
   - Live Sehri / Iftar dynamic countdown and timing calculator with adhan integration.
   - 30-day complete Ramadan calendar schedule with past/current day indicator.
   - Fasting tracker for today's fast, Qada (missed fasts) tracker, and voluntary Sunnah fasting calendar (Mondays, Thursdays, Ayyam al-Beed 13-15, Ashura, Day of Arafah).
   - Authentic Ramadan supplications: Sehri Niyyah, Iftar Dua (Sunan Abi Dawud), Laylatul Qadr Dua (At-Tirmidhi).
   - Daily Ramadan checklist: 5 Prayers, Quran Tilawat, Taraweeh, Tahajjud, Charity.
2. **Islamic & Hijri Dual Calendar (Module H):**
   - Full monthly calendar displaying Gregorian day numbers alongside Hijri day and month names.
   - Comprehensive Islamic annual events catalogue (Ashura, Mawlid, Shab-e-Meraj, Shab-e-Barat, Ramadan 1st, Laylatul Qadr, Eid al-Fitr, Day of Arafah, Eid al-Adha).
   - Sunnah fasting day visual indicators on the calendar grid.
   - Moon sighting variance disclosure banner.
3. **Asmaul Husna - 99 Names of Allah (Module J):**
   - Complete 99 Divine Names with Arabic script, tashkeel, Bengali & English transliteration, Bengali & English meaning, and detailed spiritual explanation.
   - Memorization tracker with progress percentage, favorites toggle, and search filter.
4. **Islamic Knowledge Library (Module I):**
   - Categorized library covering Aqeedah, Salah, Fasting, Zakat, Manners & Sunnah.
   - Authentic, referenced articles with Quran and Sahih Hadith citations.
   - Dedicated reading screen with bookmarking and estimated read time.
5. **Nearby Mosque Finder (Module K):**
   - Precise Haversine distance engine calculated from the user's real-time or selected coordinates.
   - Facility badges (Wudu area, Women section, Jummah prayer).
   - One-tap Google Maps navigation directions.
6. **Personal Worship Journal (Module L):**
   - Offline-first SQLite persistence for spiritual reflections, gratitude (Shukr), personal Duas, and Islamic study notes.
   - Category filtering, search, and date-stamped entries.

---

## 6. Phase 4 Architecture & Worship Management Specifications

1. **Daily Salah & Qada Tracker (`/salah-tracker`):**
   - Daily tracking across all 5 prayers: Fajr, Dhuhr, Asr, Maghrib, Isha.
   - 4-state prayer status: Jama'ah (জামাত), On-time (ওয়াক্তমতো), Late (দেরিতে), and Missed (কাজা).
   - Dedicated Qada Management system covering Fajr, Dhuhr, Asr, Maghrib, Isha, and Witr with quick increment/decrement and `+1 Day` bulk adjustment.
   - Visual progress indicators and daily completion metrics.
2. **Interactive Digital Tasbeeh (`/tasbeeh`):**
   - Touch-friendly large circular counter with smooth haptic feedback.
   - Quick presets: SubhanAllah (৩৩), Alhamdulillah (৩৩), Allahu Akbar (৩৪), Astaghfirullah (১০০), La ilaha illallah (১০০), Durood (১০০).
   - Custom Dhikr creator modal with target configuration and local SQLite persistence.
   - Per-dhikr and lifetime total statistics.
3. **Hisnul Muslim Dua & Adhkar Library (`/duas`):**
   - 13 authentic categories (Morning, Evening, After Salah, Sleep, Waking, Eating, Travel, Protection, Forgiveness, Anxiety, Family, Ramadan, Daily).
   - Every Dua includes Arabic with tashkeel, Bengali transliteration, Bengali translation, English translation, authentic Hadith/Quran citation, and virtue explanation.
   - Interactive repeat counter chip per Dua session with reset option.
   - SQLite bookmarking system.
4. **Qibla Direction Compass (`/qibla`):**
   - Spherical trigonometry Qibla bearing calculation from any coordinates relative to true North.
   - Great Circle distance calculation to Makkah in kilometers.
   - Animated compass dial, Kaaba pointer needle, and alignment indicator (emerald green state when facing within $\pm 3^\circ$ of Kaaba).
   - Calibration guidance and sensor error handling.
5. **Integrated Worship Hub (`/worship`):**
   - Direct launchcards for Salah Tracker, Digital Tasbeeh, Hisnul Muslim Duas, and Qibla Compass with live summary metrics.
   - Embedded 1-tap Daily Worship Checklist with instant completion percentage tracking.

---

## 7. Verification & Test Suite Summary

- **TypeScript Typecheck:** `tsc --noEmit` passing with **0 errors**.
- **Automated Unit Tests:** 31/31 tests passing in `tests/`:
  - `prayerCalculation.test.ts` (6 tests: Adhan, Hanafi vs Shafi shadow factor, chronological order, countdown)
  - `dateUtils.test.ts` (4 tests: Bengali numerals, Hijri date, Gregorian formatting, 12-hour clock)
  - `quranEngine.test.ts` (5 tests: 114 Surahs metadata completeness, 30 Juz completeness, Al-Fatiha Word-by-Word accuracy, search filter engine, audio URL CDN resolver)
  - `phase3.test.ts` (6 tests: Ramadan Sehri/Iftar & Sunnah detection, 30-day schedule generation, Dual Calendar 7-column grid & Islamic events mapping, Asmaul Husna 1-99 data completeness, authentic Knowledge articles, Haversine distance accuracy & mosque search)
  - `phase4.test.ts` (10 tests: Kaaba coordinates, Dhaka Qibla bearing ~278.4°, London ~119°, New York ~58.5°, Great Circle distance to Makkah ~5180 km, Qada non-negative math & 6-prayer sum, 13 Dua categories completeness, authentic Hadith references, Sayyidul Istighfar validation, search keyword filtering)
- **Web Build Health:** Bundled in Metro with HTTP 200 OK across 3,180+ modules on `http://localhost:8081`.
