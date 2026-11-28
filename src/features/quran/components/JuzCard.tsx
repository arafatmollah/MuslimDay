import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { JuzMeta } from '../types/quran';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

interface JuzCardProps {
  juz: JuzMeta;
}

export const JuzCard: React.FC<JuzCardProps> = ({ juz }) => {
  const router = useRouter();
  const { theme } = useTheme();

  return (
    <Card
      variant="outlined"
      onPress={() => router.push(`/quran/${juz.startSurah}` as any)}
      style={styles.card}
    >
      <View style={styles.row}>
        {/* Juz Badge */}
        <View
          style={[
            styles.badge,
            {
              backgroundColor: theme.isDark ? '#2D2817' : '#FDF7E7',
              borderColor: theme.isDark ? '#3D3620' : '#F6E9A9',
            },
          ]}
        >
          <Typography variant="bodySm" weight="bold" color={theme.colors.accent}>
            {juz.number}
          </Typography>
        </View>

        {/* Center Details */}
        <View style={styles.centerCol}>
          <Typography variant="body" weight="bold">
            পারা {toBengaliNumerals(juz.number)}: {juz.nameBengali}
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 2 }}>
            শুরু: {juz.startSurahName} (আয়াত {juz.startAyah}) • সমাপ্তি: {juz.endSurahName} (আয়াত {juz.endAyah})
          </Typography>
        </View>

        {/* Right Arabic */}
        <View style={styles.rightCol}>
          <Typography variant="arabic" style={styles.arabicName}>
            {juz.nameArabic}
          </Typography>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 14,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  centerCol: {
    flex: 1,
  },
  rightCol: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  arabicName: {
    fontSize: 20,
    lineHeight: 26,
  },
});
