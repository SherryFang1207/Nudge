import { StyleSheet, View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { BudgetSegments, money } from '@/store/selectors';

interface BudgetBarProps {
  seg: BudgetSegments;
  /** Show the spent/scheduled/pending legend below the bar. */
  legend?: boolean;
  height?: number;
}

const SEGMENTS = [
  { key: 'spent', color: Colors.spent, label: 'Spent' },
  { key: 'scheduled', color: Colors.scheduled, label: 'Scheduled' },
  { key: 'pending', color: Colors.pending, label: 'Pending' },
] as const;

/**
 * Stacked budget bar. Each colored segment is a BR-1 status:
 * green=spent(bought), blue=scheduled, grey=pending(wanted). Segments animate
 * their width when the underlying holds change (e.g. a wanted item parks).
 */
export function BudgetBar({ seg, legend = true, height = 16 }: BudgetBarProps) {
  const denom = Math.max(seg.total, seg.spent + seg.scheduled + seg.pending);
  const pct = (v: number) => `${(v / denom) * 100}%` as const;

  return (
    <View style={styles.root}>
      <View style={[styles.track, { height, borderRadius: height / 2 }]}>
        {SEGMENTS.map((s) => {
          const value = seg[s.key];
          if (value <= 0) return null;
          return (
            <Animated.View
              key={s.key}
              layout={LinearTransition.springify().damping(18)}
              style={{ width: pct(value), backgroundColor: s.color }}
            />
          );
        })}
      </View>

      {legend && (
        <View style={styles.legend}>
          {SEGMENTS.filter((s) => seg[s.key] > 0).map((s) => (
            <View key={s.key} style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: s.color }]} />
              <AppText variant="caption" color={Colors.textSecondary}>
                {s.label} {money(seg[s.key])}
              </AppText>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: Spacing.sm },
  track: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceSunken,
    overflow: 'hidden',
    borderRadius: Radius.pill,
  },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
