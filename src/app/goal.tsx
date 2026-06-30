import { useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';

import { Card } from '@/components/Card';
import { SavingsJar } from '@/components/SavingsJar';
import { SceneApi, SceneFrame } from '@/components/chat/SceneFrame';
import { Step } from '@/components/chat/scriptTypes';
import { jarProgress, money } from '@/store/selectors';
import { getItem, useStore } from '@/store/useStore';

export default function GoalScene() {
  const params = useLocalSearchParams<{ id?: string }>();
  const goalId = params.id ?? 'item-switch2';

  const build = useCallback(
    (api: SceneApi): Step[] => {
      const get = () => useStore.getState();
      const item = () => getItem(goalId)!;
      const jarCard = () => ({
        type: 'card' as const,
        render: () => (
          <Card style={{ alignItems: 'center' }}>
            <SavingsJar emoji={item().image} progress={jarProgress(item())} />
          </Card>
        ),
      });

      const add = (amount: number, kind: 'restraint' | 'action' | 'roundup' | 'auto', label: string, confetti = true) => () => {
        get().addToJar(goalId, amount, kind, label);
        if (confetti) api.fireConfetti();
      };

      return [
        {
          type: 'penny',
          mood: 'happy',
          text: 'From your recent deposits and spending, you can put about $80/month toward Switch 2 — so roughly two months and it’s yours 🎮',
        },
        jarCard(),
        { type: 'penny', text: 'Best part: you fill it by being good to yourself, not by depriving yourself. Let’s add a few 💛' },

        // restraint (the win carried over from UC-2)
        { type: 'penny', text: 'You let that $45 dress go earlier — want to drop that win in?' },
        {
          type: 'choice',
          options: [{ label: 'Yes! +$45 🌱', variant: 'sage', run: add(45, 'restraint', 'Let the $45 dress go') }],
        },
        jarCard(),

        // action-based
        { type: 'penny', mood: 'happy', text: 'Did you do something good for yourself today?' },
        {
          type: 'choice',
          options: [
            { label: 'Worked out 💪', run: add(20, 'action', 'Worked out today 💪') },
            { label: 'Finished a deadline 🎯', variant: 'secondary', run: add(50, 'action', 'Finished a deadline 🎯') },
          ],
        },
        jarCard(),

        // automatic round-ups
        { type: 'penny', text: 'And your spare-change round-ups have been trickling in too.' },
        { type: 'action', run: () => get().addToJar(goalId, 15, 'roundup', 'Spare-change round-ups') },
        jarCard(),

        { type: 'penny', text: 'Look at it climb 🎮 Want to fast-forward a couple weeks of saving to the finish line?' },
        {
          type: 'choice',
          prompt: 'demo control',
          options: [
            {
              label: '⏩ Fast-forward to full',
              icon: 'play-forward',
              run: () => {
                const remaining = (item().price ?? 0) - (item().jarSaved ?? 0);
                if (remaining > 0) get().addToJar(goalId, remaining, 'auto', 'A couple weeks of saving');
              },
            },
          ],
        },
        jarCard(),

        // jar full → reconcile (BR-3) → buy
        {
          type: 'penny',
          mood: 'celebrate',
          text: 'Switch 2 is fully saved 🎉 — and I checked, your balance covers it too ($640). You earned this one. Ready to make it yours?',
        },
        {
          type: 'choice',
          options: [
            { label: 'Buy it! 🎮', variant: 'sage', run: () => { get().buyItem(goalId); api.fireConfetti(); }, goto: 'bought' },
            { label: 'Hmm… not as into it now', variant: 'secondary', goto: 'a1' },
          ],
        },

        // bought — the most celebration-worthy moment (scheduled → bought)
        {
          type: 'penny',
          id: 'bought',
          mood: 'celebrate',
          text: 'A planned, peace-of-mind purchase — the best kind there is 🎉 Enjoy your Switch 2, you earned every bit of it 💛',
          goto: 'END',
        },

        // A1 — full but no longer wanted = a high-order success (BR-3)
        { type: 'penny', id: 'a1', text: 'Huh — fully saved, but not as excited? That’s completely normal 🌱' },
        { type: 'action', run: () => get().dismissItem(goalId) },
        {
          type: 'penny',
          mood: 'happy',
          text: 'Sometimes saving up is exactly what lets the impulse pass — you’re clearer-headed than two months ago. This $520 is free now: keep it, or start a new goal 💛',
          goto: 'END',
        },
      ];
    },
    [goalId],
  );

  return <SceneFrame title="Switch 2 jar" subtitle="UC-4 · saving toward a goal" build={build} finishLabel="Done" />;
}
