import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { ChatBubble } from '@/components/chat/ChatBubble';
import { ChoiceStep, Step } from '@/components/chat/scriptTypes';
import { Colors, Spacing } from '@/constants/theme';

interface ScriptedSceneProps {
  script: Step[];
  /** Called when the scene ends (automatically, or via the finish button). */
  onComplete?: () => void;
  /** When set, the end of the scene shows this button instead of auto-completing. */
  finishLabel?: string;
  /** Reset/replay key — changing it restarts the scene. */
  replayKey?: number;
}

/** Anything that gets pushed into the visible transcript. */
type Rendered = { key: string; node: Step };

/**
 * Tap-to-advance conversation player. One tap reveals the next message;
 * `action` steps run silently in between; `choice` steps wait for a button.
 */
export function ScriptedScene({ script, onComplete, finishLabel, replayKey = 0 }: ScriptedSceneProps) {
  const idIndex = useMemo(() => {
    const m: Record<string, number> = {};
    script.forEach((s, i) => {
      if (s.id) m[s.id] = i;
    });
    return m;
  }, [script]);

  const [shown, setShown] = useState<Rendered[]>([]);
  const [choice, setChoice] = useState<ChoiceStep | null>(null);
  const [ended, setEnded] = useState(false);
  const cursor = useRef(0); // next script index to process
  const seq = useRef(0); // unique keys
  const scrollRef = useRef<ScrollView>(null);

  /** Process steps from `cursor` until one visible message is shown or a choice/end is hit. */
  const reveal = useCallback(() => {
    let i = cursor.current;
    const additions: Rendered[] = [];
    while (i < script.length) {
      const step = script[i];
      if (step.type === 'action') {
        step.run();
        i += 1;
        continue;
      }
      if (step.type === 'choice') {
        cursor.current = i; // stay on the choice until resolved
        setChoice(step);
        if (additions.length) setShown((prev) => [...prev, ...additions]);
        return;
      }
      // visible message (penny / user / card)
      additions.push({ key: `s${seq.current++}`, node: step });
      if (step.goto === 'END') i = script.length;
      else if (step.goto != null) i = idIndex[step.goto] ?? i + 1;
      else i += 1;
      break; // one message per reveal
    }
    cursor.current = i;
    if (additions.length) setShown((prev) => [...prev, ...additions]);
    if (i >= script.length) setEnded(true);
  }, [script, idIndex]);

  // (re)start when the script or replayKey changes
  useEffect(() => {
    cursor.current = 0;
    seq.current = 0;
    setShown([]);
    setChoice(null);
    setEnded(false);
    // reveal the first message on next tick so state resets land first
    const t = setTimeout(reveal, 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [script, replayKey]);

  // auto-complete when there's no explicit finish button
  useEffect(() => {
    if (ended && !finishLabel) onComplete?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ended, finishLabel]);

  const handleTapAdvance = () => {
    if (choice || ended) return; // must pick an option / scene over
    reveal();
  };

  const handleChoice = (opt: ChoiceStep['options'][number]) => {
    opt.run?.();
    const next = opt.goto != null ? idIndex[opt.goto] ?? cursor.current + 1 : cursor.current + 1;
    cursor.current = next;
    setChoice(null);
    // reveal after the choice resolves
    setTimeout(reveal, 0);
  };

  return (
    <View style={styles.root}>
      <Pressable style={styles.flex} onPress={handleTapAdvance} disabled={!!choice}>
        <ScrollView
          ref={scrollRef}
          style={styles.flex}
          contentContainerStyle={styles.transcript}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}>
          {shown.map(({ key, node }) => (
            <RenderStep key={key} step={node} />
          ))}
        </ScrollView>
      </Pressable>

      <View style={styles.footer}>
        {choice ? (
          <Animated.View entering={FadeIn} style={styles.choices}>
            {choice.prompt && (
              <AppText variant="caption" color={Colors.textSecondary} center style={styles.prompt}>
                {choice.prompt}
              </AppText>
            )}
            {choice.options.map((opt, idx) => (
              <Button
                key={idx}
                label={opt.label}
                variant={opt.variant ?? (idx === 0 ? 'primary' : 'secondary')}
                full
                icon={opt.icon ? <Ionicons name={opt.icon as never} size={16} color={Colors.text} /> : undefined}
                onPress={() => handleChoice(opt)}
              />
            ))}
          </Animated.View>
        ) : ended ? (
          finishLabel ? (
            <Animated.View entering={FadeIn}>
              <Button label={finishLabel} variant="sage" full onPress={() => onComplete?.()} />
            </Animated.View>
          ) : null
        ) : (
          <Pressable onPress={handleTapAdvance} style={({ pressed }) => [styles.continue, pressed && styles.continuePressed]}>
            <AppText variant="label" weight="bold" color={Colors.primaryDark}>
              Tap to continue
            </AppText>
            <Ionicons name="arrow-forward-circle" size={18} color={Colors.primaryDark} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

function RenderStep({ step }: { step: Step }) {
  if (step.type === 'penny') return <ChatBubble from="penny" text={step.text} mood={step.mood} />;
  if (step.type === 'user') return <ChatBubble from="user" text={step.text} />;
  if (step.type === 'card')
    return (
      <Animated.View entering={FadeIn.duration(280)} style={styles.cardWrap}>
        {step.render()}
      </Animated.View>
    );
  return null;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  transcript: { padding: Spacing.lg, paddingBottom: Spacing.xl, flexGrow: 1, justifyContent: 'flex-end' },
  cardWrap: { marginBottom: Spacing.md },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.background,
  },
  choices: { gap: Spacing.sm },
  prompt: { marginBottom: Spacing.xs },
  continue: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: 999,
    backgroundColor: Colors.primarySoft,
  },
  continuePressed: { opacity: 0.7 },
});
