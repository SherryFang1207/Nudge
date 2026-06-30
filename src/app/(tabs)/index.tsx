import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { PennyAvatar } from '@/components/PennyAvatar';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { useStore } from '@/store/useStore';

interface Scene {
  uc: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  href: string;
}

const SCENES: Scene[] = [
  {
    uc: 'UC-1',
    title: 'Categorize & split',
    subtitle: 'Penny confirms yesterday’s spending',
    icon: 'pie-chart',
    tint: Colors.scheduledSoft,
    href: '/budget',
  },
  {
    uc: 'UC-2',
    title: 'Cooling-off period',
    subtitle: 'Park an impulse, give the pause back',
    icon: 'hourglass',
    tint: Colors.pendingSoft,
    href: '/penny',
  },
  {
    uc: 'UC-3',
    title: 'Ask Penny for help',
    subtitle: 'Photo · share · extension',
    icon: 'camera',
    tint: Colors.primarySoft,
    href: '/ask',
  },
  {
    uc: 'UC-4',
    title: 'Save toward a goal',
    subtitle: 'Switch 2 jar — symbolic saving',
    icon: 'flag',
    tint: Colors.sageSoft,
    href: '/goals',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const resetDemo = useStore((s) => s.resetDemo);

  const handleReset = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    resetDemo();
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <PennyAvatar size={72} mood="happy" />
        <View style={styles.headerText}>
          <AppText variant="caption" color={Colors.textSecondary}>
            NUDGE · with Penny
          </AppText>
          <AppText variant="title">Good morning ☀️</AppText>
        </View>
        {/* presenter control: long-press to reset the demo between run-throughs */}
        <Pressable onLongPress={handleReset} delayLongPress={500} hitSlop={10} style={styles.reset}>
          <Ionicons name="refresh-circle-outline" size={26} color={Colors.textTertiary} />
        </Pressable>
      </View>

      <Card style={styles.greeting}>
        <AppText variant="body">
          I’ve sorted out yesterday’s spending for you. There are{' '}
          <AppText variant="body" weight="bold" color={Colors.primaryDark}>
            3 I’m not totally sure about
          </AppText>{' '}
          though — mind helping me check them in a bit? 💛
        </AppText>
      </Card>

      <View style={styles.dailyRow}>
        <Ionicons name="sparkles" size={14} color={Colors.sage} />
        <AppText variant="caption" color={Colors.textSecondary} style={{ flex: 1 }}>
          You skipped that late-night takeout yesterday — I saw that. Nicely done 🌱
        </AppText>
      </View>

      <AppText variant="label" color={Colors.textSecondary} style={styles.sectionLabel}>
        DEMO SCENES
      </AppText>

      {SCENES.map((s) => (
        <Card key={s.uc} onPress={() => router.push(s.href as never)} style={styles.scene}>
          <View style={[styles.sceneIcon, { backgroundColor: s.tint }]}>
            <Ionicons name={s.icon} size={22} color={Colors.text} />
          </View>
          <View style={styles.sceneBody}>
            <AppText variant="caption" color={Colors.textTertiary}>
              {s.uc}
            </AppText>
            <AppText variant="heading">{s.title}</AppText>
            <AppText variant="caption" color={Colors.textSecondary}>
              {s.subtitle}
            </AppText>
          </View>
          <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
        </Card>
      ))}

      <Card onPress={() => router.push('/roadmap')} style={styles.roadmap}>
        <View style={[styles.sceneIcon, { backgroundColor: Colors.butter }]}>
          <Ionicons name="sparkles" size={22} color={Colors.text} />
        </View>
        <View style={styles.sceneBody}>
          <AppText variant="caption" color={Colors.textTertiary}>
            P1 · ROADMAP
          </AppText>
          <AppText variant="heading">What’s next ✨</AppText>
          <AppText variant="caption" color={Colors.textSecondary}>
            Penny skins · card themes · widgets
          </AppText>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    paddingTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  headerText: { flex: 1, gap: 2 },
  reset: { padding: 2 },
  greeting: { backgroundColor: Colors.surfaceAlt, marginBottom: Spacing.md },
  dailyRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.xl, paddingHorizontal: Spacing.xs },
  sectionLabel: { marginBottom: Spacing.md, letterSpacing: 1 },
  scene: { flexDirection: 'row', alignItems: 'center', gap: Spacing.lg, marginBottom: Spacing.md },
  roadmap: { flexDirection: 'row', alignItems: 'center', gap: Spacing.lg, marginTop: Spacing.sm, backgroundColor: Colors.surfaceAlt },
  sceneIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sceneBody: { flex: 1, gap: 2 },
});
