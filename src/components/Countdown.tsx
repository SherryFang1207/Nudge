import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Colors, Radius, Spacing } from '@/constants/theme';

interface CountdownProps {
  /** epoch ms when the cooling-off period ends. */
  endsAt: number;
  compact?: boolean;
}

function format(msLeft: number) {
  const clamped = Math.max(0, msLeft);
  const totalSec = Math.floor(clamped / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

/** Live HH:MM:SS countdown for a cooling-off timer (UC-2). */
export function Countdown({ endsAt, compact }: CountdownProps) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = endsAt - now;
  const ready = left <= 0;

  return (
    <View style={[styles.chip, compact && styles.compact, ready && styles.ready]}>
      <AppText variant="mono" color={ready ? Colors.sage : Colors.primaryDark}>
        {ready ? 'time’s up ⏰' : format(left)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
  },
  compact: { paddingVertical: 2 },
  ready: { backgroundColor: Colors.sageSoft },
});
