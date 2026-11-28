import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Repeat,
  Repeat1,
  X,
  Volume2,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { useQuranAudioStore } from '../stores/useQuranAudioStore';
import { QuranService } from '../services/quranService';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

export const QuranAudioBar: React.FC = () => {
  const { theme } = useTheme();
  const {
    isPlaying,
    surahNumber,
    ayahNumber,
    totalAyahs,
    playbackSpeed,
    repeatAyah,
    repeatSurah,
    togglePlayPause,
    nextAyah,
    prevAyah,
    setSpeed,
    toggleRepeatAyah,
    toggleRepeatSurah,
    stop,
  } = useQuranAudioStore();

  if (!surahNumber || !ayahNumber) return null;

  const surahMeta = QuranService.getSurahMeta(surahNumber);
  const surahName = surahMeta ? surahMeta.nameBengali : `Surah ${surahNumber}`;

  const speeds = [0.75, 1.0, 1.25, 1.5];
  const cycleSpeed = () => {
    const idx = speeds.indexOf(playbackSpeed);
    const nextIdx = (idx + 1) % speeds.length;
    setSpeed(speeds[nextIdx]);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.cardBorder,
        },
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.infoLeft}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' },
            ]}
          >
            <Volume2 color={theme.colors.primary} size={18} />
          </View>
          <View>
            <Typography variant="bodySm" weight="bold">
              {surahName} • আয়াত {toBengaliNumerals(ayahNumber)}/{toBengaliNumerals(totalAyahs)}
            </Typography>
            <Typography variant="caption" color={theme.colors.textSecondary}>
              {isPlaying ? 'তিলাওয়াত চলছে' : 'বিরতি'} • {surahMeta?.nameEnglish}
            </Typography>
          </View>
        </View>

        <TouchableOpacity onPress={stop} style={styles.closeBtn}>
          <X color={theme.colors.textMuted} size={18} />
        </TouchableOpacity>
      </View>

      {/* Controls Row */}
      <View style={styles.controlsRow}>
        {/* Speed toggle */}
        <TouchableOpacity onPress={cycleSpeed} style={styles.speedBtn}>
          <Typography variant="caption" weight="bold" color={theme.colors.primary}>
            {playbackSpeed}x
          </Typography>
        </TouchableOpacity>

        {/* Repeat Ayah / Repeat Surah */}
        <TouchableOpacity
          onPress={toggleRepeatAyah}
          style={[styles.smallBtn, repeatAyah && styles.activeSmallBtn]}
        >
          <Repeat1
            color={repeatAyah ? theme.colors.accent : theme.colors.textMuted}
            size={18}
          />
        </TouchableOpacity>

        {/* Previous Ayah */}
        <TouchableOpacity onPress={prevAyah} style={styles.navBtn}>
          <SkipBack color={theme.colors.text} size={20} />
        </TouchableOpacity>

        {/* Play / Pause Main Button */}
        <TouchableOpacity
          onPress={togglePlayPause}
          style={[styles.mainPlayBtn, { backgroundColor: theme.colors.primary }]}
        >
          {isPlaying ? (
            <Pause color="#FFFFFF" size={22} />
          ) : (
            <Play color="#FFFFFF" size={22} style={{ marginLeft: 2 }} />
          )}
        </TouchableOpacity>

        {/* Next Ayah */}
        <TouchableOpacity onPress={nextAyah} style={styles.navBtn}>
          <SkipForward color={theme.colors.text} size={20} />
        </TouchableOpacity>

        {/* Repeat Surah */}
        <TouchableOpacity
          onPress={toggleRepeatSurah}
          style={[styles.smallBtn, repeatSurah && styles.activeSmallBtn]}
        >
          <Repeat
            color={repeatSurah ? theme.colors.primary : theme.colors.textMuted}
            size={18}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtn: {
    padding: 4,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  speedBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  smallBtn: {
    padding: 6,
    borderRadius: 6,
  },
  activeSmallBtn: {
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  navBtn: {
    padding: 6,
  },
  mainPlayBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
