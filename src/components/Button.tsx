import * as Haptics from 'expo-haptics';
import { ActivityIndicator, Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { AppText } from '@/components/AppText';
import { Colors, Radius, Shadows, Spacing } from '@/constants/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'sage';
type Size = 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  haptic?: boolean;
  style?: ViewStyle;
  full?: boolean;
}

const BG: Record<Variant, string> = {
  primary: Colors.primary,
  secondary: Colors.surface,
  ghost: 'transparent',
  sage: Colors.sage,
};

const FG: Record<Variant, string> = {
  primary: Colors.textOnPrimary,
  secondary: Colors.text,
  ghost: Colors.textSecondary,
  sage: Colors.white,
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled,
  loading,
  haptic = true,
  style,
  full,
}: ButtonProps) {
  const handlePress = () => {
    if (disabled || loading) return;
    if (haptic) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        size === 'lg' ? styles.lg : styles.md,
        { backgroundColor: BG[variant] },
        variant === 'secondary' && styles.bordered,
        variant === 'primary' && Shadows.soft,
        full && styles.full,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={FG[variant]} />
      ) : (
        <View style={styles.row}>
          {icon}
          <AppText variant="label" weight="bold" color={FG[variant]} style={size === 'lg' && styles.lgText}>
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' },
  md: { paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl },
  lg: { paddingVertical: Spacing.lg, paddingHorizontal: Spacing.xl },
  lgText: { fontSize: 16 },
  bordered: { borderWidth: 1.5, borderColor: Colors.border },
  full: { alignSelf: 'stretch' },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
});
