import { useCallback } from 'react';

import { SceneApi, SceneFrame } from '@/components/chat/SceneFrame';
import { TransactionCard } from '@/components/TransactionCard';
import { Step } from '@/components/chat/scriptTypes';
import { useStore } from '@/store/useStore';

/**
 * UC-1 — Penny walks the user through "needs confirmation" transactions and,
 * for the large Costco bill, splits it (adding item-level granularity, BR-1).
 */
export default function CategorizeScene() {
  const build = useCallback((api: SceneApi): Step[] => {
    const get = () => useStore.getState();
    const cats = () => get().categories;
    const tx = (id: string) => get().transactions.find((t) => t.id === id)!;

    return [
      { type: 'penny', text: 'Okay — three I wasn’t totally sure about. Quick and painless, promise 💛' },

      // ── Costco: confirm or split ──────────────────────────────
      { type: 'card', render: () => <TransactionCard tx={tx('t-costco')} categories={cats()} /> },
      {
        type: 'penny',
        mood: 'thinking',
        text: 'This Costco one was $137.19 — I filed it under Groceries. But it’s a bit large… did you grab something big?',
      },
      {
        type: 'choice',
        options: [
          { label: 'Yeah, an air fryer 🍳', icon: 'sparkles', goto: 'costco-split' },
          { label: 'Nope, just groceries', variant: 'secondary', run: () => get().confirmCategory('t-costco'), goto: 'amazon' },
        ],
      },
      { type: 'user', id: 'costco-split', text: 'Yeah — an air fryer 🍳' },
      {
        type: 'penny',
        text: 'Ah, a kitchen treat~ Want me to pull that out into its own “Kitchen Appliances”? I’ll keep everyday Costco runs in Groceries.',
      },
      {
        type: 'choice',
        options: [
          {
            label: 'Yes, split it',
            icon: 'git-branch',
            run: () =>
              get().splitTransaction('t-costco', [
                { categoryId: 'groceries', amount: 52.19 },
                { categoryId: 'kitchen', label: 'air fryer', amount: 85.0 },
              ]),
          },
          { label: 'Keep it together', variant: 'secondary', run: () => get().confirmCategory('t-costco'), goto: 'amazon' },
        ],
      },
      { type: 'card', render: () => <TransactionCard tx={tx('t-costco')} categories={cats()} /> },
      {
        type: 'penny',
        text: 'Done~ still adds up to $137.19. And I’ll check with you first whenever something’s big.',
      },

      // ── Amazon: confirm an unfamiliar merchant ────────────────
      { type: 'card', id: 'amazon', render: () => <TransactionCard tx={tx('t-amazon')} categories={cats()} /> },
      {
        type: 'penny',
        mood: 'thinking',
        text: 'Next — Amazon, $54.99. New merchant for me, so I guessed “Shopping.” That look right?',
      },
      {
        type: 'choice',
        options: [{ label: 'Yep, Shopping ✓', run: () => get().confirmCategory('t-amazon') }],
      },
      { type: 'penny', text: 'Noted — Amazon → Shopping. I’ll remember that one.' },

      // ── Blue Bottle: confirm + celebrate ──────────────────────
      { type: 'card', render: () => <TransactionCard tx={tx('t-bluebottle')} categories={cats()} /> },
      {
        type: 'penny',
        text: 'And Blue Bottle, $48.50 — bigger than your usual coffee. Still Dining?',
      },
      {
        type: 'choice',
        options: [
          {
            label: 'Yeah, treated friends ☕',
            run: () => {
              get().confirmCategory('t-bluebottle');
              api.fireConfetti();
            },
          },
        ],
      },
      {
        type: 'penny',
        mood: 'celebrate',
        text: 'All done! Thanks for teaching me~ I understand how you spend a little better now 💛',
      },
    ];
  }, []);

  return <SceneFrame title="Let’s check a few" subtitle="UC-1 · Penny learns your spending" build={build} finishLabel="Back to budget" />;
}
