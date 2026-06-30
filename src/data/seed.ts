/**
 * The single shared mock dataset. Every UC reads/writes this, so the four
 * scenes tell one coherent story (Costco appears in UC-1 & UC-3; the Shein
 * dress dismissed in UC-2 funds the Switch 2 jar in UC-4).
 *
 * All data is fabricated for the demo. Prices come only from these fixtures
 * or user input — never invented by Penny at runtime (BR-5).
 */

import { Category, IncomeEvent, Item, JarContribution, Transaction } from '@/types/domain';
import { Colors } from '@/constants/theme';

export const CATEGORIES: Category[] = [
  { id: 'groceries', name: 'Groceries', icon: 'basket', color: Colors.sage },
  { id: 'dining', name: 'Dining', icon: 'restaurant', color: Colors.primary },
  { id: 'clothing', name: 'Clothing', icon: 'shirt', color: '#C58BD6' },
  { id: 'software', name: 'Software', icon: 'code-slash', color: Colors.scheduled },
  { id: 'insurance', name: 'Car Insurance', icon: 'car-sport', color: '#7E8AA2' },
  { id: 'shopping', name: 'Shopping', icon: 'bag-handle', color: Colors.butter },
  { id: 'kitchen', name: 'Kitchen Appliances', icon: 'cafe', color: '#E59866' },
];

/** Monthly budget ceiling, derived loosely from income (BR-2 — approximate, not precise). */
export const MONTHLY_BUDGET_TOTAL = 2000;

/** Real account balance, used to reconcile a full jar before buying (BR-3 / UC-4). */
export const ACCOUNT_BALANCE = 640;

export const INCOME: IncomeEvent[] = [
  { id: 'inc-1', source: 'Acme Corp · Payroll', amount: 1850, date: 'Jun 15' },
  { id: 'inc-2', source: 'Acme Corp · Payroll', amount: 1850, date: 'Jun 1' },
];

export const TRANSACTIONS: Transaction[] = [
  { id: 't-ranch', merchant: '99 Ranch', logo: '🛒', amount: 68.01, date: 'Yesterday', categoryId: 'groceries' },
  { id: 't-cursor', merchant: 'Cursor', logo: '⌨️', amount: 20.0, date: 'Yesterday', categoryId: 'software' },
  { id: 't-statefarm', merchant: 'State Farm', logo: '🚗', amount: 163.15, date: 'Yesterday', categoryId: 'insurance' },
  { id: 't-shihlin', merchant: 'Shihlin', logo: '🍱', amount: 32.8, date: 'Yesterday', categoryId: 'dining' },
  // Shein orders — the data that lets Penny open UC-2 ("2 Shein orders, $180").
  { id: 't-shein-1', merchant: 'Shein', logo: '👗', amount: 95.0, date: 'Mon', categoryId: 'clothing' },
  { id: 't-shein-2', merchant: 'Shein', logo: '👗', amount: 85.0, date: 'Wed', categoryId: 'clothing' },
  // Needs-confirmation set (UC-1).
  {
    id: 't-costco',
    merchant: 'Costco',
    logo: '🏬',
    amount: 137.19,
    date: 'Yesterday',
    categoryId: 'groceries',
    needsConfirmation: true,
    confirmReason: 'large amount',
  },
  {
    id: 't-amazon',
    merchant: 'Amazon',
    logo: '📦',
    amount: 54.99,
    date: 'Yesterday',
    categoryId: 'shopping',
    needsConfirmation: true,
    confirmReason: 'unfamiliar source',
  },
  {
    id: 't-bluebottle',
    merchant: 'Blue Bottle',
    logo: '☕',
    amount: 48.5,
    date: 'Yesterday',
    categoryId: 'dining',
    needsConfirmation: true,
    confirmReason: 'larger than usual',
  },
];

/** Pre-seeded contributions that add up to the Switch 2 jar's starting $200. */
const SWITCH2_CONTRIBUTIONS: JarContribution[] = [
  { id: 'c-1', amount: 120, kind: 'restraint', label: 'Impulses skipped last month', at: 'last month' },
  { id: 'c-2', amount: 60, kind: 'action', label: 'Finished your deadline 💪', at: '2 weeks ago' },
  { id: 'c-3', amount: 20, kind: 'roundup', label: 'Spare-change round-ups', at: 'ongoing' },
];

export const SEED_ITEMS: Item[] = [
  {
    id: 'item-switch2',
    name: 'Nintendo Switch 2',
    image: '🎮',
    price: 520,
    status: 'scheduled',
    categoryId: 'shopping',
    source: 'manual',
    jarSaved: 200,
    contributions: SWITCH2_CONTRIBUTIONS,
    crossMonth: true,
  },
];

/** Starting stats — tuned so the UC-2 dismissal lands on the spec's numbers. */
export const SEED_STATS = {
  // After letting the $45 dress go: 2 → 3 resisted, $75 → $120 saved (matches UC-2 mock).
  impulsesResisted: 2,
  savedThisMonth: 75,
};
