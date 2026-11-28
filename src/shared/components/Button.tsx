import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  ActivityIndicator,
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@/core/theme/ThemeProvider';
import { Typography } from './Typography';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  disabled,
  style,
  ...props
}) => {
  const { theme } = useTheme();

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return {
          paddingVertical: theme.spacing.xs + 2,
          paddingHorizontal: theme.spacing.md,
        };
      case 'lg':
        return {
          paddingVertical: theme.spacing.md + 2,
          paddingHorizontal: theme.spacing.xl,
        };
      case 'md':
      default:
        return {
          paddingVertical: theme.spacing.sm + 4,
          paddingHorizontal: theme.spacing.base,
        };
    }
  };

  const getVariantStyles = (): ViewStyle => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: theme.isDark ? theme.colors.surfaceSubtle : theme.colors.surfaceSecondary,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: theme.colors.primary,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
        };
      case 'gold':
        return {
          backgroundColor: theme.colors.accent,
        };
      case 'primary':
      default:
        return {
          backgroundColor: theme.colors.primary,
        };
    }
  };

  const containerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.md,
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
    ...getPadding(),
    ...getVariantStyles(),
    ...(disabled || loading ? { opacity: 0.55 } : {}),
  };

  const getTextColor = (): string => {
    switch (variant) {
      case 'secondary':
        return theme.colors.text;
      case 'outline':
        return theme.colors.primary;
      case 'ghost':
        return theme.colors.primary;
      case 'gold':
        return '#FFFFFF';
      case 'primary':
      default:
        return '#FFFFFF';
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'sm':
        return 'bodySm' as const;
      case 'lg':
        return 'title' as const;
      case 'md':
      default:
        return 'body' as const;
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      style={[containerStyle, style as ViewStyle]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <View style={styles.contentRow}>
          {icon && iconPosition === 'left' && <View style={styles.iconLeft}>{icon}</View>}
          <Typography
            variant={getFontSize()}
            weight="semibold"
            color={getTextColor()}
          >
            {title}
          </Typography>
          {icon && iconPosition === 'right' && <View style={styles.iconRight}>{icon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});
