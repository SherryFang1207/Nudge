import { Text, TextProps, StyleSheet } from 'react-native';

import { Colors, Fonts, FontSize } from '@/constants/theme';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'label' | 'caption' | 'mono';
type Weight = 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold';

interface AppTextProps extends TextProps {
  variant?: Variant;
  weight?: Weight;
  color?: string;
  center?: boolean;
}

const VARIANT: Record<Variant, { fontSize: number; lineHeight: number; weight: Weight }> = {
  display: { fontSize: FontSize.xxxl, lineHeight: 42, weight: 'extrabold' },
  title: { fontSize: FontSize.xxl, lineHeight: 34, weight: 'bold' },
  heading: { fontSize: FontSize.xl, lineHeight: 28, weight: 'bold' },
  body: { fontSize: FontSize.md, lineHeight: 24, weight: 'regular' },
  label: { fontSize: FontSize.sm, lineHeight: 20, weight: 'semibold' },
  caption: { fontSize: FontSize.xs, lineHeight: 16, weight: 'medium' },
  mono: { fontSize: FontSize.sm, lineHeight: 20, weight: 'bold' },
};

/** App-wide text with Nunito + warm ink color baked in. */
export function AppText({
  variant = 'body',
  weight,
  color = Colors.text,
  center,
  style,
  ...rest
}: AppTextProps) {
  const v = VARIANT[variant];
  return (
    <Text
      style={[
        {
          fontFamily: Fonts[weight ?? v.weight],
          fontSize: v.fontSize,
          lineHeight: v.lineHeight,
          color,
        },
        center && styles.center,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
});
