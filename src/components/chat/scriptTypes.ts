import { ReactNode } from 'react';

import { PennyMood } from '@/components/PennyAvatar';

/**
 * A scripted conversation = an ordered list of Steps. The player reveals one
 * "message" per tap; `action` steps run silently between messages; `choice`
 * steps pause for a button tap and may branch via `goto`.
 */

/** A visible step may jump after being shown; `'END'` finishes the scene. */
interface Jumpable {
  id?: string;
  goto?: string;
}

export interface PennyStep extends Jumpable {
  type: 'penny';
  text: string;
  mood?: PennyMood;
}

export interface UserStep extends Jumpable {
  type: 'user';
  text: string;
}

/** Inline rich content rendered in the transcript (product card, budget bar, jar…). */
export interface CardStep extends Jumpable {
  type: 'card';
  render: () => ReactNode;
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
