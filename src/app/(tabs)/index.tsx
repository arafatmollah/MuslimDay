import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '@/core/theme/ThemeProvider';
import { useSettingsStore } from '@/core/storage/settingsStore';
import { useDashboardStore } from '@/features/dashboard/stores/useDashboardStore';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';
import { useWorshipStore } from '@/features/tracker/stores/useWorshipStore';

import { DashboardHeader } from '@/features/dashboard/components/DashboardHeader';
import { PrayerHeroWidget } from '@/features/dashboard/components/PrayerHeroWidget';
import { PrayerStripWidget } from '@/features/dashboard/components/PrayerStripWidget';
import { QuickActionsWidget } from '@/features/dashboard/components/QuickActionsWidget';
import { DailyVerseWidget } from '@/features/dashboard/components/DailyVerseWidget';
import { DailyHadithWidget } from '@/features/dashboard/components/DailyHadithWidget';
import { DailyReminderWidget } from '@/features/dashboard/components/DailyReminderWidget';
import { WorshipChecklistWidget } from '@/features/dashboard/components/WorshipChecklistWidget';

export default function HomeDashboardScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const { isInitialized, onboardingCompleted } = useSettingsStore();
  const { widgets, loadWidgets } = useDashboardStore();
  const { recalculate, loadTodayLogs } = usePrayerStore();
  const { loadTodayChecklist } = useWorshipStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (isInitialized && !onboardingCompleted) {
      router.replace('/onboarding');
    }
  }, [isInitialized, onboardingCompleted]);

  useEffect(() => {
    loadWidgets();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      recalculate();
      await Promise.all([loadTodayLogs(), loadTodayChecklist(), loadWidgets()]);
    } finally {
      setRefreshing(false);
    }
  }, []);

  const renderWidget = (id: string) => {
    switch (id) {
      case 'prayer_hero':
        return <PrayerHeroWidget key={id} />;
      case 'prayer_strip':
        return <PrayerStripWidget key={id} />;
      case 'quick_actions':
        return <QuickActionsWidget key={id} />;
      case 'daily_verse':
        return <DailyVerseWidget key={id} />;
      case 'daily_hadith':
        return <DailyHadithWidget key={id} />;
      case 'worship_checklist':
        return <WorshipChecklistWidget key={id} />;
      case 'daily_reminder':
        return <DailyReminderWidget key={id} />;
      default:
        return null;
    }
  };

  const enabledWidgets = widgets
    .filter((w) => w.enabled === 1)
    .sort((a, b) => a.sort_order - b.sort_order);

  return (
    <SafeAreaView edges={['top']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      >
        <DashboardHeader />
        {enabledWidgets.map((w) => renderWidget(w.id))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
});
