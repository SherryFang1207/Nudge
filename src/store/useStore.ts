/**
 * Single source of truth for the demo. Store actions ARE the BR-1 transitions,
 * so every UC mutates one consistent dataset and the story stays in sync.
 */

import { create } from 'zustand';

import {
  ACCOUNT_BALANCE,
  CATEGORIES,
  INCOME,
  MONTHLY_BUDGET_TOTAL,
  SEED_ITEMS,
  SEED_STATS,
  TRANSACTIONS,
} from '@/data/seed';
import {
  Category,
  IncomeEvent,
  Item,
  ItemSource,
  JarKind,
  Split,
  Tone,
  Transaction,
} from '@/types/domain';

const COOLING_OFF_HOURS = 48;
const ROAST_COOLING_OFF_HOURS = 72; // BR-6: roast mode sets longer default cooling-off

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
const uid = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

interface Stats {
  impulsesResisted: number;
  savedThisMonth: number;
}

interface NewItemInput {
  id?: string; // optional fixed id so a scene can reference what it created
  name: string;
  image: string;
  price?: number;
  categoryId?: string;
  source: ItemSource;
}

interface State {
  categories: Category[];
  transactions: Transaction[];
  income: IncomeEvent[];
  items: Item[];
  tone: Tone;
  stats: Stats;
  budgetTotal: number;
  balance: number;

  // UC-1
  confirmCategory: (txId: string, categoryId?: string) => void;
  splitTransaction: (txId: string, splits: Split[]) => void;
  addCategory: (cat: Category) => void;

  // item lifecycle (UC-2 / UC-3 / UC-4) — BR-1 transitions
  createItem: (input: NewItemInput) => string;
  setPrice: (itemId: string, price: number) => void; // BR-5: user-entered price
  parkItem: (itemId: string) => void; // → wanted (+ cooling-off timer)
  commitToGoal: (itemId: string, crossMonth?: boolean) => void; // → scheduled
  dismissItem: (itemId: string) => void; // → dismissed
  buyItem: (itemId: string) => void; // → bought

  // UC-4 jar (BR-3, symbolic)
  addToJar: (itemId: string, amount: number, kind: JarKind, label: string) => void;

  // presenter controls
  fastForward: (itemId: string) => void; // end a cooling-off timer now
  setTone: (tone: Tone) => void;
  resetDemo: () => void;
}

function freshSeed() {
  return {
    categories: clone(CATEGORIES),
    transactions: clone(TRANSACTIONS),
    income: clone(INCOME),
    items: clone(SEED_ITEMS),
    tone: 'warm' as Tone,
    stats: clone(SEED_STATS),
    budgetTotal: MONTHLY_BUDGET_TOTAL,
    balance: ACCOUNT_BALANCE,
  };
}

export const useStore = create<State>((set, get) => ({
  ...freshSeed(),

  confirmCategory: (txId, categoryId) =>
    set((s) => ({
      transactions: s.transactions.map((t) =>
        t.id === txId
          ? { ...t, categoryId: categoryId ?? t.categoryId, needsConfirmation: false, confirmReason: undefined }
          : t,
      ),
    })),

  splitTransaction: (txId, splits) =>
    set((s) => ({
      transactions: s.transactions.map((t) =>
        t.id === txId ? { ...t, splits, needsConfirmation: false, confirmReason: undefined } : t,
      ),
    })),

  addCategory: (cat) =>
    set((s) => (s.categories.some((c) => c.id === cat.id) ? s : { categories: [...s.categories, cat] })),

  createItem: (input) => {
    const id = input.id ?? uid('item');
    set((s) => {
      const without = s.items.filter((it) => it.id !== id); // upsert by id (replay-safe)
      return { items: [...without, { status: 'wanted', ...input, id }] };
    });
    return id;
  },

  setPrice: (itemId, price) =>
    set((s) => ({ items: s.items.map((it) => (it.id === itemId ? { ...it, price } : it)) })),

  parkItem: (itemId) =>
    set((s) => {
      const hours = s.tone === 'roast' ? ROAST_COOLING_OFF_HOURS : COOLING_OFF_HOURS;
      return {
        items: s.items.map((it) =>
          it.id === itemId
            ? { ...it, status: 'wanted', coolingOffEndsAt: Date.now() + hours * 3600_000 }
            : it,
        ),
      };
    }),

  commitToGoal: (itemId, crossMonth = true) =>
    set((s) => ({
      items: s.items.map((it) =>
        it.id === itemId
          ? { ...it, status: 'scheduled', coolingOffEndsAt: undefined, jarSaved: it.jarSaved ?? 0, crossMonth }
          : it,
      ),
    })),

  dismissItem: (itemId) =>
    set((s) => {
      const item = s.items.find((it) => it.id === itemId);
      const countSaving = item?.status === 'wanted'; // a resisted impulse (BR-3)
      return {
        items: s.items.map((it) =>
          it.id === itemId ? { ...it, status: 'dismissed', coolingOffEndsAt: undefined } : it,
        ),
        stats: countSaving
          ? {
              impulsesResisted: s.stats.impulsesResisted + 1,
              savedThisMonth: s.stats.savedThisMonth + (item?.price ?? 0),
            }
          : s.stats,
      };
    }),

  buyItem: (itemId) =>
    set((s) => ({
      items: s.items.map((it) =>
        it.id === itemId ? { ...it, status: 'bought', coolingOffEndsAt: undefined } : it,
      ),
    })),

  addToJar: (itemId, amount, kind, label) =>
    set((s) => ({
      items: s.items.map((it) =>
        it.id === itemId
          ? {
              ...it,
              jarSaved: (it.jarSaved ?? 0) + amount,
              contributions: [
                ...(it.contributions ?? []),
                { id: uid('c'), amount, kind, label, at: 'just now' },
              ],
            }
          : it,
      ),
    })),

  fastForward: (itemId) =>
    set((s) => ({
      items: s.items.map((it) => (it.id === itemId ? { ...it, coolingOffEndsAt: Date.now() } : it)),
    })),

  setTone: (tone) => set({ tone }),

  resetDemo: () => set(freshSeed()),
}));

/** Helper used by scenes/screens that need the current item by id without subscribing. */
export const getItem = (id: string) => useStore.getState().items.find((it) => it.id === id);
