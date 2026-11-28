import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Moon,
  Sun,
  Sunrise,
  Sunset,
  Check,
  Plus,
  Minus,
  Sparkles,
  Share2,
  Calendar,
  Heart,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { FastingService } from '@/features/ramadan/services/fastingService';
import { RAMADAN_DUAS } from '@/features/ramadan/data/ramadanDuas';
import { useFastingStore } from '@/features/ramadan/stores/useFastingStore';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { toBengaliNumerals, getHijriDate } from '@/shared/utils/dateUtils';

export default function RamadanScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { location } = usePrayerStore();
  const {
    isFastingToday,
    qadaCount,
    completedQadaCount,
    loadFastingData,
    toggleFastingToday,
    incrementQada,
    decrementQada,
    markQadaCompleted,
  } = useFastingStore();

  const [times, setTimes] = useState(() =>
    FastingService.getTodaySehriAndIftar(location.latitude, location.longitude)
  );
  const [secondsLeft, setSecondsLeft] = useState(times.secondsLeft);
  const [activeTab, setActiveTab] = useState<'overview' | 'duas' | 'schedule'>('overview');

  const sunnahInfo = FastingService.checkSunnahFasting(new Date());
  const hijri = getHijriDate(new Date());

  useEffect(() => {
    loadFastingData();
  }, []);

  // 1-second countdown interval
  useEffect(() => {
    const timer = setInterval(() => {
      const updated = FastingService.getTodaySehriAndIftar(location.latitude, location.longitude);
      setTimes(updated);
      setSecondsLeft(updated.secondsLeft);
    }, 1000);
    return () => clearInterval(timer);
  }, [location]);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;
  const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
  const countdownFormatted = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  const countdownBn = `${toBengaliNumerals(pad(hours))}:${toBengaliNumerals(pad(minutes))}:${toBengaliNumerals(pad(seconds))}`;

  const schedule30 = FastingService.generateRamadanSchedule(location.latitude, location.longitude);

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>

        <View style={styles.headerTitleCenter}>
          <Typography variant="body" weight="bold">
            রমজান ও রোজা নির্দেশিকা
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary}>
            Ramadan & Fasting Hub • {location.city}
          </Typography>
        </View>

        <View style={{ width: 32 }} />
      </View>

      {/* Segments: Overview / Duas / 30-Day Schedule */}
      <View style={styles.segmentBar}>
        {[
          { id: 'overview', title: 'রোজার ড্যাশবোর্ড' },
          { id: 'duas', title: 'রমজানের দোয়া' },
          { id: 'schedule', title: '৩০ দিনের ক্যালেন্ডার' },
        ].map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              activeOpacity={0.8}
              onPress={() => setActiveTab(tab.id as any)}
              style={[
                styles.segmentTab,
                {
                  backgroundColor: isSelected
                    ? theme.colors.primary
                    : theme.isDark
                    ? '#1C2923'
                    : '#E8F5EE',
                },
              ]}
            >
              <Typography
                variant="caption"
                weight="bold"
                color={isSelected ? '#FFFFFF' : theme.colors.primary}
              >
                {tab.title}
              </Typography>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'overview' && (
          <View>
            {/* Hero Countdown Card */}
            <Card variant="accent" style={styles.heroCard}>
              <View style={styles.heroTop}>
                <View style={styles.heroBadge}>
                  <Typography variant="caption" weight="bold" color="#FFFFFF">
                    {times.targetName === 'sehri' ? 'সেহরি শেষ (SUHOOR)' : 'ইফতার (IFTAR)'}
                  </Typography>
                </View>
                <Typography variant="caption" color="rgba(255,255,255,0.85)">
                  {hijri.formattedBn}
                </Typography>
              </View>

              <View style={styles.timerCenter}>
                <Typography variant="caption" color="rgba(255,255,255,0.85)">
                  {times.targetNameBn}
                </Typography>
                <Typography variant="h1" color="#D4AF37" weight="bold" style={styles.timerDisplay}>
                  {countdownBn}
                </Typography>
                <Typography variant="caption" color="rgba(255,255,255,0.65)">
                  {countdownFormatted} (ঘণ্টা : মিনিট : সেকেন্ড)
                </Typography>
              </View>

              <View style={styles.timesStrip}>
                <View style={styles.timeBox}>
                  <Sunrise color="#D4AF37" size={20} />
                  <Typography variant="caption" color="rgba(255,255,255,0.8)" style={{ marginTop: 4 }}>
                    আজকের সেহরি শেষ
                  </Typography>
                  <Typography variant="body" color="#FFFFFF" weight="bold">
                    {times.sehriEndFormatted}
                  </Typography>
                </View>

                <View style={styles.vDivider} />

                <View style={styles.timeBox}>
                  <Sunset color="#EC4899" size={20} />
                  <Typography variant="caption" color="rgba(255,255,255,0.8)" style={{ marginTop: 4 }}>
                    আজকের ইফতার
                  </Typography>
                  <Typography variant="body" color="#FFFFFF" weight="bold">
                    {times.iftarFormatted}
                  </Typography>
                </View>
              </View>
            </Card>

            {/* Fasting Tracker Status Card */}
            <Card variant="outlined" style={styles.fastingActionCard}>
              <View style={styles.fastingActionRow}>
                <View style={{ flex: 1 }}>
                  <Typography variant="title" weight="bold">
                    {isFastingToday ? 'আলহামদুলিল্লাহ, আজ রোজা রেখেছেন!' : 'আজকে কি রোজা রেখেছেন?'}
                  </Typography>
                  <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 2 }}>
                    {isFastingToday ? 'আল্লাহ আপনার রোজা ও আমল কবুল করুন।' : 'আজকের রোজা ট্র্যাকিংয়ে সংরক্ষণ করুন।'}
                  </Typography>
                </View>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={toggleFastingToday}
                  style={[
                    styles.fastingToggleBtn,
                    {
                      backgroundColor: isFastingToday ? theme.colors.primary : 'transparent',
                      borderColor: isFastingToday ? theme.colors.primary : theme.colors.border,
                    },
                  ]}
                >
                  <Check color={isFastingToday ? '#FFFFFF' : theme.colors.textMuted} size={20} strokeWidth={3} />
                </TouchableOpacity>
              </View>
            </Card>

            {/* Sunnah Fasting Alert */}
            {sunnahInfo.isSunnah && (
              <Card variant="subtle" style={styles.sunnahCard}>
                <View style={styles.sunnahRow}>
                  <View style={[styles.iconCircle, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF7E7' }]}>
                    <Sparkles color={theme.colors.accent} size={20} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Typography variant="body" weight="bold" color={theme.colors.accent}>
                      আজকের সুন্নাত রোজা
                    </Typography>
                    <Typography variant="bodySm" color={theme.colors.text}>
                      {sunnahInfo.reasonBn}
                    </Typography>
                    <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 2 }}>
                      নবীজী ﷺ নিয়মিত সোম ও বৃহস্পতিবার এবং চন্দ্রমাসের ১৩, ১৪ ও ১৫ তারিখে রোজা রাখতেন।
                    </Typography>
                  </View>
                </View>
              </Card>
            )}

            {/* Qada / Missed Fasts Tracker */}
            <Card variant="outlined" style={styles.qadaCard}>
              <View style={styles.qadaHeader}>
                <View>
                  <Typography variant="title" weight="bold">
                    ক্বাযা রোজা ট্র্যাকার (Qada Tracker)
                  </Typography>
                  <Typography variant="caption" color={theme.colors.textSecondary}>
                    অতীতের কাজা রোজা হিসাব ও আদায়
                  </Typography>
                </View>
                <Badge
                  label={`${toBengaliNumerals(qadaCount)} বাকি`}
                  variant={qadaCount > 0 ? 'warning' : 'success'}
                />
              </View>

              <View style={styles.qadaControls}>
                <View style={styles.counterGroup}>
                  <TouchableOpacity
                    onPress={decrementQada}
                    style={[styles.stepBtn, { backgroundColor: theme.colors.surfaceSubtle }]}
                  >
                    <Minus color={theme.colors.text} size={18} />
                  </TouchableOpacity>
                  <Typography variant="h2" weight="bold" style={styles.qadaDisplay}>
                    {toBengaliNumerals(qadaCount)}
                  </Typography>
                  <TouchableOpacity
                    onPress={incrementQada}
                    style={[styles.stepBtn, { backgroundColor: theme.colors.surfaceSubtle }]}
                  >
                    <Plus color={theme.colors.text} size={18} />
                  </TouchableOpacity>
                </View>

                {qadaCount > 0 && (
                  <Button
                    title="১টি কাজা সম্পন্ন করেছি"
                    variant="primary"
                    size="sm"
                    onPress={markQadaCompleted}
                    style={{ alignSelf: 'center', marginTop: 12 }}
                  />
                )}

                {completedQadaCount > 0 && (
                  <Typography variant="caption" color={theme.colors.success} align="center" style={{ marginTop: 8 }}>
                    ✓ মোট {toBengaliNumerals(completedQadaCount)}টি কাজা রোজা আদায় সম্পন্ন হয়েছে
                  </Typography>
                )}
              </View>
            </Card>
          </View>
        )}

        {/* Tab 2: Duas */}
        {activeTab === 'duas' && (
          <View>
            {RAMADAN_DUAS.map((dua) => (
              <Card key={dua.id} variant="outlined" style={styles.duaCard}>
                <View style={styles.duaHeader}>
                  <Badge label={dua.titleBn} variant="accent" />
                  <TouchableOpacity
                    onPress={() =>
                      Share.share({
                        message: `${dua.arabic}\n\n"${dua.bengali}"\n\n[${dua.source}]\nShared via NoorDaily`,
                      })
                    }
                  >
                    <Share2 color={theme.colors.textMuted} size={18} />
                  </TouchableOpacity>
                </View>

                <Typography variant="arabicVerse" style={styles.duaArabic}>
                  {dua.arabic}
                </Typography>

                <Typography variant="bodySm" color={theme.colors.textSecondary} style={styles.duaTranslit}>
                  {dua.transliteration}
                </Typography>

                <Typography variant="body" weight="medium" style={styles.duaBengali}>
                  "{dua.bengali}"
                </Typography>

                <Typography variant="caption" color={theme.colors.textMuted} style={styles.duaSource}>
                  উৎস: {dua.source}
                </Typography>
              </Card>
            ))}
          </View>
        )}

        {/* Tab 3: 30-Day Calendar */}
        {activeTab === 'schedule' && (
          <View>
            <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginBottom: 12 }}>
              * স্থানীয় চাঁদ দেখা সাপেক্ষে সেহরি ও ইফতারের সময়সূচি। হিসাবের স্থান: {location.city}।
            </Typography>

            {schedule30.map((item) => (
              <Card
                key={item.dayNumber}
                variant={item.isToday ? 'accent' : 'outlined'}
                style={[styles.scheduleRowCard, item.isToday && { backgroundColor: theme.colors.primary }]}
              >
                <View style={styles.scheduleRow}>
                  <View style={styles.dayCol}>
                    <Typography
                      variant="bodySm"
                      weight="bold"
                      color={item.isToday ? '#FFFFFF' : theme.colors.text}
                    >
                      রমজান {toBengaliNumerals(item.dayNumber)}
                    </Typography>
                    <Typography
                      variant="caption"
                      color={item.isToday ? 'rgba(255,255,255,0.85)' : theme.colors.textMuted}
                    >
                      {item.date}
                    </Typography>
                  </View>

                  <View style={styles.timeBadgeCol}>
                    <Typography
                      variant="caption"
                      color={item.isToday ? 'rgba(255,255,255,0.85)' : theme.colors.textSecondary}
                    >
                      সেহরি শেষ
                    </Typography>
                    <Typography
                      variant="bodySm"
                      weight="bold"
                      color={item.isToday ? '#FFFFFF' : theme.colors.text}
                    >
                      {item.sehriEndFormatted}
                    </Typography>
                  </View>

                  <View style={styles.timeBadgeCol}>
                    <Typography
                      variant="caption"
                      color={item.isToday ? 'rgba(255,255,255,0.85)' : theme.colors.textSecondary}
                    >
                      ইফতার
                    </Typography>
                    <Typography
                      variant="bodySm"
                      weight="bold"
                      color={item.isToday ? '#D4AF37' : theme.colors.primary}
                    >
                      {item.iftarFormatted}
                    </Typography>
                  </View>
                </View>
              </Card>
            ))}
          </View>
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
  backBtn: { padding: 4 },
  headerTitleCenter: { alignItems: 'center' },
  segmentBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  segmentTab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  heroCard: {
    padding: 20,
    marginBottom: 16,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  timerCenter: {
    alignItems: 'center',
    marginVertical: 16,
  },
  timerDisplay: {
    fontSize: 36,
    lineHeight: 44,
    marginVertical: 4,
    letterSpacing: 1,
  },
  timesStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  timeBox: {
    flex: 1,
    alignItems: 'center',
  },
  vDivider: {
    width: 1,
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  fastingActionCard: {
    padding: 18,
    marginBottom: 14,
  },
  fastingActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fastingToggleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  sunnahCard: {
    padding: 16,
    marginBottom: 14,
  },
  sunnahRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qadaCard: {
    padding: 18,
    marginBottom: 16,
  },
  qadaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  qadaControls: {
    alignItems: 'center',
  },
  counterGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginVertical: 8,
  },
  stepBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qadaDisplay: {
    minWidth: 44,
    textAlign: 'center',
  },
  duaCard: {
    padding: 18,
    marginBottom: 14,
  },
  duaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  duaArabic: {
    marginVertical: 10,
    lineHeight: 38,
  },
  duaTranslit: {
    fontStyle: 'italic',
    marginBottom: 6,
  },
  duaBengali: {
    lineHeight: 22,
    marginBottom: 8,
  },
  duaSource: {
    marginTop: 4,
  },
  scheduleRowCard: {
    padding: 12,
    marginBottom: 8,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayCol: {
    flex: 1.2,
  },
  timeBadgeCol: {
    flex: 1,
    alignItems: 'center',
  },
});
