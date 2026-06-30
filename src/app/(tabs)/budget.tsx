import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { budgetSegments, money } from '@/store/selectors';
import { useStore } from '@/store/useStore';

export default function BudgetScreen() {
  const transactions = useStore((s) => s.transactions);
  const items = useStore((s) => s.items);
  const categories = useStore((s) => s.categories);
  const budgetTotal = useStore((s) => s.budgetTotal);

  const seg = budgetSegments(budgetTotal, transactions, items);
  const catName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;

  return (
    <Screen scroll>
      <AppText variant="title" style={styles.h1}>
        June budget
      </AppText>

      <Card style={styles.summary}>
        <View style={styles.summaryRow}>
          <AppText variant="display" color={Colors.text}>
            {money(seg.spent)}
          </AppText>
          <AppText variant="body" color={Colors.textSecondary}>
            {' '}
            of {money(seg.total)}
          </AppText>
        </View>
        <AppText variant="caption" color={Colors.textSecondary}>
          {money(seg.remaining)} left · {money(seg.pending)} on hold
        </AppText>
      </Card>

      <AppText variant="label" color={Colors.textSecondary} style={styles.sectionLabel}>
        YESTERDAY’S ACTIVITY
      </AppText>

      {transactions.map((t) => (
        <Card key={t.id} style={styles.txRow} padded={false}>
          <View style={styles.logo}>
            <AppText variant="heading">{t.logo}</AppText>
          </View>
          <View style={styles.txBody}>
            <AppText variant="label" weight="bold">
              {t.merchant}
            </AppText>
            <AppText variant="caption" color={Colors.textSecondary}>
              {t.splits?.length
                ? t.splits.map((s) => catName(s.categoryId)).join(' + ')
                : catName(t.categoryId)}
            </AppText>
          </View>
          <View style={styles.txRight}>
            <AppText variant="label" weight="bold">
              {money(t.amount)}
            </AppText>
            {t.needsConfirmation && (
              <View style={styles.flag}>
                <Ionicons name="alert-circle" size={12} color={Colors.warning} />
                <AppText variant="caption" color={Colors.warning}>
                  check
                </AppText>
              </View>
            )}
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { marginTop: Spacing.md, marginBottom: Spacing.lg },
  summary: { backgroundColor: Colors.surfaceAlt, marginBottom: Spacing.xl, gap: Spacing.xs },
  summaryRow: { flexDirection: 'row', alignItems: 'baseline' },
  sectionLabel: { marginBottom: Spacing.md, letterSpacing: 1 },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceSunken,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txBody: { flex: 1, gap: 2 },
  txRight: { alignItems: 'flex-end', gap: 2 },
  flag: { flexDirection: 'row', alignItems: 'center', gap: 2 },
});
