import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet, TextStyle } from 'react-native';
import { useTheme } from '@/core/theme/ThemeProvider';

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'title'
  | 'subtitle'
  | 'body'
  | 'bodySm'
  | 'caption'
  | 'arabic'
  | 'arabicVerse';

export interface TypographyProps extends RNTextProps {
  variant?: TypographyVariant;
  color?: string;
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  align?: 'auto' | 'left' | 'right' | 'center' | 'justify';
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color,
  weight,
  align,
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const getVariantStyle = (): TextStyle => {
    switch (variant) {
      case 'h1':
        return {
          fontSize: theme.typography.fontSize['3xl'],
          lineHeight: theme.typography.lineHeight['3xl'],
          fontWeight: weight || theme.typography.fontWeight.bold,
          color: color || theme.colors.text,
        };
      case 'h2':
        return {
          fontSize: theme.typography.fontSize['2xl'],
          lineHeight: theme.typography.lineHeight['2xl'],
          fontWeight: weight || theme.typography.fontWeight.bold,
          color: color || theme.colors.text,
        };
      case 'h3':
        return {
          fontSize: theme.typography.fontSize.xl,
          lineHeight: theme.typography.lineHeight.xl,
          fontWeight: weight || theme.typography.fontWeight.semibold,
          color: color || theme.colors.text,
        };
      case 'title':
        return {
          fontSize: theme.typography.fontSize.lg,
          lineHeight: theme.typography.lineHeight.lg,
          fontWeight: weight || theme.typography.fontWeight.semibold,
          color: color || theme.colors.text,
        };
      case 'subtitle':
        return {
          fontSize: theme.typography.fontSize.base,
          lineHeight: theme.typography.lineHeight.base,
          fontWeight: weight || theme.typography.fontWeight.medium,
          color: color || theme.colors.textSecondary,
        };
      case 'body':
        return {
          fontSize: theme.typography.fontSize.base,
          lineHeight: theme.typography.lineHeight.base,
          fontWeight: weight || theme.typography.fontWeight.normal,
          color: color || theme.colors.text,
        };
      case 'bodySm':
        return {
          fontSize: theme.typography.fontSize.sm,
          lineHeight: theme.typography.lineHeight.sm,
          fontWeight: weight || theme.typography.fontWeight.normal,
          color: color || theme.colors.textSecondary,
        };
      case 'caption':
        return {
          fontSize: theme.typography.fontSize.xs,
          lineHeight: theme.typography.lineHeight.xs,
          fontWeight: weight || theme.typography.fontWeight.medium,
          color: color || theme.colors.textMuted,
        };
      case 'arabic':
        return {
          fontSize: theme.typography.fontSize.arabicSurah,
          lineHeight: theme.typography.lineHeight.arabic,
          fontFamily: theme.typography.fontFamily.arabic,
          color: color || theme.colors.text,
          textAlign: align || 'right',
        };
      case 'arabicVerse':
        return {
          fontSize: theme.typography.fontSize.arabicVerse,
          lineHeight: theme.typography.lineHeight.arabic,
          fontFamily: theme.typography.fontFamily.arabic,
          color: color || theme.colors.text,
          textAlign: align || 'right',
        };
      default:
        return {};
    }
  };

  return (
    <RNText
      style={[
        getVariantStyle(),
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};
