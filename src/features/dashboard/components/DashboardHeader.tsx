import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin, SlidersHorizontal, Moon } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { getHijriDate, formatGregorianDate } from '@/shared/utils/dateUtils';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';

export const DashboardHeader: React.FC = () => {
  const router = useRouter();
  const { theme } = useTheme();
  const { location } = usePrayerStore();

  const now = new Date();
  const gregorian = formatGregorianDate(now);
  const hijri = getHijriDate(now);

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {/* Location Capsule */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/modal/prayer-settings')}
          style={[
            styles.locationBadge,
            {
              backgroundColor: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.07)',
              borderColor: theme.isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(6, 95, 70, 0.12)',
            },
          ]}
        >
          <View style={[styles.statusDot, { backgroundColor: theme.colors.primary }]} />
          <Typography
            variant="caption"
            weight="bold"
            color={theme.colors.primary}
            style={styles.locationText}
          >
            {location.city}, {location.country}
          </Typography>
        </TouchableOpacity>

        {/* Dashboard Customization Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/modal/widget-settings')}
          style={[
            styles.iconButton,
            {
              backgroundColor: theme.colors.card,
              borderColor: theme.colors.cardBorder,
            },
          ]}
        >
          <SlidersHorizontal color={theme.colors.textSecondary} size={16} />
        </TouchableOpacity>
      </View>

      {/* Date Headlines */}
      <View style={styles.dateBlock}>
        <Typography variant="h2" weight="bold" style={styles.hijriTitle}>
          {hijri.formattedBn}
        </Typography>
        <Typography variant="bodySm" color={theme.colors.textSecondary} style={styles.gregorianSub}>
          {gregorian.bn} • {hijri.formattedEn}
        </Typography>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 9999,
    borderWidth: 0.8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  locationText: {
    letterSpacing: 0.2,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.8,
  },
  dateBlock: {
    marginTop: 2,
  },
  hijriTitle: {
    fontSize: 26,
    lineHeight: 34,
    letterSpacing: -0.3,
  },
  gregorianSub: {
    marginTop: 4,
    letterSpacing: 0.1,
  },
});
