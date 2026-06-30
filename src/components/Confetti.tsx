import * as Haptics from 'expo-haptics';
import { useEffect, useMemo } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { Colors } from '@/constants/theme';

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');
const COLORS = [Colors.primary, Colors.butter, Colors.sage, Colors.scheduled, Colors.primaryDark];
const COUNT = 28;

interface ConfettiProps {
  /** Increment to fire a burst. 0 = idle. */
  play: number;
}

/** Lightweight celebratory confetti overlay (UC-2 dismissal, UC-4 purchase). */
export function Confetti({ play }: ConfettiProps) {
  useEffect(() => {
    if (play > 0) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, [play]);

  if (play <= 0) return null;

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {/* key={play} remounts every burst so pieces re-animate from the top */}
      <ConfettiField key={play} />
    </View>
  );
}

function ConfettiField() {
  const pieces = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => ({
        i,
        x: Math.random() * SCREEN_W,
        delay: Math.random() * 250,
        duration: 1500 + Math.random() * 900,
        drift: (Math.random() - 0.5) * 120,
        size: 7 + Math.random() * 7,
        color: COLORS[i % COLORS.length],
        spin: (Math.random() > 0.5 ? 1 : -1) * (1 + Math.random() * 2),
        rounded: Math.random() > 0.5,
      })),
    [],
  );
  return (
    <>
      {pieces.map((p) => (
        <Piece key={p.i} {...p} />
      ))}
    </>
  );
}

function Piece({
  x,
  delay,
  duration,
  drift,
  size,
  color,
  spin,
  rounded,
}: {
  x: number;
  delay: number;
  duration: number;
  drift: number;
  size: number;
  color: string;
  spin: number;
  rounded: boolean;
}) {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withDelay(delay, withTiming(1, { duration, easing: Easing.out(Easing.quad) }));
  }, [t, delay, duration]);

  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: -30 + t.value * (SCREEN_H + 60) },
      { translateX: t.value * drift },
      { rotate: `${t.value * spin * 360}deg` },
    ],
    opacity: t.value < 0.85 ? 1 : 1 - (t.value - 0.85) / 0.15,
  }));

  return (
    <Animated.View
      style={[
        styles.piece,
        { left: x, width: size, height: size * 1.4, backgroundColor: color, borderRadius: rounded ? size : 2 },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  piece: { position: 'absolute', top: 0 },
});
