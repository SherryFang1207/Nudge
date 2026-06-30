import Animated, { FadeInDown } from 'react-native-reanimated';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { PennyAvatar, PennyMood } from '@/components/PennyAvatar';
import { Colors, Radius, Spacing } from '@/constants/theme';

interface ChatBubbleProps {
  from: 'penny' | 'user';
  text: string;
  mood?: PennyMood;
  showAvatar?: boolean;
}

/** A single chat message. Penny on the left (with avatar), user on the right. */
export function ChatBubble({ from, text, mood = 'happy', showAvatar = true }: ChatBubbleProps) {
  const isPenny = from === 'penny';
  return (
    <Animated.View
      entering={FadeInDown.springify().damping(18).mass(0.6)}
      style={[styles.row, isPenny ? styles.rowPenny : styles.rowUser]}>
      {isPenny && (
        <View style={styles.avatar}>{showAvatar ? <PennyAvatar size={36} mood={mood} /> : null}</View>
      )}
      <View style={[styles.bubble, isPenny ? styles.pennyBubble : styles.userBubble]}>
        <AppText variant="body" color={isPenny ? Colors.text : Colors.textOnPrimary}>
          {text}
        </AppText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    maxWidth: '100%',
  },
  rowPenny: { justifyContent: 'flex-start' },
  rowUser: { justifyContent: 'flex-end' },
  avatar: { width: 36 },
  bubble: { maxWidth: '78%', paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg, borderRadius: Radius.lg },
  pennyBubble: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  userBubble: { backgroundColor: Colors.primary, borderTopRightRadius: Radius.sm },
});
