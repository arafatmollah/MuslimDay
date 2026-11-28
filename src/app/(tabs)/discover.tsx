import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Calendar,
  Sparkles,
  MapPin,
  BookCheck,
  Moon,
  BookMarked,
  ChevronRight,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';

export default function DiscoverTab() {
  const router = useRouter();
  const { theme } = useTheme();

  const services = [
    {
      id: 'ramadan',
      titleBn: 'রমজান ও রোজা নির্দেশিকা',
      titleEn: 'Ramadan & Fasting Hub',
      descBn: 'সেহরি-ইফতারের সময়সূচি, কাজা রোজা ও সুন্নাত রোজা ট্র্যাকার।',
      icon: <Moon color="#C5A059" size={22} />,
      bg: theme.isDark ? 'rgba(229, 195, 120, 0.14)' : 'rgba(197, 160, 89, 0.12)',
      route: '/ramadan',
      badge: 'রোজার প্রস্তুতি',
    },
    {
      id: 'calendar',
      titleBn: 'ইসলামিক ও হিজরি ক্যালেন্ডার',
      titleEn: 'Islamic & Hijri Dual Calendar',
      descBn: 'হিজরি-গ্রেগোরিয়ান দ্বৈত ক্যালেন্ডার ও গুরুত্বপূর্ণ দিনসমূহ।',
      icon: <Calendar color={theme.colors.primary} size={22} />,
      bg: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)',
      route: '/calendar',
      badge: '১৪৪৭ হিজরি',
    },
    {
      id: 'asmaul-husna',
      titleBn: 'আসমাউল হুসনা (৯৯টি নাম)',
      titleEn: '99 Beautiful Names of Allah',
      descBn: 'অর্থ, গভীর ব্যাখ্যা ও মুখস্থ করার অগ্রগতি ট্র্যাকার।',
      icon: <Sparkles color={theme.colors.secondary} size={22} />,
      bg: theme.isDark ? 'rgba(52, 211, 153, 0.12)' : 'rgba(5, 150, 105, 0.08)',
      route: '/asmaul-husna',
      badge: '৯৯ নাম',
    },
    {
      id: 'knowledge',
      titleBn: 'ইসলামিক জ্ঞান ভাণ্ডার',
      titleEn: 'Islamic Knowledge & Articles',
      descBn: 'আক্বীদাহ, নামাজ, রোজা, জাকাত ও দৈনন্দিন সুন্নাত নির্দেশিকা।',
      icon: <BookCheck color={theme.colors.primary} size={22} />,
      bg: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)',
      route: '/knowledge',
      badge: 'সহীহ জ্ঞান',
    },
    {
      id: 'mosque',
      titleBn: 'কাছাকাছি মসজিদ খুঁজুন',
      titleEn: 'Nearby Mosque Finder',
      descBn: 'নিকটবর্তী মসজিদসমূহ, দূরত্ব এবং সরাসরি দিকনির্দেশনা।',
      icon: <MapPin color={theme.colors.primary} size={22} />,
      bg: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)',
      route: '/mosque',
      badge: 'দিকনির্দেশনা',
    },
    {
      id: 'journal',
      titleBn: 'আমল ও আত্মশুদ্ধি জার্নাল',
      titleEn: 'Personal Worship Journal',
      descBn: 'দৈনিক শুকরিয়া, ব্যক্তিগত দোয়া ও আত্মশুদ্ধির ভাবনা সংরক্ষণ।',
      icon: <BookMarked color={theme.colors.accent} size={22} />,
      bg: theme.isDark ? 'rgba(229, 195, 120, 0.14)' : 'rgba(197, 160, 89, 0.12)',
      route: '/journal',
      badge: 'ব্যক্তিগত ও সুরক্ষিত',
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Typography variant="h2" weight="bold">Discover</Typography>
            <Typography variant="bodySm" color={theme.colors.textSecondary}>
              ইসলামিক জ্ঞান, সেবা ও প্রয়োজনীয় নির্দেশিকা
            </Typography>
          </View>
          <Badge label="Explore" variant="accent" />
        </View>

        <View style={styles.grid}>
          {services.map((item) => (
            <Card
              key={item.id}
              variant="outlined"
              onPress={() => router.push(item.route as any)}
              style={styles.card}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                  {item.icon}
                </View>
                <Badge label={item.badge} variant="primary" size="sm" />
              </View>

              <Typography variant="title" weight="bold" style={styles.titleBn}>
                {item.titleBn}
              </Typography>
              <Typography variant="caption" color={theme.colors.textMuted} style={styles.titleEn}>
                {item.titleEn}
              </Typography>

              <Typography variant="bodySm" color={theme.colors.textSecondary} style={styles.desc}>
                {item.descBn}
              </Typography>

              <View style={[styles.footerRow, { borderTopColor: theme.colors.cardBorder }]}>
                <Typography variant="caption" weight="bold" color={theme.colors.primary}>
                  প্রবেশ করুন
                </Typography>
                <ChevronRight color={theme.colors.primary} size={15} />
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  grid: {
    gap: 12,
  },
  card: {
    padding: 16,
    borderRadius: 22,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBn: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 2,
  },
  titleEn: {
    marginBottom: 6,
    fontSize: 11,
    letterSpacing: 0.2,
  },
  desc: {
    lineHeight: 19,
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 0.8,
  },
});
