import { useCallback } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BudgetBar } from '@/components/BudgetBar';
import { Card } from '@/components/Card';
import { ProductCard } from '@/components/ProductCard';
import { SceneApi, SceneFrame } from '@/components/chat/SceneFrame';
import { Step } from '@/components/chat/scriptTypes';
import { Colors, Spacing } from '@/constants/theme';
import { budgetSegments, categoryTotal, money } from '@/store/selectors';
import { getItem, useStore } from '@/store/useStore';

const DRESS = 'item-dress';
const SWITCH2 = 'item-switch2';

/** Inline card: the dress's budget impact on the Clothing category (UC-2 step 6). */
function BudgetImpactCard() {
  const s = useStore.getState();
  const seg = budgetSegments(s.budgetTotal, s.transactions, s.items);
  const clothing = categoryTotal('clothing', s.transactions, s.items);
  return (
    <Card style={{ gap: Spacing.md, backgroundColor: Colors.surfaceAlt }}>
      <AppText variant="label" color={Colors.textSecondary}>
        IF YOU BUY IT
      </AppText>
      <BudgetBar seg={seg} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <AppText variant="body">Clothing · June</AppText>
        <AppText variant="body" weight="bold">
          {money(clothing.spent)} → {money(clothing.spent + clothing.pending)}
        </AppText>
      </View>
    </Card>
  );
}

/** Inline card: live "clear-headed" stats after a successful cooling-off. */
function StatsCard() {
  const stats = useStore.getState().stats;
  return (
    <Card style={{ flexDirection: 'row', gap: Spacing.md, backgroundColor: Colors.sageSoft }}>
      <View style={{ flex: 1, alignItems: 'center', gap: 2 }}>
        <AppText variant="title" color={Colors.sage}>
          {stats.impulsesResisted}
        </AppText>
        <AppText variant="caption" color={Colors.textSecondary} center>
          impulses resisted
        </AppText>
      </View>
      <View style={{ width: 1, backgroundColor: Colors.border }} />
      <View style={{ flex: 1, alignItems: 'center', gap: 2 }}>
        <AppText variant="title" color={Colors.sage}>
          {money(stats.savedThisMonth)}
        </AppText>
        <AppText variant="caption" color={Colors.textSecondary} center>
          saved this month
        </AppText>
      </View>
    </Card>
  );
}

export default function CoolingOffScene() {
  const build = useCallback((api: SceneApi): Step[] => {
    const get = () => useStore.getState();
    const dress = () => getItem(DRESS)!;
    const roast = get().tone === 'roast';

    const opener: Step[] = roast
      ? [
          { type: 'penny', mood: 'roast', text: 'Alright — you asked for the harsh version, so here it is 🔥' },
          {
            type: 'penny',
            mood: 'roast',
            text: 'Third Shein order this week. Your cart’s fuller than your deadline list. And that floral dress? You’ve got three almost exactly like it in your closet.',
          },
        ]
      : [
          { type: 'penny', mood: 'happy', text: 'Hey — quick one, and totally no judgment 💛' },
          {
            type: 'penny',
            text: 'I noticed 2 Shein orders this week, about $180 total. Have you maybe been a little tired, shopping to unwind?',
          },
        ];

    return [
      ...opener,
      { type: 'user', text: 'honestly… yeah, deadlines everywhere lately 😮‍💨' },
      { type: 'penny', mood: 'thinking', text: 'That’s completely fair — this season is a lot 🫂 Is there something specific you’re eyeing right now?' },
      { type: 'user', text: 'this floral dress kept popping up… idk' },
      { type: 'user', text: 'here, I’ll share the link →' },
      {
        type: 'action',
        run: () => get().createItem({ id: DRESS, name: 'Floral dress', image: '👗', price: 45, categoryId: 'clothing', source: 'share' }),
      },
      { type: 'card', render: () => <ProductCard item={dress()} /> },
      {
        type: 'penny',
        text: 'Got it — Floral dress, $45. Quick gut-check: is it something you’ve wanted for a while, or did it just look nice on the scroll?',
      },
      { type: 'user', text: '…scrolled past it. it’s kinda whatever tbh' },
      {
        type: 'penny',
        text: 'Then let’s not rush the call. Want me to pop it in your “Thinking about it” list and check back in 48 hours? If you still want it then, it’s real — and I’m all for it.',
      },
      {
        type: 'choice',
        options: [
          { label: 'Park it for 48h 🤔', icon: 'hourglass', run: () => get().parkItem(DRESS), goto: 'parked' },
          { label: 'Actually, buy it now', variant: 'secondary', run: () => get().buyItem(DRESS), goto: 'buynow' },
        ],
      },

      // ── Parked ────────────────────────────────────────────────
      { type: 'card', id: 'parked', render: () => <ProductCard item={dress()} showCountdown /> },
      { type: 'card', render: () => <BudgetImpactCard /> },
      {
        type: 'penny',
        text: 'Done 💛 It’s in your “Thinking about it” list with a 48-hour timer. If you do buy it, Clothing for June goes from $180 to $225. No pressure either way.',
      },
      {
        type: 'choice',
        prompt: 'demo control',
        options: [{ label: '⏩ Fast-forward 2 days', icon: 'play-forward', run: () => get().fastForward(DRESS) }],
      },
      {
        type: 'penny',
        mood: 'happy',
        text: 'Okay — two days later! That $45 floral dress you slept on… (still $45, I just checked) — still want it?',
      },
      { type: 'card', render: () => <ProductCard item={dress()} showCountdown /> },
      {
        type: 'choice',
        options: [
          {
            label: 'Actually… I’m good 🌱',
            variant: 'sage',
            run: () => {
              get().dismissItem(DRESS);
              api.fireConfetti();
            },
            goto: 'dismissed',
          },
          { label: 'Still want it — buy it!', variant: 'secondary', run: () => get().buyItem(DRESS), goto: 'buycheck' },
        ],
      },

      // ── Dismissed (Nudge's favourite outcome) ─────────────────
      { type: 'penny', id: 'dismissed', mood: 'celebrate', text: 'Proud of you 🌱 Sometimes sleeping on it is exactly what lets the impulse pass.' },
      { type: 'card', render: () => <StatsCard /> },
      { type: 'penny', text: 'You’re steadier than last month 💛 Want to turn “didn’t buy” into “getting closer” — drop that $45 toward your Switch 2 jar?' },
      {
        type: 'choice',
        options: [
          {
            label: 'Yes! +$45 to Switch 2 🎮',
            variant: 'sage',
            run: () => {
              get().addToJar(SWITCH2, 45, 'restraint', 'Let the $45 dress go');
              api.fireConfetti();
            },
            goto: 'end',
          },
          { label: 'Just keep it as savings', variant: 'secondary', goto: 'end' },
        ],
      },
      { type: 'penny', id: 'end', mood: 'happy', text: 'Love that. I’m proud of you — talk soon 💛', goto: 'END' },

      // ── Alternate endings (buy is always preserved, BR-6) ─────
      { type: 'penny', id: 'buynow', mood: 'happy', text: 'Totally valid — you looked at it with a clear head and chose it. That counts as good spending 💛 Enjoy it!', goto: 'END' },
      { type: 'penny', id: 'buycheck', mood: 'happy', text: 'You slept on it and still want it — that’s a real, considered yes. Go enjoy it 💛', goto: 'END' },
    ];
  }, []);

  return <SceneFrame title="Thinking about it" subtitle="UC-2 · giving the pause back" build={build} finishLabel="Done" />;
}
