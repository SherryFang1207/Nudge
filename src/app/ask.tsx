import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { ConsiderationsCard } from '@/components/ConsiderationsCard';
import { MultiEntryShowcase } from '@/components/MultiEntryShowcase';
import { PennyAvatar } from '@/components/PennyAvatar';
import { ProductCard } from '@/components/ProductCard';
import { SceneApi, SceneFrame } from '@/components/chat/SceneFrame';
import { Step } from '@/components/chat/scriptTypes';
import { Colors, Radius, Shadows, Spacing } from '@/constants/theme';
import { getItem, useStore } from '@/store/useStore';

type Source = 'photo' | 'share' | 'extension';
const ZW = 'item-zwilling';

const ENTRIES: { source: Source; icon: keyof typeof Ionicons.glyphMap; title: string; sub: string }[] = [
  { source: 'photo', icon: 'camera', title: 'Take a photo', sub: 'In-store — snap the item' },
  { source: 'share', icon: 'link', title: 'Share a link', sub: 'Online — share the product page' },
  { source: 'extension', icon: 'extension-puzzle', title: 'Browser extension', sub: 'Desktop — read my cart' },
];

const LABEL: Record<Source, string> = { photo: 'Photo', share: 'Share', extension: 'Extension' };

function EntryHub({ onPick, onClose }: { onPick: (s: Source) => void; onClose: () => void }) {
  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <AppText variant="heading">Ask Penny</AppText>
          <AppText variant="caption" color={Colors.textSecondary}>
            UC-3 · whenever you’re unsure
          </AppText>
        </View>
        <Pressable onPress={onClose} hitSlop={10}>
          <Ionicons name="close" size={22} color={Colors.textSecondary} />
        </Pressable>
      </View>

      <View style={styles.hubBody}>
        <PennyAvatar size={72} mood="happy" />
        <AppText variant="title" center>
          Show me what you’re looking at
        </AppText>
        <AppText variant="body" color={Colors.textSecondary} center style={{ marginBottom: Spacing.lg }}>
          Three low-friction ways to reach me in the moment:
        </AppText>

        {ENTRIES.map((e) => (
          <Pressable key={e.source} onPress={() => onPick(e.source)} style={({ pressed }) => [styles.entry, pressed && styles.pressed]}>
            <View style={styles.entryIcon}>
              <Ionicons name={e.icon} size={24} color={Colors.primaryDark} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="heading">{e.title}</AppText>
              <AppText variant="caption" color={Colors.textSecondary}>
                {e.sub}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

export default function AskScene() {
  const router = useRouter();
  const [source, setSource] = useState<Source | null>(null);

  const build = useCallback(
    (api: SceneApi): Step[] => {
      const get = () => useStore.getState();
      const zw = () => getItem(ZW)!;
      const src = source ?? 'photo';

      const intro: Step[] =
        src === 'photo'
          ? [
              { type: 'penny', mood: 'happy', text: 'Ooh, let me look 👀' },
              { type: 'action', run: () => get().createItem({ id: ZW, name: 'Zwilling cookware set', image: '🍳', categoryId: 'kitchen', source: 'photo' }) },
              { type: 'card', render: () => <ProductCard item={zw()} /> },
              { type: 'penny', text: 'I see a Zwilling cookware set — category looks like Kitchenware. These usually aren’t cheap… what’s the price tag say?' },
              { type: 'user', text: '$200' },
              { type: 'action', run: () => get().setPrice(ZW, 200) },
              { type: 'card', render: () => <ProductCard item={zw()} /> },
            ]
          : [
              { type: 'penny', mood: 'happy', text: 'Got it — reading the page now 👀' },
              { type: 'action', run: () => get().createItem({ id: ZW, name: 'Zwilling cookware set', image: '🍳', price: 200, categoryId: 'kitchen', source: src }) },
              { type: 'card', render: () => <ProductCard item={zw()} /> },
              { type: 'penny', text: 'Pulled it straight from the page — Zwilling cookware set, $200.' },
            ];

      return [
        ...intro,
        { type: 'penny', mood: 'thinking', text: 'Okay — hold on a sec. Let me think through three things with you:' },
        {
          type: 'card',
          render: () => (
            <ConsiderationsCard
              items={[
                { tone: 'good', title: 'You’ve wanted this', detail: 'Last month you said you wanted to replace your pots — and this set is genuinely good.' },
                { tone: 'warn', title: 'Budget this month', detail: 'Your Kitchen budget has about $40 left, so $200 would put you over.' },
                { tone: 'time', title: 'Timing', detail: 'This model will very likely drop in price during the big sale soon.' },
              ]}
            />
          ),
        },
        { type: 'penny', text: 'So the real question isn’t “should I buy it” — it’s “should I buy it now, at full price?” 👀' },
        { type: 'penny', text: 'Want to park it and think it over, or set it up as a savings goal?' },
        {
          type: 'choice',
          options: [
            { label: 'Park it (think it over) 🤔', icon: 'hourglass', run: () => get().parkItem(ZW), goto: 'showcase' },
            { label: 'Save up for it 🎯', variant: 'sage', run: () => get().commitToGoal(ZW, false), goto: 'showcase' },
            { label: 'I’ll decide later', variant: 'secondary', goto: 'showcase' },
          ],
        },
        { type: 'card', id: 'showcase', render: () => <MultiEntryShowcase highlight={LABEL[src].toLowerCase()} /> },
        { type: 'penny', mood: 'happy', text: 'However you shop — in-store, online, or desktop — I’m right there whenever you’re unsure 💛', goto: 'END' },
      ];
    },
    [source],
  );

  if (!source) return <EntryHub onPick={setSource} onClose={() => router.back()} />;

  return <SceneFrame title="Ask Penny" subtitle={`UC-3 · via ${LABEL[source]}`} build={build} finishLabel="Done" />;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  hubBody: { flex: 1, padding: Spacing.xl, alignItems: 'center', gap: Spacing.sm },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    alignSelf: 'stretch',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    marginTop: Spacing.md,
    ...Shadows.soft,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.99 }] },
  entryIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
