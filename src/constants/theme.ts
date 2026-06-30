/**
 * Nudge design tokens.
 *
 * Warm, soft, character-driven — the opposite of a cold finance dashboard.
 * One light theme only (the demo is presented in a controlled setting).
 */

import { Platform } from 'react-native';

/** Brand + UI palette. */
export const Colors = {
  // surfaces
  background: '#FFF8F0', // warm cream
  surface: '#FFFFFF',
  surfaceAlt: '#FFF1E6', // soft peach tint for cards/sections
  surfaceSunken: '#F6ECE2',

  // brand
  primary: '#FF9E80', // peach / coral — Penny's signature
  primaryDark: '#F2785C',
  primarySoft: '#FFE3D6',

  // accent
  sage: '#A8C3A0', // calm green for "saved / on track"
  sageSoft: '#E4EFE0',
  butter: '#FFD79A', // warm highlight / tokens

  // text
  text: '#3A2E28', // warm near-black (brown-ink)
  textSecondary: '#8A786C', // muted brown
  textTertiary: '#B7A99C',
  textOnPrimary: '#FFFFFF',

  // item state-machine colors (BR-1) → progress bar segments
  pending: '#C9BFB5', // grey — `wanted` (tentative hold)
  pendingSoft: '#EAE3DB',
  scheduled: '#6FA8DC', // blue — `scheduled` (planned)
  scheduledSoft: '#DCEBF8',
  spent: '#7FB77E', // green — `bought` (spent)
  spentSoft: '#E1F0E0',

  // utility
  border: '#F0E4D8',
  warning: '#E8A33D', // "needs confirmation" marker
  warningSoft: '#FBEBD2',
  shadow: '#3A2E28',
  white: '#FFFFFF',
} as const;

export type ColorName = keyof typeof Colors;

/** Nunito (loaded in the root layout). Falls back to system rounded before load. */
export const Fonts = {
  regular: 'Nunito_400Regular',
  medium: 'Nunito_500Medium',
  semibold: 'Nunito_600SemiBold',
  bold: 'Nunito_700Bold',
  extrabold: 'Nunito_800ExtraBold',
  // platform fallback used until fonts finish loading
  fallback: Platform.select({ ios: 'ui-rounded', default: 'System' }),
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const FontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
  xxxl: 36,
} as const;

/** Reusable soft shadow for cards. */
export const Shadows = {
  card: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  soft: {
    shadowColor: Colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
} as const;
