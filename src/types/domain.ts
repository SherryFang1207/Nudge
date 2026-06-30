/**
 * Nudge domain model.
 *
 * The spine is BR-1: every tracked item carries exactly one purchase status,
 * and that status maps directly to a budget progress-bar segment.
 */

import { Ionicons } from '@expo/vector-icons';

export type IconName = keyof typeof Ionicons.glyphMap;

/** BR-1 item state machine. */
export type ItemStatus = 'wanted' | 'scheduled' | 'bought' | 'dismissed';

/** How an item first reached Penny (UC-1 ingest, UC-3 entry points). */
export type ItemSource = 'transaction' | 'share' | 'photo' | 'extension' | 'manual';

/** BR-3 jar contribution mechanisms (all symbolic — no real money moves). */
export type JarKind = 'restraint' | 'action' | 'roundup' | 'auto';

/** BR-6 tone toggle. */
export type Tone = 'warm' | 'roast';

export interface Category {
  id: string;
  name: string;
  icon: IconName;
  color: string;
}

/** One slice of a split transaction (UC-1 A1). */
export interface Split {
  categoryId: string;
  label?: string; // e.g. "air fryer"
  amount: number;
}

export interface Transaction {
  id: string;
  merchant: string;
  logo: string; // emoji stand-in for a merchant logo
  amount: number; // positive = spend; income is modelled separately
  date: string; // human label, e.g. "Yesterday"
  categoryId: string;
  needsConfirmation?: boolean;
  confirmReason?: string; // e.g. "large amount", "unfamiliar source"
  /** When present, the transaction has item-level granularity (BR-1). Slices conserve `amount`. */
  splits?: Split[];
}

/** A positive cash-in event (BR-2) — read-only, noisy, kept light. */
export interface IncomeEvent {
  id: string;
  source: string;
  amount: number;
  date: string;
}

export interface JarContribution {
  id: string;
  amount: number;
  kind: JarKind;
  label: string; // e.g. "Let the $45 dress go"
  at: string;
}

/** A product Penny is tracking through the BR-1 state machine. */
export interface Item {
  id: string;
  name: string;
  image: string; // emoji stand-in
  price?: number; // BR-5: from a trusted source or user input, never invented
  status: ItemStatus;
  categoryId?: string;
  source: ItemSource;
  /** epoch ms deadline while `wanted` (UC-2 cooling-off). */
  coolingOffEndsAt?: number;
  /** Goal-saving (UC-4). Sum of contributions; symbolic only (BR-3). */
  jarSaved?: number;
  contributions?: JarContribution[];
  /** Goal meant to be saved across months → tracked outside the monthly budget (BR-2 / UC-4 E2). */
  crossMonth?: boolean;
}
