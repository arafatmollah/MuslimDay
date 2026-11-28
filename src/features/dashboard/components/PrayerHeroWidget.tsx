import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Clock, Moon, Sun, Sunrise, Sunset } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { formatTime12Hour, toBengaliNumerals } from '@/shared/utils/dateUtils';

export const PrayerHeroWidget: React.FC = () => {
  const { theme } = useTheme();
  const { schedule, recalculate } = usePrayerStore();
  const [secondsLeft, setSecondsLeft] = useState<number>(schedule?.secondsToNextPrayer || 0);

  useEffect(() => {
    if (!schedule) {
      recalculate();
    }
  }, [schedule]);

  // Live 1-second interval countdown
  useEffect(() => {
    if (!schedule) return;

    const interval = setInterval(() => {
      const now = new Date();
      const diff = Math.max(
        0,
        Math.floor((schedule.nextPrayerTime.getTime() - now.getTime()) / 1000)
      );

      if (diff === 0) {
        recalculate();
      } else {
        setSecondsLeft(diff);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [schedule]);

  if (!schedule) return null;

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const countdownFormatted = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  const countdownBn = `${toBengaliNumerals(pad(hours))}:${toBengaliNumerals(pad(minutes))}:${toBengaliNumerals(pad(seconds))}`;

  // Find next prayer details
  const nextItem = schedule.items.find((i) => i.id === schedule.nextPrayer) || schedule.items[0];

  const getPrayerIcon = (id: string) => {
    switch (id) {
      case 'fajr':
        return <Sunrise color="#D4AF37" size={24} />;
      case 'sunrise':
        return <Sun color="#F59E0B" size={24} />;
      case 'dhuhr':
        return <Sun color="#EAB308" size={24} />;
      case 'asr':
        return <Sun color="#F97316" size={24} />;
      case 'maghrib':
        return <Sunset color="#EC4899" size={24} />;
      case 'isha':
      default:
        return <Moon color="#A855F7" size={24} />;
    }
  };

  return (
    <View
      style={[
        styles.heroContainer,
        {
          backgroundColor: theme.isDark ? '#0F1A15' : '#064E3B',
          borderColor: theme.isDark ? '#1C3328' : '#0B6850',
        },
      ]}
    >
      {/* Top Header Pill Row */}
      <View style={styles.headerRow}>
        <View style={styles.prayerBadge}>
          <View style={styles.livePulseDot} />
          <Typography variant="caption" weight="bold" color="rgba(255,255,255,0.9)" style={styles.badgeText}>
            পরবর্তী ওয়াক্ত • NEXT
          </Typography>
        </View>
        <Typography variant="arabic" color="#E5C378" style={styles.arabicName}>
          {nextItem.arabicName}
        </Typography>
      </View>

      {/* Main Hero Countdown & Prayer Title */}
      <View style={styles.heroMain}>
        <View style={styles.prayerTitleBlock}>
          <View style={styles.nameRow}>
            {getPrayerIcon(nextItem.id)}
            <Typography variant="h1" color="#FFFFFF" weight="bold" style={styles.prayerName}>
              {nextItem.nameBn}
            </Typography>
          </View>
          <Typography variant="bodySm" color="rgba(255,255,255,0.85)" weight="medium">
            শুরু: {formatTime12Hour(nextItem.time)}
          </Typography>
        </View>

        <View style={styles.countdownContainer}>
          <Typography variant="caption" color="rgba(255,255,255,0.65)" align="right" style={styles.countdownLabel}>
            বাকি সময়
          </Typography>
          <Typography variant="h2" color="#E5C378" weight="bold" align="right" style={styles.timer}>
            {countdownBn}
          </Typography>
        </View>
      </View>

      {/* Tahajjud and Suhoor Information Bar */}
      <View style={styles.extraTimesRow}>
        <View style={styles.extraTimeCol}>
          <Typography variant="caption" color="rgba(255,255,255,0.65)">
            সেহরি শেষ (ফজর)
          </Typography>
          <Typography variant="bodySm" color="#FFFFFF" weight="bold" style={styles.extraTimeValue}>
            {formatTime12Hour(schedule.fajr)}
          </Typography>
        </View>

        <View style={styles.verticalDivider} />

        <View style={styles.extraTimeCol}>
          <Typography variant="caption" color="rgba(255,255,255,0.65)">
            ইফতার (মাগরিব)
          </Typography>
          <Typography variant="bodySm" color="#FFFFFF" weight="bold" style={styles.extraTimeValue}>
            {formatTime12Hour(schedule.maghrib)}
          </Typography>
        </View>

        <View style={styles.verticalDivider} />

        <View style={styles.extraTimeCol}>
          <Typography variant="caption" color="rgba(255,255,255,0.65)">
            তাহাজ্জুদ
          </Typography>
          <Typography variant="bodySm" color="#FFFFFF" weight="bold" style={styles.extraTimeValue}>
            {formatTime12Hour(schedule.tahajjud)}
          </Typography>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heroContainer: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 24,
    borderWidth: 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 3,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  prayerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  livePulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
    marginRight: 6,
  },
  badgeText: {
    letterSpacing: 0.4,
    fontSize: 10.5,
  },
  arabicName: {
    fontSize: 22,
    lineHeight: 28,
  },
  heroMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  prayerTitleBlock: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  prayerName: {
    fontSize: 26,
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  countdownContainer: {
    alignItems: 'flex-end',
  },
  countdownLabel: {
    letterSpacing: 0.2,
    marginBottom: 2,
  },
  timer: {
    fontVariant: ['tabular-nums'],
    letterSpacing: 0.5,
    fontSize: 26,
    lineHeight: 32,
  },
  extraTimesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    borderTopWidth: 0.8,
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  extraTimeCol: {
    flex: 1,
    alignItems: 'center',
  },
  extraTimeValue: {
    marginTop: 2,
  },
  verticalDivider: {
    width: 0.8,
    backgroundColor: 'rgba(255,255,255,0.12)',
    height: '80%',
    alignSelf: 'center',
  },
});
