import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Clock,
  Disc,
  HeartHandshake,
  Compass,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  BookMarked,
  Check,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { useQadaStore } from '@/features/prayer/stores/useQadaStore';
import { useTasbeehStore } from '@/features/tasbeeh/stores/useTasbeehStore';
import { useDuaStore } from '@/features/dua/stores/useDuaStore';
import { useWorshipStore } from '@/features/tracker/stores/useWorshipStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';
import { calculateQiblaBearing } from '@/features/qibla/services/qiblaService';

export default function WorshipTab() {
  const router = useRouter();
  const { theme } = useTheme();

  const { prayerLogs, location, loadTodayLogs } = usePrayerStore();
  const { counts: qadaCounts, loadCounts: loadQada } = useQadaStore();
  const { getTotalCountAll, loadItems: loadTasbeeh } = useTasbeehStore();
  const { bookmarkedDuaIds, loadBookmarks } = useDuaStore();
  const { items: checklist, loadTodayChecklist, toggleItem, getCompletionStats } = useWorshipStore();

  useEffect(() => {
    loadTodayLogs();
    loadQada();
    loadTasbeeh();
    loadBookmarks();
    loadTodayChecklist();
  }, []);

  const completedPrayers = Object.values(prayerLogs).filter(
    (s) => s === 'jamaah' || s === 'on_time' || s === 'late'
  ).length;

  const totalQada = Object.values(qadaCounts).reduce((a, b) => a + b, 0);
  const totalTasbeeh = getTotalCountAll();
  const qiblaDeg = calculateQiblaBearing(location.latitude, location.longitude);
  const checklistStats = getCompletionStats();

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Typography variant="h2" weight="bold">ইবাদত ও আমল</Typography>
            <Typography variant="bodySm" color={theme.colors.textSecondary}>
              সালাত, জিকির, ক্বিবলা ও হিসনুল মুসলিম দোয়া
            </Typography>
          </View>
          <Badge label="Phase 4 Ready" variant="success" />
        </View>

        {/* 1. Salah & Qada Tracker Card */}
        <Card
          variant="outlined"
          onPress={() => router.push('/salah-tracker')}
          style={styles.featureCard}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)' }]}>
              <Clock color={theme.colors.primary} size={22} />
            </View>
            <View style={styles.cardText}>
              <View style={styles.titleRow}>
                <Typography variant="body" weight="bold">সালাত ও কাজা ট্র্যাকার</Typography>
                <Badge
                  label={`${toBengaliNumerals(completedPrayers)}/৫ ওয়াক্ত`}
                  variant={completedPrayers === 5 ? 'success' : 'primary'}
                  size="sm"
                />
              </View>
              <Typography variant="caption" color={theme.colors.textSecondary} style={styles.featureDesc}>
                ৫ ওয়াক্ত নামাজের ট্র্যাকিং এবং অবশিষ্ট কাজা নামাজ ({toBengaliNumerals(totalQada)} ওয়াক্ত) পরিচালনা করুন।
              </Typography>
            </View>
            <ChevronRight color={theme.colors.textMuted} size={18} />
          </View>
        </Card>

        {/* 2. Digital Tasbeeh Card */}
        <Card
          variant="outlined"
          onPress={() => router.push('/tasbeeh')}
          style={styles.featureCard}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: theme.isDark ? 'rgba(229, 195, 120, 0.14)' : 'rgba(197, 160, 89, 0.12)' }]}>
              <Disc color={theme.colors.accent} size={22} />
            </View>
            <View style={styles.cardText}>
              <View style={styles.titleRow}>
                <Typography variant="body" weight="bold">ডিজিটাল তাসবীহ</Typography>
                <Badge
                  label={`মোট: ${toBengaliNumerals(totalTasbeeh)}`}
                  variant="accent"
                  size="sm"
                />
              </View>
              <Typography variant="caption" color={theme.colors.textSecondary} style={styles.featureDesc}>
                হ্যাপটিক্স ফিডব্যাক, কাস্টম জিকির ও একাধিক প্রিসেট সহ ডিজিটাল তাসবীহ।
              </Typography>
            </View>
            <ChevronRight color={theme.colors.textMuted} size={18} />
          </View>
        </Card>

        {/* 3. Dua & Adhkar Card */}
        <Card
          variant="outlined"
          onPress={() => router.push('/duas')}
          style={styles.featureCard}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: theme.isDark ? 'rgba(52, 211, 153, 0.12)' : 'rgba(5, 150, 105, 0.08)' }]}>
              <HeartHandshake color={theme.colors.secondary} size={22} />
            </View>
            <View style={styles.cardText}>
              <View style={styles.titleRow}>
                <Typography variant="body" weight="bold">হিসনুল মুসলিম • দোয়া ও আজকার</Typography>
                <Badge
                  label="১৩ ক্যাটাগরি"
                  variant="muted"
                  size="sm"
                />
              </View>
              <Typography variant="caption" color={theme.colors.textSecondary} style={styles.featureDesc}>
                সকাল-সন্ধ্যার আজকার, নামাজের পরের দোয়া ও সহীহ রেফারেন্স সহ পূর্ণ ভাণ্ডার।
              </Typography>
            </View>
            <ChevronRight color={theme.colors.textMuted} size={18} />
          </View>
        </Card>

        {/* 4. Qibla Compass Card */}
        <Card
          variant="outlined"
          onPress={() => router.push('/qibla')}
          style={styles.featureCard}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)' }]}>
              <Compass color={theme.colors.primary} size={22} />
            </View>
            <View style={styles.cardText}>
              <View style={styles.titleRow}>
                <Typography variant="body" weight="bold">ক্বিবলা কম্পাস</Typography>
                <Badge
                  label={`${toBengaliNumerals(qiblaDeg)}° WNW`}
                  variant="primary"
                  size="sm"
                />
              </View>
              <Typography variant="caption" color={theme.colors.textSecondary} style={styles.featureDesc}>
                সঠিক কোণ, মক্কার দূরত্ব ও রিয়েল-টাইম ক্বিবলামুখী দিকদর্শন নির্দেশক।
              </Typography>
            </View>
            <ChevronRight color={theme.colors.textMuted} size={18} />
          </View>
        </Card>

        {/* 5. Daily Worship Checklist Widget Section */}
        <View style={styles.checklistSection}>
          <View style={styles.sectionHeader}>
            <Typography variant="title" weight="bold">দৈনিক আমল চেকলিস্ট</Typography>
            <Badge
              label={`${toBengaliNumerals(checklistStats.completed)}/${toBengaliNumerals(checklistStats.total)} (${toBengaliNumerals(checklistStats.percentage)}%)`}
              variant={checklistStats.percentage === 100 ? 'success' : 'accent'}
              size="sm"
            />
          </View>

          <Card variant="outlined" style={styles.checklistCard}>
            {checklist.map((item) => {
              const isDone = item.completed === 1;
              return (
                <TouchableOpacity
                  key={item.item_key}
                  onPress={() => toggleItem(item.item_key, !isDone)}
                  style={[styles.checklistItem, { borderBottomColor: theme.colors.cardBorder }]}
                >
                  <View
                    style={[
                      styles.checkbox,
                      {
                        backgroundColor: isDone ? theme.colors.primary : 'transparent',
                        borderColor: isDone ? theme.colors.primary : theme.colors.cardBorder,
                      },
                    ]}
                  >
                    {isDone && <Check color="#FFFFFF" size={12} />}
                  </View>
                  <Typography
                    variant="bodySm"
                    weight={isDone ? 'medium' : 'normal'}
                    color={isDone ? theme.colors.textMuted : theme.colors.text}
                    style={[styles.checklistTitle, isDone && styles.strikethrough]}
                  >
                    {item.title}
                  </Typography>
                </TouchableOpacity>
              );
            })}
          </Card>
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
  featureCard: {
    marginBottom: 12,
    padding: 16,
    borderRadius: 22,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cardText: {
    flex: 1,
    marginRight: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  featureDesc: {
    lineHeight: 18,
  },
  checklistSection: { marginTop: 16 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  checklistCard: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 22,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checklistTitle: { flex: 1, lineHeight: 20 },
  strikethrough: { textDecorationLine: 'line-through' },
});
