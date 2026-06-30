import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { PennyAvatar } from '@/components/PennyAvatar';
import { ProductCard } from '@/components/ProductCard';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { useStore } from '@/store/useStore';

export default function PennyScreen() {
  const router = useRouter();
  const items = useStore((s) => s.items);
  const tone = useStore((s) => s.tone);
  const setTone = useStore((s) => s.setTone);

  const thinking = items.filter((it) => it.status === 'wanted');

  return (
    <Screen scroll>
      <View style={styles.header}>
        <PennyAvatar size={56} mood={tone === 'roast' ? 'roast' : 'happy'} />
        <View style={styles.headerText}>
          <AppText variant="title">Penny</AppText>
          <AppText variant="caption" color={Colors.textSecondary}>
            your spending companion
          </AppText>
        </View>
        <Pressable
          onPress={() => setTone(tone === 'warm' ? 'roast' : 'warm')}
          style={[styles.tone, tone === 'roast' && styles.toneOn]}>
          <Ionicons name="flame" size={14} color={tone === 'roast' ? Colors.white : Colors.textTertiary} />
          <AppText variant="caption" weight="bold" color={tone === 'roast' ? Colors.white : Colors.textTertiary}>
            Roast
          </AppText>
        </Pressable>
      </View>

      {/* Proactive opener (UC-2 entry) */}
      <Card style={styles.opener}>
        <View style={styles.openerTop}>
          <PennyAvatar size={36} mood="thinking" />
          <AppText variant="body" style={styles.openerText}>
            I noticed <AppText variant="body" weight="bold">2 Shein orders</AppText> this week, ~$180. Want to think one of them through together?
          </AppText>
        </View>
        <Button label="Let’s talk about it" icon={<Ionicons name="chatbubble-ellipses" size={16} color={Colors.textOnPrimary} />} onPress={() => router.push('/cooling-off')} full />
      </Card>

      <AppText variant="label" color={Colors.textSecondary} style={styles.sectionLabel}>
        THINKING ABOUT IT 🤔
      </AppText>

      {thinking.length === 0 ? (
        <Card flat style={styles.empty}>
          <AppText variant="body" color={Colors.textSecondary} center>
            Nothing on hold right now.
          </AppText>
          <AppText variant="caption" color={Colors.textTertiary} center>
            Items you’re unsure about wait here on a cooling-off timer.
          </AppText>
        </Card>
      ) : (
        thinking.map((it) => (
          <View key={it.id} style={styles.thinkingItem}>
            <ProductCard item={it} showCountdown />
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingTop: Spacing.md, marginBottom: Spacing.lg },
  headerText: { flex: 1, gap: 2 },
  tone: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  toneOn: { backgroundColor: Colors.primaryDark, borderColor: Colors.primaryDark },
  opener: { gap: Spacing.lg, backgroundColor: Colors.surfaceAlt, marginBottom: Spacing.xl },
  openerTop: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  openerText: { flex: 1 },
  sectionLabel: { marginBottom: Spacing.md, letterSpacing: 1 },
  empty: { gap: Spacing.xs, paddingVertical: Spacing.xl, backgroundColor: Colors.surfaceSunken },
  thinkingItem: { marginBottom: Spacing.md },
});
