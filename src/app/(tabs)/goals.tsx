import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { SavingsJar } from '@/components/SavingsJar';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { jarProgress, money } from '@/store/selectors';
import { useStore } from '@/store/useStore';

const KIND_LABEL: Record<string, { icon: keyof typeof Ionicons.glyphMap; label: string }> = {
  restraint: { icon: 'hand-left', label: 'Resisted an impulse' },
  action: { icon: 'barbell', label: 'Did something good' },
  roundup: { icon: 'ellipsis-horizontal-circle', label: 'Round-ups' },
  auto: { icon: 'sync', label: 'Auto-save' },
};

export default function GoalsScreen() {
  const router = useRouter();
  const items = useStore((s) => s.items);

  const goals = items.filter((it) => it.status === 'scheduled');
  const bought = items.filter((it) => it.status === 'bought' && it.contributions?.length);

  return (
    <Screen scroll>
      <AppText variant="title" style={styles.h1}>
        Goals
      </AppText>
      <AppText variant="caption" color={Colors.textSecondary} style={styles.sub}>
        Symbolic jars — tracking progress, not moving real money.
      </AppText>

      {goals.length === 0 && bought.length === 0 && (
        <Card flat style={styles.empty}>
          <AppText variant="body" color={Colors.textSecondary} center>
            No goals yet.
          </AppText>
        </Card>
      )}

      {goals.map((it) => {
        const p = jarProgress(it);
        return (
          <Card key={it.id} style={styles.goalCard}>
            <SavingsJar emoji={it.image} progress={p} />
            <AppText variant="heading" center>
              {it.name}
            </AppText>

            {/* contributions log */}
            <View style={styles.log}>
              {(it.contributions ?? []).slice(-3).reverse().map((c) => {
                const k = KIND_LABEL[c.kind];
                return (
                  <View key={c.id} style={styles.logRow}>
                    <Ionicons name={k.icon} size={14} color={Colors.sage} />
                    <AppText variant="caption" color={Colors.textSecondary} style={{ flex: 1 }}>
                      {c.label}
                    </AppText>
                    <AppText variant="caption" weight="bold" color={Colors.sage}>
                      +{money(c.amount)}
                    </AppText>
                  </View>
                );
              })}
            </View>

            <Button
              label={p.full ? 'Reached! Open with Penny' : 'Add to jar with Penny'}
              variant={p.full ? 'sage' : 'primary'}
              icon={<Ionicons name="sparkles" size={16} color={Colors.textOnPrimary} />}
              full
              onPress={() => router.push({ pathname: '/goal', params: { id: it.id } })}
            />
          </Card>
        );
      })}

      {bought.map((it) => (
        <Card key={it.id} style={styles.boughtCard}>
          <View style={styles.boughtRow}>
            <AppText variant="display">{it.image}</AppText>
            <View style={{ flex: 1 }}>
              <AppText variant="heading">{it.name}</AppText>
              <AppText variant="caption" color={Colors.spent}>
                ✓ Bought — a planned, peace-of-mind purchase
              </AppText>
            </View>
            <Ionicons name="checkmark-circle" size={28} color={Colors.spent} />
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { marginTop: Spacing.md },
  sub: { marginBottom: Spacing.lg },
  empty: { paddingVertical: Spacing.xl, backgroundColor: Colors.surfaceSunken },
  goalCard: { gap: Spacing.lg, marginBottom: Spacing.lg, alignItems: 'stretch' },
  log: { gap: Spacing.sm },
  logRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  boughtCard: { backgroundColor: Colors.spentSoft, borderColor: Colors.spent, marginBottom: Spacing.lg },
  boughtRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
});
