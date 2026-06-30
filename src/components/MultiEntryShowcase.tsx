import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Colors, Radius, Spacing } from '@/constants/theme';

const ENTRIES = [
  { icon: 'camera' as const, label: 'Photo', sub: 'in-store' },
  { icon: 'link' as const, label: 'Share', sub: 'online' },
  { icon: 'extension-puzzle' as const, label: 'Extension', sub: 'desktop' },
];

/** The closing "Penny is always reachable" product-vision visual (UC-3). */
export function MultiEntryShowcase({ highlight }: { highlight?: string }) {
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        {ENTRIES.map((e) => {
          const on = highlight === e.label.toLowerCase();
          return (
            <View key={e.label} style={styles.entry}>
              <View style={[styles.iconWrap, on && styles.iconOn]}>
                <Ionicons name={e.icon} size={26} color={on ? Colors.white : Colors.primaryDark} />
              </View>
              <AppText variant="label" weight="bold">
                {e.label}
              </AppText>
              <AppText variant="caption" color={Colors.textTertiary}>
                {e.sub}
              </AppText>
            </View>
          );
        })}
      </View>
      <AppText variant="caption" color={Colors.textSecondary} center>
        In-store photo, online share, desktop extension — whenever you’re unsure, Penny’s right there.
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.lg, alignItems: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-around', alignSelf: 'stretch' },
  entry: { alignItems: 'center', gap: 4 },
  iconWrap: {
    width: 58,
    height: 58,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  iconOn: { backgroundColor: Colors.primary },
});
