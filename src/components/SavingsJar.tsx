import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { JarProgress, money } from '@/store/selectors';

interface SavingsJarProps {
  emoji: string;
  progress: JarProgress;
  size?: number;
}

/**
 * A jar that visibly fills toward its target (UC-4). View-based so the liquid
 * level can spring smoothly each time a (symbolic) contribution lands.
 */
export function SavingsJar({ emoji, progress, size = 132 }: SavingsJarProps) {
  const bodyH = size;
  const fill = useSharedValue(0);

  useEffect(() => {
    fill.value = withSpring(progress.pct, { damping: 16, stiffness: 120 });
  }, [progress.pct, fill]);

  const liquidStyle = useAnimatedStyle(() => ({ height: `${fill.value * 100}%` }));

  return (
    <View style={styles.root}>
      <View style={[styles.jar, { width: size * 0.82, height: bodyH }]}>
        <Animated.View style={[styles.liquid, liquidStyle, progress.full && styles.liquidFull]} />
        <View style={styles.jarContent}>
          <AppText variant="display">{emoji}</AppText>
        </View>
        {/* shine */}
        <View style={styles.shine} />
      </View>

      <View style={styles.labels}>
        <AppText variant="heading">
          {money(progress.saved)}{' '}
          <AppText variant="label" color={Colors.textSecondary}>
            / {money(progress.target)}
          </AppText>
        </AppText>
        <AppText variant="caption" color={progress.full ? Colors.sage : Colors.textSecondary}>
          {progress.full ? 'Fully saved 🎉' : `${money(progress.remaining)} to go`}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { alignItems: 'center', gap: Spacing.md },
  jar: {
    backgroundColor: Colors.surface,
    borderWidth: 3,
    borderColor: Colors.scheduled,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  liquid: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.scheduledSoft,
  },
  liquidFull: { backgroundColor: Colors.sageSoft },
  jarContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shine: {
    position: 'absolute',
    top: 10,
    left: 12,
    width: 10,
    height: 40,
    borderRadius: 5,
    backgroundColor: Colors.white,
    opacity: 0.5,
  },
  labels: { alignItems: 'center', gap: 2 },
});
