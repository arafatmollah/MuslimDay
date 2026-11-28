import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Check, Circle } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { Badge } from '@/shared/components/Badge';
import { usePrayerStore } from '@/features/prayer/stores/usePrayerStore';

export const PrayerStripWidget: React.FC = () => {
  const { theme } = useTheme();
  const { schedule, prayerLogs, updatePrayerStatus } = usePrayerStore();

  if (!schedule) return null;

  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Typography variant="title" weight="bold">
          আজকের নামাজের ওয়াক্ত
        </Typography>
        <Badge label="৫ ওয়াক্ত" variant="primary" size="sm" />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollList}
      >
        {schedule.items.map((item) => {
          const isCurrent = item.isCurrent;
          const isNext = item.isNext;
          const status = prayerLogs[item.id];
          const isPrayed = status === 'on_time' || status === 'jamaah';

          const handleTogglePrayed = () => {
            if (item.id === 'sunrise') return;
            if (isPrayed) {
              updatePrayerStatus(item.id, 'missed');
            } else {
              updatePrayerStatus(item.id, 'on_time');
            }
          };

          return (
            <Card
              key={item.id}
              variant={isCurrent ? 'accent' : 'outlined'}
              onPress={handleTogglePrayed}
              style={[
                styles.itemCard,
                isCurrent && {
                  backgroundColor: theme.isDark ? '#064E3B' : theme.colors.primary,
                  borderColor: theme.isDark ? '#10B981' : theme.colors.primaryDark,
                },
                isNext && !isCurrent && {
                  borderColor: theme.colors.accent,
                  borderWidth: 1.2,
                },
              ]}
            >
              <View style={styles.itemTop}>
                <Typography
                  variant="caption"
                  weight="bold"
                  color={isCurrent ? 'rgba(255,255,255,0.85)' : theme.colors.textMuted}
                  style={styles.waqtTag}
                >
                  {item.name.toUpperCase()}
                </Typography>
                {item.id !== 'sunrise' && (
                  <View
                    style={[
                      styles.checkCircle,
                      {
                        backgroundColor: isPrayed
                          ? isCurrent
                            ? '#FFFFFF'
                            : theme.colors.primary
                          : 'transparent',
                        borderColor: isCurrent
                          ? 'rgba(255,255,255,0.7)'
                          : isPrayed
                          ? theme.colors.primary
                          : theme.colors.cardBorder,
                      },
                    ]}
                  >
                    {isPrayed && (
                      <Check
                        color={isCurrent ? theme.colors.primary : '#FFFFFF'}
                        size={11}
                        strokeWidth={3}
                      />
                    )}
                  </View>
                )}
              </View>

              <Typography
                variant="body"
                weight="bold"
                color={isCurrent ? '#FFFFFF' : theme.colors.text}
                style={styles.nameBn}
              >
                {item.nameBn}
              </Typography>

              <Typography
                variant="caption"
                weight="bold"
                color={isCurrent ? '#E5C378' : theme.colors.textSecondary}
                style={styles.timeText}
              >
                {item.formattedTime}
              </Typography>

              {isCurrent && (
                <View style={styles.nowPill}>
                  <Typography variant="caption" weight="bold" color="#FFFFFF" style={{ fontSize: 9 }}>
                    চলতি ওয়াক্ত
                  </Typography>
                </View>
              )}
            </Card>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  scrollList: {
    paddingHorizontal: 20,
    gap: 10,
  },
  itemCard: {
    width: 114,
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  itemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 8,
  },
  waqtTag: {
    fontSize: 9.5,
    letterSpacing: 0.5,
  },
  checkCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameBn: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 2,
  },
  timeText: {
    letterSpacing: 0.2,
  },
  nowPill: {
    marginTop: 6,
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 9999,
  },
});
