import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Minus,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { useQadaStore } from '@/features/prayer/stores/useQadaStore';
import { PrayerStatus } from '@/core/database/repositories/prayerLogRepository';
import { QadaPrayerKey } from '@/core/database/repositories/qadaRepository';
import { toBengaliNumerals, formatGregorianDate, formatTime12Hour } from '@/shared/utils/dateUtils';

export default function SalahTrackerScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const { prayerLogs, updatePrayerStatus, loadTodayLogs, schedule } = usePrayerStore();
  const { counts: qadaCounts, loadCounts, increment: incQada, decrement: decQada, bulkAdd } = useQadaStore();

  const [activeTab, setActiveTab] = useState<'daily' | 'qada'>('daily');

  useEffect(() => {
    loadTodayLogs();
    loadCounts();
  }, []);

  const prayers = [
    {
      key: 'fajr',
      nameBn: 'ফজর',
      nameEn: 'Fajr',
      time: schedule?.fajr ? formatTime12Hour(schedule.fajr) : '০৫:০৩ AM',
    },
    {
      key: 'dhuhr',
      nameBn: 'যোহর',
      nameEn: 'Dhuhr',
      time: schedule?.dhuhr ? formatTime12Hour(schedule.dhuhr) : '১১:৫৮ AM',
    },
    {
      key: 'asr',
      nameBn: 'আসর',
      nameEn: 'আসর',
      time: schedule?.asr ? formatTime12Hour(schedule.asr) : '০৩:৪৮ PM',
    },
    {
      key: 'maghrib',
      nameBn: 'মাগরিব',
      nameEn: 'Maghrib',
      time: schedule?.maghrib ? formatTime12Hour(schedule.maghrib) : '০৫:১২ PM',
    },
    {
      key: 'isha',
      nameBn: 'ইশা',
      nameEn: 'Isha',
      time: schedule?.isha ? formatTime12Hour(schedule.isha) : '০৬:৩১ PM',
    },
  ];

  const qadaList: { key: QadaPrayerKey; nameBn: string; rakats: string }[] = [
    { key: 'fajr', nameBn: 'ফজর', rakats: '২ রাকাত ফরজ' },
    { key: 'dhuhr', nameBn: 'যোহর', rakats: '৪ রাকাত ফরজ' },
    { key: 'asr', nameBn: 'আসর', rakats: '৪ রাকাত ফরজ' },
    { key: 'maghrib', nameBn: 'মাগরিব', rakats: '৩ রাকাত ফরজ' },
    { key: 'isha', nameBn: 'ইশা', rakats: '৪ রাকাত ফরজ' },
    { key: 'witr', nameBn: 'বিতর', rakats: '৩ রাকাত ওয়াজিব' },
  ];

  const statusOptions: { status: PrayerStatus; labelBn: string; color: string }[] = [
    { status: 'jamaah', labelBn: 'জামাত', color: '#1B5E20' },
    { status: 'on_time', labelBn: 'ওয়াক্তমতো', color: '#2E7D32' },
    { status: 'late', labelBn: 'দেরিতে', color: '#F57C00' },
    { status: 'missed', labelBn: 'কাজা', color: '#D32F2F' },
  ];

  const completedCount = Object.values(prayerLogs).filter(
    (s) => s === 'jamaah' || s === 'on_time' || s === 'late'
  ).length;

  const totalQada = Object.values(qadaCounts).reduce((a, b) => a + b, 0);

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>
        <Typography variant="title" weight="bold">সালাত ও কাজা ট্র্যাকার</Typography>
        <View style={{ width: 36 }} />
      </View>

      {/* Segment Switcher */}
      <View style={styles.tabSwitcher}>
        <TouchableOpacity
          onPress={() => setActiveTab('daily')}
          style={[
            styles.switchTab,
            activeTab === 'daily' && {
              backgroundColor: theme.colors.card,
              borderBottomColor: theme.colors.primary,
              borderBottomWidth: 3,
            },
          ]}
        >
          <Typography
            variant="body"
            weight="bold"
            color={activeTab === 'daily' ? theme.colors.primary : theme.colors.textMuted}
          >
            দৈনিক নামাজ ({toBengaliNumerals(completedCount)}/৫)
          </Typography>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('qada')}
          style={[
            styles.switchTab,
            activeTab === 'qada' && {
              backgroundColor: theme.colors.card,
              borderBottomColor: theme.colors.accent,
              borderBottomWidth: 3,
            },
          ]}
        >
          <Typography
            variant="body"
            weight="bold"
            color={activeTab === 'qada' ? theme.colors.accent : theme.colors.textMuted}
          >
            কাজা নামাজ ({toBengaliNumerals(totalQada)})
          </Typography>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {activeTab === 'daily' ? (
          <>
            {/* Daily Summary Banner */}
            <Card variant="outlined" style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <View style={styles.summaryTextCol}>
                  <Typography variant="caption" color={theme.colors.textMuted}>আজকের অগ্রগতি</Typography>
                  <Typography variant="h2" weight="bold" color={theme.colors.primary}>
                    {toBengaliNumerals(completedCount)} / {toBengaliNumerals(5)} ওয়াক্ত
                  </Typography>
                  <Typography variant="caption" color={theme.colors.textSecondary}>
                    {completedCount === 5 ? 'আলহামদুলিল্লাহ! আজকের সব ফরজ নামাজ সম্পন্ন হয়েছে।' : 'নামাজ ঈমানের পর সবচেয়ে গুরুত্বপূর্ণ ইবাদত।'}
                  </Typography>
                </View>
                <View style={[styles.progressBadge, { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' }]}>
                  <Typography variant="h3" weight="bold" color={theme.colors.primary}>
                    {toBengaliNumerals(Math.round((completedCount / 5) * 100))}%
                  </Typography>
                </View>
              </View>
            </Card>

            {/* 5 Prayers List */}
            <View style={styles.prayersList}>
              {prayers.map((prayer) => {
                const currentStatus = prayerLogs[prayer.key];

                return (
                  <Card key={prayer.key} variant="outlined" style={styles.prayerCard}>
                    <View style={styles.prayerRowTop}>
                      <View>
                        <Typography variant="title" weight="bold">{prayer.nameBn}</Typography>
                        <Typography variant="caption" color={theme.colors.textMuted}>
                          {prayer.nameEn} • {prayer.time}
                        </Typography>
                      </View>
                      {currentStatus ? (
                        <Badge
                          label={
                            currentStatus === 'jamaah'
                              ? 'জামাতে আদায়'
                              : currentStatus === 'on_time'
                              ? 'ওয়াক্তমতো'
                              : currentStatus === 'late'
                              ? 'দেরিতে'
                              : 'কাজা'
                          }
                          variant={
                            currentStatus === 'jamaah' || currentStatus === 'on_time'
                              ? 'success'
                              : currentStatus === 'late'
                              ? 'accent'
                              : 'warning'
                          }
                          size="sm"
                        />
                      ) : (
                        <Badge label="অসম্পন্ন" variant="muted" size="sm" />
                      )}
                    </View>

                    {/* Status Button Chips */}
                    <View style={styles.statusChipRow}>
                      {statusOptions.map((opt) => {
                        const isSelected = currentStatus === opt.status;
                        return (
                          <TouchableOpacity
                            key={opt.status}
                            onPress={() => updatePrayerStatus(prayer.key, opt.status)}
                            style={[
                              styles.statusBtn,
                              {
                                backgroundColor: isSelected ? opt.color : 'transparent',
                                borderColor: isSelected ? opt.color : theme.colors.cardBorder,
                              },
                            ]}
                          >
                            <Typography
                              variant="caption"
                              weight={isSelected ? 'bold' : 'normal'}
                              color={isSelected ? '#FFFFFF' : theme.colors.textSecondary}
                            >
                              {opt.labelBn}
                            </Typography>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </Card>
                );
              })}
            </View>
          </>
        ) : (
          <>
            {/* Qada Summary Banner */}
            <Card variant="outlined" style={styles.qadaSummaryCard}>
              <View style={styles.summaryRow}>
                <View style={styles.summaryTextCol}>
                  <Typography variant="caption" color={theme.colors.textMuted}>মোট অমীমাংসিত কাজা</Typography>
                  <Typography variant="h2" weight="bold" color={theme.colors.accent}>
                    {toBengaliNumerals(totalQada)} ওয়াক্ত
                  </Typography>
                  <Typography variant="caption" color={theme.colors.textSecondary}>
                    প্রতি ফরজ নামাজের পর ১ ওয়াক্ত কাজা আদায় করলে দ্রুত ব্যাকলগ শেষ হবে।
                  </Typography>
                </View>
                <TouchableOpacity
                  onPress={() => bulkAdd(1)}
                  style={[styles.bulkBtn, { backgroundColor: theme.colors.primary }]}
                >
                  <Typography variant="caption" weight="bold" color="#FFFFFF">
                    +১ দিন যোগ
                  </Typography>
                </TouchableOpacity>
              </View>
            </Card>

            {/* Qada Items List */}
            <View style={styles.prayersList}>
              {qadaList.map((item) => {
                const count = qadaCounts[item.key] || 0;
                return (
                  <Card key={item.key} variant="outlined" style={styles.qadaCard}>
                    <View style={styles.qadaInfo}>
                      <Typography variant="title" weight="bold">{item.nameBn}</Typography>
                      <Typography variant="caption" color={theme.colors.textMuted}>
                        {item.rakats}
                      </Typography>
                    </View>

                    <View style={styles.counterControl}>
                      <TouchableOpacity
                        onPress={() => decQada(item.key)}
                        disabled={count <= 0}
                        style={[
                          styles.actionCircle,
                          {
                            borderColor: theme.colors.cardBorder,
                            opacity: count <= 0 ? 0.4 : 1,
                          },
                        ]}
                      >
                        <Minus color={theme.colors.text} size={16} />
                      </TouchableOpacity>

                      <View style={styles.qadaCountBox}>
                        <Typography variant="h3" weight="bold" color={theme.colors.primary}>
                          {toBengaliNumerals(count)}
                        </Typography>
                      </View>

                      <TouchableOpacity
                        onPress={() => incQada(item.key)}
                        style={[styles.actionCircle, { borderColor: theme.colors.cardBorder }]}
                      >
                        <Plus color={theme.colors.text} size={16} />
                      </TouchableOpacity>
                    </View>
                  </Card>
                );
              })}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  iconBtn: { padding: 8 },
  tabSwitcher: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  switchTab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: { padding: 16, paddingBottom: 40 },
  summaryCard: { padding: 16, borderRadius: 16, marginBottom: 16 },
  qadaSummaryCard: { padding: 16, borderRadius: 16, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  summaryTextCol: { flex: 1, marginRight: 12 },
  progressBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bulkBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  prayersList: { gap: 12 },
  prayerCard: { padding: 16, borderRadius: 16 },
  prayerRowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  statusChipRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qadaCard: {
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qadaInfo: { flex: 1 },
  counterControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qadaCountBox: {
    minWidth: 44,
    alignItems: 'center',
  },
});
