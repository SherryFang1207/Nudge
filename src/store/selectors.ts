/**
 * Derived views over the store. The budget bar segments map straight to the
 * BR-1 statuses: spent (green), scheduled/planned (blue), wanted/tentative (grey).
 *
 * Cross-month goals (e.g. Switch 2) are deliberately excluded from the monthly
 * budget so the user isn't misled into thinking they must spend it all now
 * (BR-2 / UC-4 E2). They surface in the Goals view instead.
 */

import { Item, Transaction } from '@/types/domain';

export interface BudgetSegments {
  total: number;
  spent: number;
  scheduled: number;
  pending: number;
  remaining: number;
}

export interface CategoryTotal {
  categoryId: string;
  spent: number;
  pending: number; // from `wanted` items in this category
}

/** Per-category spend from transactions, respecting splits (UC-1 granularity). */
export function categorySpendFromTransactions(transactions: Transaction[]): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const t of transactions) {
    if (t.splits?.length) {
      for (const s of t.splits) totals[s.categoryId] = (totals[s.categoryId] ?? 0) + s.amount;
    } else {
      totals[t.categoryId] = (totals[t.categoryId] ?? 0) + t.amount;
    }
  }
  return totals;
}

export function budgetSegments(
  total: number,
  transactions: Transaction[],
  items: Item[],
): BudgetSegments {
  const txSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const boughtSpent = items
    .filter((it) => it.status === 'bought' && !it.crossMonth)
    .reduce((sum, it) => sum + (it.price ?? 0), 0);

  const spent = txSpent + boughtSpent;
  const pending = items
    .filter((it) => it.status === 'wanted')
    .reduce((sum, it) => sum + (it.price ?? 0), 0);
  const scheduled = items
    .filter((it) => it.status === 'scheduled' && !it.crossMonth)
    .reduce((sum, it) => sum + (it.price ?? 0), 0);

  const remaining = Math.max(0, total - spent - pending - scheduled);
  return { total, spent, scheduled, pending, remaining };
}

/** Spend + pending hold for a single category (e.g. UC-2 "Clothing would hit $X"). */
export function categoryTotal(
  categoryId: string,
  transactions: Transaction[],
  items: Item[],
): CategoryTotal {
  const spent = categorySpendFromTransactions(transactions)[categoryId] ?? 0;
  const pending = items
    .filter((it) => it.status === 'wanted' && it.categoryId === categoryId)
    .reduce((sum, it) => sum + (it.price ?? 0), 0);
  return { categoryId, spent, pending };
}

export interface JarProgress {
  saved: number;
  target: number;
  remaining: number;
  pct: number; // 0..1
  full: boolean;
}

export function jarProgress(item: Item): JarProgress {
  const target = item.price ?? 0;
  const saved = item.jarSaved ?? 0;
  const remaining = Math.max(0, target - saved);
  const pct = target > 0 ? Math.min(1, saved / target) : 0;
  return { saved, target, remaining, pct, full: target > 0 && saved >= target };
}

export const money = (n: number) =>
  `$${n.toLocaleString('en-US', { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
