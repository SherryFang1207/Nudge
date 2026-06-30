import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Countdown } from '@/components/Countdown';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { money } from '@/store/selectors';
import { Item } from '@/types/domain';

const SOURCE_BADGE: Record<string, { icon: keyof typeof Ionicons.glyphMap; label: string }> = {
  share: { icon: 'link', label: 'Shared link' },
  photo: { icon: 'camera', label: 'Photo' },
  extension: { icon: 'extension-puzzle', label: 'Extension' },
  manual: { icon: 'create', label: 'Added' },
  transaction: { icon: 'card', label: 'Transaction' },
};

interface ProductCardProps {
  item: Item;
  /** Show the live cooling-off countdown (for `wanted` items). */
  showCountdown?: boolean;
  compact?: boolean;
}

/** Card for a tracked product (shared link / photo). Used in chat + lists. */
export function ProductCard({ item, showCountdown, compact }: ProductCardProps) {
  const badge = SOURCE_BADGE[item.source];
  return (
    <Card style={styles.card} padded={!compact}>
      <View style={[styles.row, compact && styles.compactRow]}>
        <View style={[styles.thumb, compact && styles.thumbSm]}>
          <AppText variant={compact ? 'title' : 'display'}>{item.image}</AppText>
        </View>
        <View style={styles.body}>
          <AppText variant="heading">{item.name}</AppText>
          <View style={styles.metaRow}>
            {item.price != null ? (
              <AppText variant="label" weight="bold" color={Colors.primaryDark}>
                {money(item.price)}
              </AppText>
            ) : (
              <AppText variant="caption" color={Colors.textTertiary}>
                no price yet
              </AppText>
            )}
            {badge && (
              <View style={styles.badge}>
                <Ionicons name={badge.icon} size={11} color={Colors.textSecondary} />
                <AppText variant="caption" color={Colors.textSecondary}>
                  {badge.label}
                </AppText>
              </View>
            )}
          </View>
          {showCountdown && item.coolingOffEndsAt != null && (
            <View style={styles.countdown}>
              <Countdown endsAt={item.coolingOffEndsAt} compact />
            </View>
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  compactRow: { gap: Spacing.sm },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceSunken,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbSm: { width: 48, height: 48 },
  body: { flex: 1, gap: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, flexWrap: 'wrap' },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  countdown: { marginTop: 2 },
});
