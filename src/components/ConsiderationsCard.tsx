import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { Colors, Radius, Spacing } from '@/constants/theme';

interface Consideration {
  tone: 'good' | 'warn' | 'time';
  title: string;
  detail: string;
}

const STYLE = {
  good: { icon: 'checkmark-circle' as const, color: Colors.sage },
  warn: { icon: 'alert-circle' as const, color: Colors.warning },
  time: { icon: 'time' as const, color: Colors.scheduled },
};

/** Breaks a vague "should I buy this?" into a few clear sub-questions (UC-3 step 4). */
export function ConsiderationsCard({ items }: { items: Consideration[] }) {
  return (
    <Card style={styles.card}>
      <AppText variant="label" color={Colors.textSecondary}>
        LET’S THINK IT THROUGH
      </AppText>
      {items.map((c, i) => {
        const s = STYLE[c.tone];
        return (
          <View key={i} style={styles.row}>
            <View style={[styles.iconWrap, { backgroundColor: s.color + '22' }]}>
              <Ionicons name={s.icon} size={18} color={s.color} />
            </View>
            <View style={styles.body}>
              <AppText variant="label" weight="bold">
                {c.title}
              </AppText>
              <AppText variant="caption" color={Colors.textSecondary}>
                {c.detail}
              </AppText>
            </View>
          </View>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: Spacing.md },
  row: { flexDirection: 'row', gap: Spacing.md, alignItems: 'flex-start' },
  iconWrap: { width: 34, height: 34, borderRadius: Radius.sm, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: 2 },
});
