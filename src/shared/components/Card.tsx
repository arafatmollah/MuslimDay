import React from 'react';
import { View, ViewProps, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/core/theme/ThemeProvider';

export interface CardProps extends ViewProps {
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'subtle' | 'accent';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  onPress,
  variant = 'outlined',
  padding = 'md',
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const getPaddingStyle = () => {
    switch (padding) {
      case 'none':
        return 0;
      case 'sm':
        return theme.spacing.sm;
      case 'lg':
        return theme.spacing.xl;
      case 'md':
      default:
        return theme.spacing.base;
    }
  };

  const getVariantStyle = () => {
    switch (variant) {
      case 'elevated':
        return {
          backgroundColor: theme.colors.card,
          ...theme.shadows.md,
          borderColor: theme.colors.cardBorder,
          borderWidth: 0.8,
        };
      case 'subtle':
        return {
          backgroundColor: theme.colors.surfaceSubtle,
          borderColor: theme.colors.borderSubtle,
          borderWidth: 0.8,
        };
      case 'accent':
        return {
          backgroundColor: theme.isDark ? '#064E3B' : theme.colors.primary,
          borderColor: theme.isDark ? '#0F766E' : theme.colors.primaryDark,
          borderWidth: 0.8,
        };
      case 'outlined':
      default:
        return {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.cardBorder,
          borderWidth: 0.8,
          ...theme.shadows.sm,
        };
    }
  };

  const containerStyle = [
    {
      borderRadius: 22,
      padding: getPaddingStyle(),
      overflow: 'hidden' as const,
    },
    getVariantStyle(),
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.75}
        onPress={onPress}
        style={containerStyle}
        {...props}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={containerStyle} {...props}>
      {children}
    </View>
  );
};
