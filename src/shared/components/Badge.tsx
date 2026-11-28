import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from './Typography';

export interface BadgeProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'muted';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'primary',
  size = 'sm',
  icon,
}) => {
  const { theme } = useTheme();

  const getVariantStyles = (): { bg: string; text: string } => {
    switch (variant) {
      case 'secondary':
        return {
          bg: theme.isDark ? 'rgba(52, 211, 153, 0.12)' : 'rgba(5, 150, 105, 0.08)',
          text: theme.colors.secondary,
        };
      case 'accent':
        return {
          bg: theme.isDark ? 'rgba(229, 195, 120, 0.14)' : 'rgba(197, 160, 89, 0.12)',
          text: theme.colors.accent,
        };
      case 'success':
        return {
          bg: theme.isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.10)',
          text: theme.colors.success,
        };
      case 'warning':
        return {
          bg: theme.isDark ? 'rgba(245, 158, 11, 0.15)' : 'rgba(245, 158, 11, 0.10)',
          text: theme.colors.warning,
        };
      case 'muted':
        return {
          bg: theme.isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(100, 116, 139, 0.08)',
          text: theme.colors.textMuted,
        };
      case 'primary':
      default:
        return {
          bg: theme.isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(6, 95, 70, 0.08)',
          text: theme.colors.primary,
        };
    }
  };

  const { bg, text } = getVariantStyles();

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: bg,
          paddingVertical: size === 'sm' ? 3 : 6,
          paddingHorizontal: size === 'sm' ? 8 : 12,
          borderRadius: theme.borderRadius.full,
        },
      ]}
    >
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Typography
        variant={size === 'sm' ? 'caption' : 'bodySm'}
        weight="semibold"
        color={text}
      >
        {label}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  iconContainer: {
    marginRight: 4,
  },
});
