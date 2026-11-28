import React from 'react';
import { View, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { BookOpen, Share2, Bookmark } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';

export const DailyVerseWidget: React.FC = () => {
  const { theme } = useTheme();

  // Authentic Daily Quranic Ayah: Surah Al-Baqarah (2:152)
  const verse = {
    surahNameEn: 'Surah Al-Baqarah',
    surahNameBn: 'সূরা আল-বাক্বারাহ',
    reference: '২:১৫২',
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    bengali: 'অতএব তোমরা আমাকে স্মরণ কর, আমিও তোমাদের স্মরণ করব। আর তোমরা আমার প্রতি কৃতজ্ঞ হও এবং অকৃতজ্ঞ হয়ো না।',
    english: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${verse.arabic}\n\n"${verse.bengali}"\n\n— [${verse.surahNameBn} ${verse.reference}]\nShared via NoorDaily`,
      });
    } catch (e) {
      // share cancelled or failed
    }
  };

  return (
    <View style={styles.container}>
      <Card variant="outlined" style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.headerLeft}>
            <View style={[styles.iconPill, { backgroundColor: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)' }]}>
              <BookOpen color={theme.colors.primary} size={15} />
            </View>
            <View>
              <Typography variant="bodySm" weight="bold">
                আয়াতুল ইয়াউম • AYAH OF THE DAY
              </Typography>
              <Typography variant="caption" color={theme.colors.textSecondary}>
                {verse.surahNameBn} ({verse.reference})
              </Typography>
            </View>
          </View>

          <TouchableOpacity onPress={handleShare} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} style={styles.shareBtn}>
            <Share2 color={theme.colors.textMuted} size={16} />
          </TouchableOpacity>
        </View>

        {/* Arabic Calligraphy Box */}
        <View style={[styles.arabicBox, { backgroundColor: theme.isDark ? 'rgba(16, 185, 129, 0.08)' : 'rgba(6, 95, 70, 0.04)' }]}>
          <Typography variant="arabicVerse" style={styles.arabicText}>
            {verse.arabic}
          </Typography>
        </View>

        {/* Bengali Translation */}
        <Typography variant="body" weight="medium" style={styles.translationBn}>
          "{verse.bengali}"
        </Typography>

        {/* English Translation */}
        <Typography variant="caption" color={theme.colors.textSecondary} style={styles.translationEn}>
          "{verse.english}"
        </Typography>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  card: {
    padding: 18,
    borderRadius: 22,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconPill: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareBtn: {
    padding: 4,
  },
  arabicBox: {
    padding: 16,
    borderRadius: 16,
    marginVertical: 10,
    alignItems: 'flex-end',
  },
  arabicText: {
    fontSize: 22,
    lineHeight: 38,
    textAlign: 'right',
  },
  translationBn: {
    lineHeight: 22,
    marginTop: 4,
    marginBottom: 6,
  },
  translationEn: {
    lineHeight: 18,
    fontStyle: 'italic',
  },
});
