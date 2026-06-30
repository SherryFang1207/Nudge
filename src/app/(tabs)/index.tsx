import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { PennyAvatar } from '@/components/PennyAvatar';
import { Screen } from '@/components/Screen';
import { Colors, Radius, Spacing } from '@/constants/theme';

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
  greeting: { backgroundColor: Colors.surfaceAlt, marginBottom: Spacing.xl },
  sectionLabel: { marginBottom: Spacing.md, letterSpacing: 1 },
  scene: { flexDirection: 'row', alignItems: 'center', gap: Spacing.lg, marginBottom: Spacing.md },
  sceneIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sceneBody: { flex: 1, gap: 2 },
});
