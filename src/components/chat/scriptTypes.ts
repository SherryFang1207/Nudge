import { ReactNode } from 'react';

import { PennyMood } from '@/components/PennyAvatar';

/**
 * A scripted conversation = an ordered list of Steps. The player reveals one
 * "message" per tap; `action` steps run silently between messages; `choice`
 * steps pause for a button tap and may branch via `goto`.
 */

export interface PennyStep {
  type: 'penny';
  text: string;
  mood?: PennyMood;
  id?: string;
}

export interface UserStep {
  type: 'user';
  text: string;
  id?: string;
}

/** Inline rich content rendered in the transcript (product card, budget bar, jar…). */
export interface CardStep {
  type: 'card';
  render: () => ReactNode;
  id?: string;
}

/** Silent side effect (usually a store mutation); auto-advances. */
export interface ActionStep {
  type: 'action';
  run: () => void;
  id?: string;
}

export interface ChoiceOption {
  label: string;
  icon?: string; // Ionicons name
  variant?: 'primary' | 'secondary' | 'sage';
  run?: () => void;
  goto?: string; // jump to a step with this id
}

export interface ChoiceStep {
  type: 'choice';
  prompt?: string;
  options: ChoiceOption[];
  id?: string;
}

export type Step = PennyStep | UserStep | CardStep | ActionStep | ChoiceStep;
