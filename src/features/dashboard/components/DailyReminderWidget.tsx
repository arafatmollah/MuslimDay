import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Heart } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';

export const DailyReminderWidget: React.FC = () => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <Card variant="subtle" style={styles.card}>
        <View style={styles.row}>
          <View style={[styles.iconBox, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF8E7' }]}>
            <Heart color={theme.colors.accent} size={20} />
          </View>
          <View style={styles.textContainer}>
            <Typography variant="bodySm" weight="bold" color={theme.colors.accent}>
              আজকের উপদেশ • DAILY REMINDER
            </Typography>
            <Typography variant="body" weight="medium" style={styles.title}>
              নামাজের পর জিকিরের গুরুত্ব
            </Typography>
            <Typography variant="bodySm" color={theme.colors.textSecondary} style={styles.description}>
              প্রতি ফরজ নামাজের পর আয়াতুল কুরসী পাঠকারী ব্যক্তির জান্নাতে প্রবেশে একমাত্র মৃত্যুই বাধা। প্রতিদিনের ইবাদতে স্থিরতা বজায় রাখুন।
            </Typography>
          </View>
        </View>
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
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    marginTop: 2,
    marginBottom: 4,
  },
  description: {
    lineHeight: 20,
  },
});
