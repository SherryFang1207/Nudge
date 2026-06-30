import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { PennyAvatar } from '@/components/PennyAvatar';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';

function SectionCard({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <Card style={styles.section}>
      <View style={styles.badge}>
        <AppText variant="caption" weight="bold" color={Colors.primaryDark}>
          P1 · COMING SOON
        </AppText>
      </View>
      <AppText variant="heading">{title}</AppText>
      <AppText variant="caption" color={Colors.textSecondary}>
        {desc}
      </AppText>
      <View style={styles.visual}>{children}</View>
    </Card>
  );
}

export default function RoadmapScreen() {
  const router = useRouter();

  return (
    <Screen scroll edges={['top']}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <AppText variant="caption" color={Colors.textSecondary}>
            THE ROADMAP
          </AppText>
          <AppText variant="title">What’s next ✨</AppText>
        </View>
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <Ionicons name="close" size={24} color={Colors.textSecondary} />
        </Pressable>
      </View>

      {/* Penny customization */}
      <SectionCard
        title="Dress up Penny"
        desc="Unlock outfits, accessories, and skin tones — earned by hitting real habit goals, never by just opening the app.">
        <View style={styles.pennyRow}>
          {(['happy', 'wink', 'celebrate', 'thinking'] as const).map((m, i) => (
            <View key={m} style={[styles.pennySlot, i === 0 && styles.pennySlotOn]}>
              <PennyAvatar size={44} mood={m} />
            </View>
          ))}
        </View>
        <View style={styles.tokenPill}>
          <AppText variant="caption" weight="bold" color={Colors.text}>
            🪙 240 tokens
          </AppText>
        </View>
      </SectionCard>

      {/* Card / theme customization */}
      <SectionCard
        title="Make it yours"
        desc="Beautiful card faces and themes — aesthetic-first, so linking your bank feels delightful, not clinical.">
        <View style={styles.cardsRow}>
          {[
            [Colors.primary, Colors.butter],
            [Colors.scheduled, Colors.sage],
            [Colors.primaryDark, Colors.primarySoft],
          ].map((c, i) => (
            <View key={i} style={[styles.miniCard, { backgroundColor: c[0] }]}>
              <View style={[styles.miniChip, { backgroundColor: c[1] }]} />
              <AppText variant="caption" weight="bold" color={Colors.white}>
                NUDGE
              </AppText>
            </View>
          ))}
        </View>
      </SectionCard>

      {/* Widgets */}
      <SectionCard
        title="Penny, everywhere"
        desc="Home-screen and lock-screen widgets keep Penny’s gentle, omnipresent presence with you.">
        <View style={styles.widgetRow}>
          <View style={styles.widget}>
            <PennyAvatar size={32} mood="happy" />
            <AppText variant="caption" weight="bold">
              3 impulses resisted
            </AppText>
            <AppText variant="caption" color={Colors.textTertiary}>
              this week 🌱
            </AppText>
          </View>
          <View style={[styles.widget, styles.widgetDark]}>
            <AppText variant="label" weight="bold" color={Colors.white}>
              Switch 2
            </AppText>
            <View style={styles.widgetBar}>
              <View style={styles.widgetBarFill} />
            </View>
            <AppText variant="caption" color={Colors.primarySoft}>
              $245 / $520
            </AppText>
          </View>
        </View>
      </SectionCard>

      <Card flat style={styles.moat}>
        <Ionicons name="shield-checkmark" size={20} color={Colors.sage} />
        <AppText variant="caption" color={Colors.textSecondary} style={{ flex: 1 }}>
          Every reward is tied to real behaviour change — completing a cooling-off, resisting an impulse — never streak anxiety or “opened the app 7 days in a row.”
        </AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: Spacing.md, marginBottom: Spacing.lg },
  section: { gap: Spacing.sm, marginBottom: Spacing.lg },
  badge: { alignSelf: 'flex-start', backgroundColor: Colors.primarySoft, paddingHorizontal: Spacing.md, paddingVertical: 4, borderRadius: Radius.pill },
  visual: { marginTop: Spacing.md },
  pennyRow: { flexDirection: 'row', gap: Spacing.sm },
  pennySlot: { padding: Spacing.sm, borderRadius: Radius.md, backgroundColor: Colors.surfaceSunken, borderWidth: 2, borderColor: 'transparent' },
  pennySlotOn: { borderColor: Colors.primary, backgroundColor: Colors.primarySoft },
  tokenPill: { alignSelf: 'flex-start', marginTop: Spacing.md, backgroundColor: Colors.butter, paddingHorizontal: Spacing.md, paddingVertical: 6, borderRadius: Radius.pill },
  cardsRow: { flexDirection: 'row', gap: Spacing.md },
  miniCard: { flex: 1, height: 72, borderRadius: Radius.md, padding: Spacing.sm, justifyContent: 'space-between' },
  miniChip: { width: 22, height: 16, borderRadius: 4 },
  widgetRow: { flexDirection: 'row', gap: Spacing.md },
  widget: { flex: 1, backgroundColor: Colors.surfaceSunken, borderRadius: Radius.md, padding: Spacing.md, gap: 4, alignItems: 'flex-start' },
  widgetDark: { backgroundColor: Colors.text, justifyContent: 'center' },
  widgetBar: { alignSelf: 'stretch', height: 8, borderRadius: 4, backgroundColor: Colors.textSecondary, overflow: 'hidden', marginVertical: 4 },
  widgetBarFill: { width: '47%', height: '100%', backgroundColor: Colors.primary },
  moat: { flexDirection: 'row', gap: Spacing.md, alignItems: 'center', backgroundColor: Colors.sageSoft },
});
