import { ReactNode } from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';

import { Colors, Radius, Shadows, Spacing } from '@/constants/theme';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  padded?: boolean;
  flat?: boolean;
}

/** Rounded warm-white card; pressable when onPress is provided. */
export function Card({ children, onPress, style, padded = true, flat }: CardProps) {
  const content = (
    <View style={[styles.card, padded && styles.padded, !flat && Shadows.card, style]}>
      {children}
    </View>
  );

  if (!onPress) return content;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  padded: { padding: Spacing.lg },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
});
