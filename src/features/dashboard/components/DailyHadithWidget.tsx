import React from 'react';
import { View, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { Sparkles, Share2 } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';

export const DailyHadithWidget: React.FC = () => {
  const { theme } = useTheme();

  // Authentic Hadith: Sahih al-Bukhari 5027
  const hadith = {
    narrator: 'হযরত উসমান ইবনে আফফান (রাঃ) থেকে বর্ণিত',
    reference: 'সহীহ বুখারী • ৫০২৭',
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    bengali: 'রাসূলুল্লাহ ﷺ বলেছেন: "তোমাদের মধ্যে সর্বোত্তম ব্যক্তি সে, যে নিজে কুরআন শিখে এবং অন্যকে শেখায়।"',
    english: 'The Prophet ﷺ said: "The best among you are those who learn the Quran and teach it."',
    grade: 'সহীহ (Authentic)',
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${hadith.arabic}\n\n${hadith.bengali}\n\n[${hadith.reference} - ${hadith.grade}]\nShared via NoorDaily`,
      });
    } catch (e) {
      // share cancelled
    }
  };

  return (
    <View style={styles.container}>
      <Card variant="outlined" style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.headerLeft}>
            <View style={[styles.iconPill, { backgroundColor: theme.isDark ? 'rgba(229, 195, 120, 0.14)' : 'rgba(197, 160, 89, 0.12)' }]}>
              <Sparkles color={theme.colors.accent} size={15} />
            </View>
            <View>
              <Typography variant="bodySm" weight="bold">
                হাদিস অব দ্য ডে • DAILY HADITH
              </Typography>
              <Typography variant="caption" color={theme.colors.textSecondary}>
                {hadith.reference}
              </Typography>
            </View>
          </View>

          <View style={styles.headerRight}>
            <Badge label="সহীহ" variant="success" size="sm" />
            <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
              <Share2 color={theme.colors.textMuted} size={16} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Arabic Calligraphy Box */}
        <View style={[styles.arabicBox, { backgroundColor: theme.isDark ? 'rgba(229, 195, 120, 0.08)' : 'rgba(197, 160, 89, 0.05)' }]}>
          <Typography variant="arabicVerse" style={styles.arabicText}>
            {hadith.arabic}
          </Typography>
        </View>

        <Typography variant="body" weight="medium" style={styles.hadithBn}>
          "{hadith.bengali}"
        </Typography>

        <Typography variant="caption" color={theme.colors.textSecondary} style={styles.hadithEn}>
          "{hadith.english}"
        </Typography>

        <Typography variant="caption" color={theme.colors.textMuted} style={styles.narrator}>
          — {hadith.narrator}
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
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
    fontSize: 20,
    lineHeight: 36,
    textAlign: 'right',
  },
  hadithBn: {
    lineHeight: 22,
    marginTop: 4,
    marginBottom: 6,
  },
  hadithEn: {
    lineHeight: 18,
    fontStyle: 'italic',
    marginBottom: 6,
  },
  narrator: {
    marginTop: 2,
    fontStyle: 'italic',
  },
});
