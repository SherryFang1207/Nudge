import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { PennyAvatar } from '@/components/PennyAvatar';
import { Screen } from '@/components/Screen';
import { Colors, Spacing } from '@/constants/theme';

/** Temporary screen scaffold used until each UC is built out. */
export function Placeholder({ title, uc, note }: { title: string; uc: string; note: string }) {
  return (
    <Screen>
      <View style={styles.center}>
        <PennyAvatar size={88} mood="thinking" />
        <AppText variant="caption" color={Colors.textTertiary} style={styles.uc}>
          {uc}
        </AppText>
        <AppText variant="title" center>
          {title}
        </AppText>
        <View style={styles.noteRow}>
          <Ionicons name="construct" size={16} color={Colors.textSecondary} />
          <AppText variant="caption" color={Colors.textSecondary}>
            {note}
          </AppText>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: Spacing.sm },
  uc: { letterSpacing: 1, marginTop: Spacing.lg },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, marginTop: Spacing.md },
});
