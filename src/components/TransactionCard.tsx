import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { money } from '@/store/selectors';
import { Category, Transaction } from '@/types/domain';

interface TransactionCardProps {
  tx: Transaction;
  categories: Category[];
}

/** A category pill with icon + amount. */
function CategoryChip({ category, amount, label }: { category?: Category; amount?: number; label?: string }) {
  return (
    <View style={[styles.chip, { backgroundColor: (category?.color ?? Colors.pending) + '22' }]}>
      {category && <Ionicons name={category.icon} size={13} color={category.color} />}
      <AppText variant="caption" weight="bold" color={Colors.text}>
        {label ?? category?.name}
        {amount != null ? ` · ${money(amount)}` : ''}
      </AppText>
    </View>
  );
}

/** Detailed transaction card used inside the categorize scene (UC-1). */
export function TransactionCard({ tx, categories }: TransactionCardProps) {
  const cat = (id: string) => categories.find((c) => c.id === id);

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <AppText variant="title">{tx.logo}</AppText>
        </View>
        <View style={styles.headerText}>
          <AppText variant="heading">{tx.merchant}</AppText>
          <AppText variant="caption" color={Colors.textSecondary}>
            {tx.date}
          </AppText>
        </View>
        <AppText variant="heading">{money(tx.amount)}</AppText>
      </View>

      <View style={styles.chips}>
        {tx.splits?.length
          ? tx.splits.map((s, i) => (
              <CategoryChip key={i} category={cat(s.categoryId)} label={s.label ?? cat(s.categoryId)?.name} amount={s.amount} />
            ))
          : <CategoryChip category={cat(tx.categoryId)} />}
      </View>

      {tx.needsConfirmation && tx.confirmReason && (
        <View style={styles.flag}>
          <Ionicons name="alert-circle" size={14} color={Colors.warning} />
          <AppText variant="caption" color={Colors.warning}>
            needs confirmation · {tx.confirmReason}
          </AppText>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.md },
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  logo: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceSunken,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: { flex: 1, gap: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  flag: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
});
