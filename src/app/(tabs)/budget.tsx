import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BudgetBar } from '@/components/BudgetBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { PennyAvatar } from '@/components/PennyAvatar';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { budgetSegments, money } from '@/store/selectors';
import { useStore } from '@/store/useStore';

export default function BudgetScreen() {
  const router = useRouter();
  const transactions = useStore((s) => s.transactions);
  const items = useStore((s) => s.items);
  const categories = useStore((s) => s.categories);
  const budgetTotal = useStore((s) => s.budgetTotal);

  const seg = budgetSegments(budgetTotal, transactions, items);
  const needsCheck = transactions.filter((t) => t.needsConfirmation);
  const catName = (id: string) => categories.find((c) => c.id === id)?.name ?? id;

  return (
    <Screen scroll>
      <AppText variant="title" style={styles.h1}>
        June budget
      </AppText>

      <Card style={styles.summary}>
        <View style={styles.summaryRow}>
          <AppText variant="display">{money(seg.spent)}</AppText>
          <AppText variant="body" color={Colors.textSecondary}>
            {' '}
            of {money(seg.total)}
          </AppText>
        </View>
        <BudgetBar seg={seg} />
      </Card>

      {needsCheck.length > 0 && (
        <Card style={styles.banner}>
          <PennyAvatar size={40} mood="thinking" />
          <View style={styles.bannerText}>
            <AppText variant="label" weight="bold">
              Penny’s got {needsCheck.length} she’s unsure about
            </AppText>
            <AppText variant="caption" color={Colors.textSecondary}>
              Mind going through them together?
            </AppText>
          </View>
          <Button label="Check" size="md" onPress={() => router.push('/categorize')} />
        </Card>
      )}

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
              {t.splits?.length ? t.splits.map((s) => catName(s.categoryId)).join(' + ') : catName(t.categoryId)}
            </AppText>
          </View>
          <View style={styles.txRight}>
            <AppText variant="label" weight="bold">
              {money(t.amount)}
            </AppText>
            {t.needsConfirmation ? (
              <View style={styles.flag}>
                <Ionicons name="alert-circle" size={12} color={Colors.warning} />
                <AppText variant="caption" color={Colors.warning}>
                  check
                </AppText>
              </View>
            ) : t.splits?.length ? (
              <View style={styles.flag}>
                <Ionicons name="git-branch" size={12} color={Colors.sage} />
                <AppText variant="caption" color={Colors.sage}>
                  split
                </AppText>
              </View>
            ) : null}
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { marginTop: Spacing.md, marginBottom: Spacing.lg },
  summary: { backgroundColor: Colors.surfaceAlt, marginBottom: Spacing.lg, gap: Spacing.md },
  summaryRow: { flexDirection: 'row', alignItems: 'baseline' },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.warningSoft,
    borderColor: Colors.butter,
    marginBottom: Spacing.xl,
  },
  bannerText: { flex: 1, gap: 2 },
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
