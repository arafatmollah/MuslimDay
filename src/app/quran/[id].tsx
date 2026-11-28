import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  ArrowLeft,
  SlidersHorizontal,
  Play,
  Pause,
  BookOpen,
  Volume2,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { AyahVerseItem } from '@/features/quran/components/AyahVerseItem';
import { QuranAudioBar } from '@/features/quran/components/QuranAudioBar';
import { QuranService } from '@/features/quran/services/quranService';
import { QuranSurahDetail } from '@/features/quran/types/quran';
import { useQuranStore } from '@/features/quran/stores/useQuranStore';
import { useQuranAudioStore } from '@/features/quran/stores/useQuranAudioStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

export default function QuranReaderScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const surahNumber = parseInt(id || '1', 10);

  const { theme } = useTheme();
  const { readerSettings, saveLastRead } = useQuranStore();
  const {
    playAyah,
    pause,
    isPlaying,
    surahNumber: activeAudioSurah,
    ayahNumber: activeAudioAyah,
  } = useQuranAudioStore();

  const [surah, setSurah] = useState<QuranSurahDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      try {
        const data = await QuranService.getSurahDetail(surahNumber);
        if (isMounted) {
          setSurah(data);
          saveLastRead(data.number, 1, data.nameEnglish);
        }
      } catch (err) {
        console.warn('Failed to load surah detail:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [surahNumber]);

  const handlePlayFullSurah = () => {
    if (!surah) return;
    if (activeAudioSurah === surah.number && isPlaying) {
      pause();
    } else {
      playAyah(surah.number, 1, surah.numberOfAyahs, readerSettings.selectedReciter);
    }
  };

  const isCurrentSurahPlaying = activeAudioSurah === surahNumber && isPlaying;

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Navigation Bar */}
      <View
        style={[
          styles.topBar,
          {
            backgroundColor: theme.colors.card,
            borderBottomColor: theme.colors.cardBorder,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.iconBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>

        <View style={styles.titleCenter}>
          <Typography variant="body" weight="bold">
            {surah ? `${surah.nameBengali} (${surah.nameEnglish})` : 'সূরা পাঠ'}
          </Typography>
          {surah && (
            <Typography variant="caption" color={theme.colors.textSecondary}>
              {surah.bengaliTranslation} • {toBengaliNumerals(surah.numberOfAyahs)} আয়াত
            </Typography>
          )}
        </View>

        <TouchableOpacity
          onPress={() => router.push('/modal/quran-settings')}
          style={styles.iconBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <SlidersHorizontal color={theme.colors.textSecondary} size={20} />
        </TouchableOpacity>
      </View>

      {loading || !surah ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Typography variant="bodySm" color={theme.colors.textSecondary} style={{ marginTop: 12 }}>
            সূরা লোড হচ্ছে...
          </Typography>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentList}
        >
          {/* Surah Hero Header Card */}
          <Card variant="accent" style={styles.heroCard}>
            <View style={styles.heroTop}>
              <Badge
                label={surah.revelationType === 'Meccan' ? 'মাক্কী সূরা' : 'মাদানী সূরা'}
                variant="accent"
              />
              <Typography variant="caption" color="rgba(255,255,255,0.85)">
                পারা {toBengaliNumerals(surah.startJuz)} • {toBengaliNumerals(surah.numberOfAyahs)} আয়াত
              </Typography>
            </View>

            <Typography variant="arabic" color="#FFFFFF" style={styles.heroArabicTitle}>
              سُورَةُ {surah.nameArabic}
            </Typography>

            <Typography variant="h3" color="#FFFFFF" weight="bold" align="center" style={styles.heroTitle}>
              {surah.nameBengali}
            </Typography>

            <Typography variant="bodySm" color="rgba(255,255,255,0.9)" align="center" style={styles.heroSub}>
              {surah.bengaliTranslation} • {surah.englishTranslation}
            </Typography>

            {/* Play Surah Button */}
            <TouchableOpacity
              onPress={handlePlayFullSurah}
              style={styles.playSurahBtn}
            >
              {isCurrentSurahPlaying ? (
                <Pause color={theme.colors.primary} size={18} />
              ) : (
                <Play color={theme.colors.primary} size={18} style={{ marginLeft: 2 }} />
              )}
              <Typography variant="bodySm" weight="bold" color={theme.colors.primary}>
                {isCurrentSurahPlaying ? 'তিলাওয়াত থামান' : 'সম্পূর্ণ সূরা শুনুন'}
              </Typography>
            </TouchableOpacity>
          </Card>

          {/* Bismillah Header (except for Surah 1 & Surah 9) */}
          {surah.bismillahPre && (
            <View style={styles.bismillahBox}>
              <Typography variant="arabicVerse" color={theme.colors.primary} align="center" style={styles.bismillahText}>
                بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </Typography>
              <Typography variant="caption" color={theme.colors.textMuted} align="center">
                পরম করুণাময় অসীম দয়ালু আল্লাহর নামে
              </Typography>
            </View>
          )}

          {/* Verses List */}
          {surah.ayahs.map((ayah) => {
            const isActiveAudio =
              activeAudioSurah === surah.number && activeAudioAyah === ayah.numberInSurah;

            return (
              <AyahVerseItem
                key={ayah.numberInSurah}
                ayah={ayah}
                surahNumber={surah.number}
                surahName={surah.nameBengali}
                totalAyahs={surah.numberOfAyahs}
                settings={readerSettings}
                isActiveAudio={isActiveAudio}
              />
            );
          })}
        </ScrollView>
      )}

      {/* Floating Audio Player Bar */}
      <QuranAudioBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  iconBtn: {
    padding: 6,
  },
  titleCenter: {
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentList: {
    padding: 16,
    paddingBottom: 100,
  },
  heroCard: {
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  heroArabicTitle: {
    fontSize: 32,
    lineHeight: 44,
    marginVertical: 4,
  },
  heroTitle: {
    marginBottom: 2,
  },
  heroSub: {
    marginBottom: 14,
  },
  playSurahBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 8,
  },
  bismillahBox: {
    alignItems: 'center',
    paddingVertical: 14,
    marginBottom: 16,
  },
  bismillahText: {
    fontSize: 24,
    lineHeight: 34,
    marginBottom: 4,
  },
});
