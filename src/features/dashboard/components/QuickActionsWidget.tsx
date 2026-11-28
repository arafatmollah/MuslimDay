import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, HeartHandshake, Disc, Compass } from 'lucide-react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from '@/shared/components/Typography';
import { Card } from '@/shared/components/Card';

export const QuickActionsWidget: React.FC = () => {
  const router = useRouter();
  const { theme } = useTheme();

  const actions = [
    {
      id: 'quran',
      title: 'Quran',
      titleBn: 'কুরআন',
      icon: <BookOpen color={theme.colors.primary} size={20} />,
      route: '/quran',
      bg: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)',
    },
    {
      id: 'dua',
      title: 'Dua',
      titleBn: 'দোয়া',
      icon: <HeartHandshake color={theme.colors.secondary} size={20} />,
      route: '/duas',
      bg: theme.isDark ? 'rgba(52, 211, 153, 0.12)' : 'rgba(5, 150, 105, 0.08)',
    },
    {
      id: 'tasbeeh',
      title: 'Tasbeeh',
      titleBn: 'তাসবীহ',
      icon: <Disc color={theme.colors.accent} size={20} />,
      route: '/tasbeeh',
      bg: theme.isDark ? 'rgba(229, 195, 120, 0.14)' : 'rgba(197, 160, 89, 0.12)',
    },
    {
      id: 'qibla',
      title: 'Qibla',
      titleBn: 'ক্বিবলা',
      icon: <Compass color={theme.colors.primary} size={20} />,
      route: '/qibla',
      bg: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {actions.map((act) => (
          <TouchableOpacity
            key={act.id}
            activeOpacity={0.7}
            onPress={() => router.push(act.route as any)}
            style={[
              styles.actionItem,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.cardBorder,
              },
            ]}
          >
            <View style={[styles.iconWrapper, { backgroundColor: act.bg }]}>
              {act.icon}
            </View>
            <Typography variant="bodySm" weight="bold" style={styles.titleBn}>
              {act.titleBn}
            </Typography>
            <Typography variant="caption" color={theme.colors.textMuted} style={styles.titleEn}>
              {act.title}
            </Typography>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  actionItem: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 20,
    borderWidth: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  titleBn: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 1,
  },
  titleEn: {
    fontSize: 10,
    letterSpacing: 0.2,
  },
});
