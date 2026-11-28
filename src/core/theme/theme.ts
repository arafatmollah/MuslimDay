import { Palette } from './colors';
import { Typography } from './typography';
import { Spacing, BorderRadius, Shadows } from './spacing';

export interface ThemeColors {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  accent: string;
  accentMuted: string;
  background: string;
  surface: string;
  surfaceSecondary: string;
  surfaceSubtle: string;
  card: string;
  cardBorder: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  border: string;
  borderSubtle: string;
  divider: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  prayerActive: string;
  prayerPassed: string;
  prayerUpcoming: string;
}

export interface AppTheme {
  isDark: boolean;
  colors: ThemeColors;
  typography: typeof Typography;
  spacing: typeof Spacing;
  borderRadius: typeof BorderRadius;
  shadows: typeof Shadows;
}

export const lightTheme: AppTheme = {
  isDark: false,
  colors: {
    primary: Palette.emerald[800],
    primaryLight: Palette.emerald[50],
    primaryDark: Palette.emerald[900],
    secondary: '#335C4E',
    accent: Palette.gold[500],
    accentMuted: Palette.gold[100],
    background: Palette.porcelain[100],
    surface: '#FFFFFF',
    surfaceSecondary: Palette.porcelain[200],
    surfaceSubtle: Palette.emerald[50],
    card: '#FFFFFF',
    cardBorder: Palette.porcelain[300],
    text: Palette.slate[900],
    textSecondary: Palette.slate[600],
    textMuted: Palette.slate[400],
    textInverse: '#FFFFFF',
    border: Palette.porcelain[300],
    borderSubtle: Palette.porcelain[200],
    divider: Palette.porcelain[200],
    success: Palette.status.success,
    warning: Palette.status.warning,
    danger: Palette.status.danger,
    info: Palette.status.info,
    prayerActive: Palette.emerald[800],
    prayerPassed: Palette.slate[400],
    prayerUpcoming: Palette.emerald[600],
  },
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
};

export const darkTheme: AppTheme = {
  isDark: true,
  colors: {
    primary: Palette.emerald[500],
    primaryLight: Palette.darkSurface.cardSubtle,
    primaryDark: Palette.emerald[400],
    secondary: Palette.emerald[300],
    accent: Palette.gold[400],
    accentMuted: '#241F16',
    background: Palette.darkSurface.background,
    surface: Palette.darkSurface.card,
    surfaceSecondary: Palette.darkSurface.cardSubtle,
    surfaceSubtle: Palette.darkSurface.elevated,
    card: Palette.darkSurface.card,
    cardBorder: Palette.darkSurface.cardBorder,
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    textInverse: Palette.slate[900],
    border: Palette.darkSurface.cardBorder,
    borderSubtle: '#151D1A',
    divider: '#18211E',
    success: Palette.status.success,
    warning: Palette.status.warning,
    danger: Palette.status.danger,
    info: Palette.status.info,
    prayerActive: Palette.emerald[500],
    prayerPassed: '#475569',
    prayerUpcoming: Palette.emerald[400],
  },
  typography: Typography,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadows: Shadows,
};
