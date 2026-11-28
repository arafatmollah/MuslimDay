import { Platform } from 'react-native';

export const Typography = {
  fontFamily: {
    regular: Platform.select({ ios: 'System', android: 'Roboto', default: 'sans-serif' }),
    medium: Platform.select({ ios: 'System', android: 'Roboto-Medium', default: 'sans-serif' }),
    semibold: Platform.select({ ios: 'System', android: 'Roboto-Medium', default: 'sans-serif' }),
    bold: Platform.select({ ios: 'System', android: 'Roboto-Bold', default: 'sans-serif' }),
    arabic: Platform.select({ ios: 'Geeza Pro', android: 'serif', default: 'serif' }),
  },
  fontSize: {
    xs: 11,
    sm: 13,
    base: 15,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    arabicVerse: 26,
    arabicSurah: 28,
  },
  lineHeight: {
    xs: 16,
    sm: 18,
    base: 22,
    md: 24,
    lg: 26,
    xl: 28,
    '2xl': 32,
    '3xl': 38,
    '4xl': 44,
    arabic: 44,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    heavy: '800' as const,
  },
};
