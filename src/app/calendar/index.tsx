import React, { useState } from 'react';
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
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Sparkles,
  Sliders,
  Check,
} from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { CalendarService } from '@/features/calendar/services/calendarService';
import { DualCalendarDay, IslamicEvent } from '@/features/calendar/types/calendar';
import { toBengaliNumerals, getHijriDate } from '@/shared/utils/dateUtils';

const MONTH_NAMES_BN = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

const WEEKDAYS_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

export default function IslamicCalendarScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const now = new Date();
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [hijriAdjustment, setHijriAdjustment] = useState(0);
  const [showAdjustmentPicker, setShowAdjustmentPicker] = useState(false);

  const days = CalendarService.getMonthDays(currentYear, currentMonth, hijriAdjustment);
  const [selectedDay, setSelectedDay] = useState<DualCalendarDay>(() => {
    return days.find((d) => d.isToday) || days[0];
  });

  const allEvents = CalendarService.getAllEvents();

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Top Header */}
      <View style={[styles.header, { backgroundColor: theme.colors.card, borderBottomColor: theme.colors.cardBorder }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <ArrowLeft color={theme.colors.text} size={22} />
        </TouchableOpacity>

        <View style={styles.titleCenter}>
          <Typography variant="body" weight="bold">
            ইসলামিক ও হিজরি ক্যালেন্ডার
          </Typography>
          <Typography variant="caption" color={theme.colors.textSecondary}>
            Dual Islamic & Gregorian Calendar
          </Typography>
        </View>

        {/* Hijri Adjustment Trigger */}
        <TouchableOpacity
          onPress={() => setShowAdjustmentPicker(!showAdjustmentPicker)}
          style={[
            styles.adjustmentBtn,
            { backgroundColor: theme.isDark ? '#1C2923' : '#E8F5EE' },
          ]}
        >
          <Typography variant="caption" weight="bold" color={theme.colors.primary}>
            {hijriAdjustment > 0 ? `+${hijriAdjustment}` : hijriAdjustment} দিন
          </Typography>
        </TouchableOpacity>
      </View>

      {/* Hijri Adjustment Selector Dropdown */}
      {showAdjustmentPicker && (
        <View style={[styles.adjustmentBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.cardBorder }]}>
          <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginBottom: 6 }}>
            চাঁদ দেখার তারতম্য অনুযায়ী হিজরি তারিখ সমন্বয় করুন:
          </Typography>
          <View style={styles.adjustmentRow}>
            {[-2, -1, 0, 1, 2].map((adj) => {
              const isSelected = hijriAdjustment === adj;
              return (
                <TouchableOpacity
                  key={adj}
                  onPress={() => {
                    setHijriAdjustment(adj);
                    setShowAdjustmentPicker(false);
                  }}
                  style={[
                    styles.adjOption,
                    {
                      backgroundColor: isSelected ? theme.colors.primary : 'rgba(0,0,0,0.05)',
                    },
                  ]}
                >
                  <Typography
                    variant="caption"
                    weight="bold"
                    color={isSelected ? '#FFFFFF' : theme.colors.text}
                  >
                    {adj > 0 ? `+${adj}` : adj} দিন
                  </Typography>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.content}>
        {/* Month Navigation */}
        <Card variant="outlined" style={styles.monthCard}>
          <View style={styles.monthNavRow}>
            <TouchableOpacity onPress={handlePrevMonth} style={styles.navArrow}>
              <ChevronLeft color={theme.colors.text} size={22} />
            </TouchableOpacity>

            <View style={{ alignItems: 'center' }}>
              <Typography variant="title" weight="bold">
                {MONTH_NAMES_BN[currentMonth]} {toBengaliNumerals(currentYear)}
              </Typography>
              <Typography variant="caption" color={theme.colors.primary} weight="semibold">
                {days.find((d) => d.isCurrentMonth)?.hijriMonthNameBn} -{' '}
                {days.find((d) => d.isCurrentMonth)?.hijriYear} হিজরি
              </Typography>
            </View>

            <TouchableOpacity onPress={handleNextMonth} style={styles.navArrow}>
              <ChevronRight color={theme.colors.text} size={22} />
            </TouchableOpacity>
          </View>

          {/* Weekday Labels */}
          <View style={styles.weekdaysRow}>
            {WEEKDAYS_BN.map((wd, idx) => (
              <View key={wd} style={styles.weekdayCell}>
                <Typography
                  variant="caption"
                  weight="semibold"
                  color={idx === 5 ? theme.colors.primary : theme.colors.textMuted} // Friday highlight
                >
                  {wd}
                </Typography>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          <View style={styles.grid}>
            {days.map((day, index) => {
              const isSelected = selectedDay.gregorianDateString === day.gregorianDateString;
              const hasEvents = day.events.length > 0;

              return (
                <TouchableOpacity
                  key={index}
                  activeOpacity={0.7}
                  onPress={() => setSelectedDay(day)}
                  style={[
                    styles.dayCell,
                    isSelected && {
                      backgroundColor: theme.colors.primary,
                      borderRadius: 10,
                    },
                    day.isToday && !isSelected && {
                      borderColor: theme.colors.accent,
                      borderWidth: 1.5,
                      borderRadius: 10,
                    },
                  ]}
                >
                  <Typography
                    variant="bodySm"
                    weight={isSelected || day.isToday ? 'bold' : 'medium'}
                    color={
                      isSelected
                        ? '#FFFFFF'
                        : day.isCurrentMonth
                        ? theme.colors.text
                        : theme.colors.textMuted
                    }
                  >
                    {day.dayNumber}
                  </Typography>

                  <Typography
                    variant="caption"
                    color={
                      isSelected
                        ? 'rgba(255,255,255,0.85)'
                        : day.isCurrentMonth
                        ? theme.colors.accent
                        : 'rgba(0,0,0,0.2)'
                    }
                    style={styles.hijriDayNum}
                  >
                    {toBengaliNumerals(day.hijriDay)}
                  </Typography>

                  {/* Indicator Dots */}
                  <View style={styles.indicatorRow}>
                    {day.isSunnahFast && (
                      <View
                        style={[
                          styles.dot,
                          { backgroundColor: isSelected ? '#FFFFFF' : theme.colors.success },
                        ]}
                      />
                    )}
                    {hasEvents && (
                      <View
                        style={[
                          styles.dot,
                          { backgroundColor: isSelected ? '#D4AF37' : theme.colors.accent },
                        ]}
                      />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        {/* Selected Day Details Card */}
        <Card variant="accent" style={styles.selectedDayCard}>
          <View style={styles.selectedDayHeader}>
            <View>
              <Typography variant="h3" color="#FFFFFF" weight="bold">
                {toBengaliNumerals(selectedDay.hijriDay)} {selectedDay.hijriMonthNameBn}{' '}
                {toBengaliNumerals(selectedDay.hijriYear)} হিজরি
              </Typography>
              <Typography variant="bodySm" color="rgba(255,255,255,0.9)">
                {selectedDay.gregorianDate.toLocaleDateString('bn-BD', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </Typography>
            </View>
            {selectedDay.isToday && (
              <Badge label="আজকের দিন" variant="accent" size="sm" />
            )}
          </View>

          {/* Events on Selected Day */}
          {selectedDay.events.length > 0 && (
            <View style={styles.selectedEventsBox}>
              {selectedDay.events.map((e) => (
                <View key={e.id} style={styles.eventItem}>
                  <Sparkles color="#D4AF37" size={16} />
                  <Typography variant="bodySm" color="#FFFFFF" weight="bold" style={{ marginLeft: 6 }}>
                    {e.nameBn}
                  </Typography>
                </View>
              ))}
            </View>
          )}

          {selectedDay.isSunnahFast && (
            <Typography variant="caption" color="rgba(255,255,255,0.85)" style={{ marginTop: 6 }}>
              ✓ সুন্নাত বা নফল রোজার বরকতময় দিন
            </Typography>
          )}
        </Card>

        {/* Key Islamic Events List */}
        <Typography variant="title" weight="bold" style={styles.sectionTitle}>
          বাৎসরিক গুরুত্বপূর্ণ ইসলামিক দিনসমূহ
        </Typography>

        {allEvents.map((event) => (
          <Card key={event.id} variant="outlined" style={styles.eventCard}>
            <View style={styles.eventCardRow}>
              <View style={[styles.eventIconCircle, { backgroundColor: theme.isDark ? '#2D2817' : '#FDF7E7' }]}>
                <Sparkles color={theme.colors.accent} size={18} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Typography variant="body" weight="bold">
                    {event.nameBn}
                  </Typography>
                  <Typography variant="caption" color={theme.colors.primary} weight="semibold">
                    {toBengaliNumerals(event.hijriDay)}/{toBengaliNumerals(event.hijriMonth)}
                  </Typography>
                </View>
                <Typography variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 2 }}>
                  {event.descriptionBn}
                </Typography>
              </View>
            </View>
          </Card>
        ))}

        <Typography variant="caption" color={theme.colors.textMuted} align="center" style={styles.disclaimer}>
          * গণনাকৃত হিজরি তারিখ স্থানীয় চাঁদ দেখার ওপর ভিত্তি করে ১-২ দিন কম বা বেশি হতে পারে।
        </Typography>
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
  titleCenter: { alignItems: 'center' },
  adjustmentBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  adjustmentBox: {
    padding: 14,
    borderBottomWidth: 1,
  },
  adjustmentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  adjOption: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  monthCard: {
    padding: 16,
    marginBottom: 16,
  },
  monthNavRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  navArrow: {
    padding: 6,
  },
  weekdaysRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  weekdayCell: {
    flex: 1,
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  hijriDayNum: {
    fontSize: 9,
    lineHeight: 11,
    marginTop: 1,
  },
  indicatorRow: {
    flexDirection: 'row',
    gap: 3,
    marginTop: 2,
    height: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  selectedDayCard: {
    padding: 18,
    marginBottom: 20,
  },
  selectedDayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedEventsBox: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  eventCard: {
    padding: 14,
    marginBottom: 10,
  },
  eventCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  eventIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disclaimer: {
    marginTop: 14,
    paddingHorizontal: 20,
  },
});
