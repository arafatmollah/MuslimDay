import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { Play, Pause, Bookmark, BookmarkCheck, Share2, Copy, BookOpen } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { QuranAyah, QuranReaderSettings } from '../types/quran';
import { useQuranAudioStore } from '../stores/useQuranAudioStore';
import { useQuranStore } from '../stores/useQuranStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

interface AyahVerseItemProps {
  ayah: QuranAyah;
  surahNumber: number;
  surahName: string;
  totalAyahs: number;
  settings: QuranReaderSettings;
  isActiveAudio: boolean;
}

export const AyahVerseItem: React.FC<AyahVerseItemProps> = ({
  ayah,
  surahNumber,
  surahName,
  totalAyahs,
  settings,
  isActiveAudio,
}) => {
  const { theme } = useTheme();
  const { playAyah, pause, isPlaying } = useQuranAudioStore();
  const { isAyahBookmarked, toggleBookmark } = useQuranStore();
  const [showWordByWord, setShowWordByWord] = useState(settings.wordByWordMode);

  const bookmarked = isAyahBookmarked(surahNumber, ayah.numberInSurah);

  const handleAudioPress = () => {
    if (isActiveAudio && isPlaying) {
      pause();
    } else {
      playAyah(surahNumber, ayah.numberInSurah, totalAyahs, settings.selectedReciter);
    }
  };

  const handleBookmarkPress = async () => {
    await toggleBookmark(surahNumber, ayah.numberInSurah, surahName, ayah.textBengali);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${ayah.textArabic}\n\n"${ayah.textBengali}"\n\n— [${surahName} আয়াত ${ayah.numberInSurah}]\nShared via NoorDaily`,
      });
    } catch (e) {
      // share cancelled
    }
  };

  return (
    <Card
      variant="outlined"
      style={[
        styles.card,
        isActiveAudio && {
          borderColor: theme.colors.primary,
          borderWidth: 1.5,
          backgroundColor: theme.isDark ? '#162820' : '#F2FAF5',
        },
      ]}
    >
      {/* Top Header of the Ayah */}
      <View style={styles.ayahHeader}>
        <View
          style={[
            styles.ayahBadge,
            {
              backgroundColor: isActiveAudio
                ? theme.colors.primary
                : theme.isDark
                ? '#1C2923'
                : '#E8F5EE',
            },
          ]}
        >
          <Typography
            variant="caption"
            weight="bold"
            color={isActiveAudio ? '#FFFFFF' : theme.colors.primary}
          >
            {ayah.numberInSurah}
          </Typography>
        </View>

        {/* Action Controls */}
        <View style={styles.actionsRow}>
          {ayah.words && ayah.words.length > 0 && (
            <TouchableOpacity
              onPress={() => setShowWordByWord(!showWordByWord)}
              style={styles.actionBtn}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <BookOpen
                color={showWordByWord ? theme.colors.primary : theme.colors.textMuted}
                size={18}
              />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleAudioPress}
            style={styles.actionBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            {isActiveAudio && isPlaying ? (
              <Pause color={theme.colors.primary} size={18} />
            ) : (
              <Play color={theme.colors.textMuted} size={18} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleBookmarkPress}
            style={styles.actionBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            {bookmarked ? (
              <BookmarkCheck color={theme.colors.accent} size={18} />
            ) : (
              <Bookmark color={theme.colors.textMuted} size={18} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleShare}
            style={styles.actionBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Share2 color={theme.colors.textMuted} size={18} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Arabic Script */}
      {settings.showArabic && (
        <Typography
          variant="arabicVerse"
          style={[
            styles.arabicVerseText,
            { fontSize: settings.arabicFontSize, lineHeight: settings.arabicFontSize * 1.6 },
          ]}
        >
          {ayah.textArabic} ﴿{toBengaliNumerals(ayah.numberInSurah)}﴾
        </Typography>
      )}

      {/* Word-by-Word View */}
      {showWordByWord && ayah.words && ayah.words.length > 0 && (
        <View style={styles.wordByWordContainer}>
          {ayah.words.map((w) => (
            <View
              key={w.id}
              style={[
                styles.wordTile,
                {
                  backgroundColor: theme.isDark ? '#1C2923' : '#F6FAF7',
                  borderColor: theme.isDark ? '#263B32' : '#DDEAE2',
                },
              ]}
            >
              <Typography variant="arabic" style={styles.wordArabic}>
                {w.arabic}
              </Typography>
              <Typography variant="caption" weight="medium" color={theme.colors.primary}>
                {w.transliteration}
              </Typography>
              <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 2 }}>
                {w.bengali}
              </Typography>
              <Typography variant="caption" color={theme.colors.textMuted} style={styles.wordEn}>
                {w.english}
              </Typography>
            </View>
          ))}
        </View>
      )}

      {/* Transliteration */}
      {settings.showTransliteration && (
        <Typography
          variant="bodySm"
          color={theme.colors.textSecondary}
          style={styles.transliterationText}
        >
          {ayah.transliteration}
        </Typography>
      )}

      {/* Bengali Translation */}
      {settings.showBengali && (
        <Typography
          variant="body"
          weight="medium"
          style={[
            styles.bengaliText,
            { fontSize: settings.translationFontSize, lineHeight: settings.translationFontSize * 1.5 },
          ]}
        >
          {ayah.textBengali}
        </Typography>
      )}

      {/* English Translation */}
      {settings.showEnglish && (
        <Typography
          variant="bodySm"
          color={theme.colors.textSecondary}
          style={styles.englishText}
        >
          {ayah.textEnglish}
        </Typography>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 18,
    marginBottom: 12,
  },
  ayahHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  ayahBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  actionBtn: {
    padding: 2,
  },
  arabicVerseText: {
    marginBottom: 14,
    textAlign: 'right',
  },
  wordByWordContainer: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  wordTile: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    minWidth: 72,
  },
  wordArabic: {
    fontSize: 20,
    lineHeight: 26,
    marginBottom: 2,
  },
  wordEn: {
    fontSize: 9,
    marginTop: 1,
  },
  transliterationText: {
    fontStyle: 'italic',
    marginBottom: 8,
  },
  bengaliText: {
    marginBottom: 6,
  },
  englishText: {
    lineHeight: 20,
  },
});
