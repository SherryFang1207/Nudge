import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Confetti } from '@/components/Confetti';
import { ScriptedScene } from '@/components/chat/ScriptedScene';
import { Step } from '@/components/chat/scriptTypes';
import { Colors, Spacing } from '@/constants/theme';

export interface SceneApi {
  fireConfetti: () => void;
  replay: () => void;
  close: () => void;
}

interface SceneFrameProps {
  title: string;
  subtitle?: string;
  /** Build the script; receives helpers for confetti / replay / close. */
  build: (api: SceneApi) => Step[];
  finishLabel?: string;
  /** Defaults to router.back(). */
  onFinish?: () => void;
}

/** Shared chrome for a Penny scene: header, the scripted player, confetti overlay. */
export function SceneFrame({ title, subtitle, build, finishLabel, onFinish }: SceneFrameProps) {
  const router = useRouter();
  const [play, setPlay] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const close = () => (onFinish ? onFinish() : router.back());

  const api: SceneApi = useMemo(
    () => ({
      fireConfetti: () => setPlay((p) => p + 1),
      replay: () => setReplayKey((r) => r + 1),
      close,
    }),
    // close is stable enough for the demo
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // rebuild when replaying so fresh closures/ids are used
  const script = useMemo(() => build(api), [api, replayKey, build]);

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <AppText variant="heading">{title}</AppText>
          {subtitle && (
            <AppText variant="caption" color={Colors.textSecondary}>
              {subtitle}
            </AppText>
          )}
        </View>
        <Pressable onPress={api.replay} hitSlop={10} style={styles.iconBtn}>
          <Ionicons name="refresh" size={20} color={Colors.textSecondary} />
        </Pressable>
        <Pressable onPress={close} hitSlop={10} style={styles.iconBtn}>
          <Ionicons name="close" size={22} color={Colors.textSecondary} />
        </Pressable>
      </View>

      <ScriptedScene
        script={script}
        replayKey={replayKey}
        finishLabel={finishLabel}
        onComplete={close}
      />

      <Confetti play={play} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerText: { flex: 1 },
  iconBtn: { padding: Spacing.xs },
});
