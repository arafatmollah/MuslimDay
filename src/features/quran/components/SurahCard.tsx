import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { SurahMeta } from '../types/quran';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

interface SurahCardProps {
  surah: SurahMeta;
}

export const SurahCard: React.FC<SurahCardProps> = ({ surah }) => {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <Card
      variant="outlined"
      onPress={() => router.push(`/quran/${surah.number}` as any)}
      style={styles.card}
    >
      <View style={styles.row}>
        {/* Number Badge */}
        <View
          style={[
            styles.numberBadge,
            {
              backgroundColor: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)',
              borderColor: theme.isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(6, 95, 70, 0.12)',
            },
          ]}
        >
          <Typography
            variant="bodySm"
            weight="bold"
            color={theme.colors.primary}
          >
            {surah.number}
          </Typography>
        </View>

        {/* Center Details */}
        <View style={styles.centerCol}>
          <View style={styles.nameRow}>
            <Typography variant="body" weight="bold">
              {surah.nameBengali}
            </Typography>
            <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginLeft: 6 }}>
              ({surah.nameEnglish})
            </Typography>
          </View>

          <Typography variant="caption" color={theme.colors.textMuted} numberOfLines={1}>
            {surah.bengaliTranslation} • {surah.englishTranslation}
          </Typography>

          <View style={styles.metaRow}>
            <View
              style={[
                styles.typePill,
                {
                  backgroundColor:
                    surah.revelationType === 'Meccan'
                      ? theme.isDark
                        ? 'rgba(229, 195, 120, 0.15)'
                        : 'rgba(197, 160, 89, 0.12)'
                      : theme.isDark
                      ? 'rgba(16, 185, 129, 0.12)'
                      : 'rgba(6, 95, 70, 0.08)',
                },
              ]}
            >
              <Typography
                variant="caption"
                weight="bold"
                color={surah.revelationType === 'Meccan' ? theme.colors.accent : theme.colors.primary}
                style={{ fontSize: 10.5 }}
              >
                {surah.revelationType === 'Meccan' ? 'মক্কী' : 'মাদানী'}
              </Typography>
            </View>

            <Typography variant="caption" color={theme.colors.textSecondary} style={{ fontSize: 11 }}>
              {toBengaliNumerals(surah.numberOfAyahs)} আয়াত • পারা {toBengaliNumerals(surah.startJuz)}
            </Typography>
          </View>
        </View>

        {/* Right Arabic Name */}
        <View style={styles.rightCol}>
          <Typography variant="arabic" color={theme.colors.primary} style={styles.arabicName}>
            {surah.nameArabic}
          </Typography>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderRadius: 20,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  numberBadge: {
    width: 38,
    height: 38,
    borderRadius: 14,
    borderWidth: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  centerCol: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  typePill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
  },
  rightCol: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  arabicName: {
    fontSize: 22,
    lineHeight: 28,
  },
});
