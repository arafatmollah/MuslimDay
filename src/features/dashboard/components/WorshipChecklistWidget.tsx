import React, { useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Check, CheckSquare2, Square } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';
import { ProgressBar } from '@/shared/components/ProgressBar';
import { Badge } from '@/shared/components/Badge';
import { useWorshipStore } from '@/features/tracker/stores/useWorshipStore';
import { toBengaliNumerals } from '@/shared/utils/dateUtils';

export const WorshipChecklistWidget: React.FC = () => {
  const { theme } = useTheme();
  const { items, loadTodayChecklist, toggleItem, getCompletionStats } = useWorshipStore();

  useEffect(() => {
    loadTodayChecklist();
  }, []);

  const stats = getCompletionStats();

  return (
    <View style={styles.container}>
      <Card variant="outlined" style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Typography variant="title" weight="bold">
              দৈনিক আমল চেকলিস্ট
            </Typography>
            <Typography variant="caption" color={theme.colors.textSecondary}>
              Daily Worship Checklist • {toBengaliNumerals(stats.completed)}/{toBengaliNumerals(stats.total)} সম্পন্ন
            </Typography>
          </View>
          <Badge
            label={`${stats.percentage}% Done`}
            variant={stats.percentage >= 80 ? 'success' : 'accent'}
          />
        </View>

        {/* Progress Bar */}
        <ProgressBar
          progress={stats.total > 0 ? stats.completed / stats.total : 0}
          height={6}
          color={theme.colors.primary}
          style={styles.progressBar}
        />

        {/* Items List */}
        <View style={styles.checklist}>
          {items.slice(0, 6).map((item) => {
            const isCompleted = item.completed === 1;
            return (
              <TouchableOpacity
                key={item.item_key}
                activeOpacity={0.7}
                onPress={() => toggleItem(item.item_key, !isCompleted)}
                style={styles.itemRow}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: isCompleted ? theme.colors.primary : 'transparent',
                      borderColor: isCompleted ? theme.colors.primary : theme.colors.cardBorder,
                    },
                  ]}
                >
                  {isCompleted && <Check color="#FFFFFF" size={12} strokeWidth={3} />}
                </View>

                <Typography
                  variant="bodySm"
                  weight={isCompleted ? 'normal' : 'medium'}
                  color={isCompleted ? theme.colors.textMuted : theme.colors.text}
                  style={[
                    styles.itemTitle,
                    isCompleted && styles.completedText,
                  ]}
                >
                  {item.title}
                </Typography>
              </TouchableOpacity>
            );
          })}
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
    padding: 18,
    borderRadius: 22,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressBar: {
    marginVertical: 10,
    borderRadius: 9999,
  },
  checklist: {
    marginTop: 6,
    gap: 8,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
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
  itemTitle: {
    flex: 1,
    lineHeight: 20,
  },
  completedText: {
    textDecorationLine: 'line-through',
  },
});
