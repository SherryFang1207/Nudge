import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/constants/theme';

interface ScreenProps {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  /** Skip the top safe-area inset (e.g. when a colored header bleeds to the top). */
  edges?: ('top' | 'bottom')[];
  style?: ViewStyle;
  contentStyle?: ViewStyle;
}

/** Standard warm-cream screen wrapper with safe-area handling. */
export function Screen({
  children,
  scroll,
  padded = true,
  edges = ['top'],
  style,
  contentStyle,
}: ScreenProps) {
  const pad = padded ? styles.padded : undefined;

  return (
    <SafeAreaView style={[styles.root, style]} edges={edges}>
      {scroll ? (
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.scrollContent, pad, contentStyle]}
          showsVerticalScrollIndicator={false}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, pad, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  flex: { flex: 1 },
  padded: { paddingHorizontal: Spacing.xl },
  scrollContent: { paddingBottom: Spacing.xxxl, flexGrow: 1 },
});
