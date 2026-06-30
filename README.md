# Nudge — pitch demo

> **Nudge is an AI spending companion.** Other money apps record what you spent *after* the fact —
> Nudge helps you pause and think *before* the money leaves your hands. At its center is **Penny**:
> a warm, non-judgmental companion who reads your real spending and speaks up gently at the right moment.

This repo is a **front-end demo for a 5-minute pitch**. It is intentionally *not* production software:
there is **no real bank data, no API wiring, and no LLM** — every transaction, price, and Penny line is
**mock / scripted**. The goal is to bring the use-case procedures to life, beautifully and reliably.

All four UCs share **one dataset**, so the demo tells one connected story:

> Penny greets you → helps confirm & split yesterday's Costco spend (**UC‑1**) → notices the Shein
> pattern and parks a dress in a cooling‑off period (**UC‑2**) → you let it go, and the saved $45 drops
> into your Switch 2 goal (**UC‑4**) → separately, you photo a cookware set in‑store and Penny talks you
> through it (**UC‑3**) → closing on the P1 roadmap.

## Running it (iOS Simulator, macOS)

```bash
npm install
npx expo start --ios     # boots the iOS Simulator and opens the app in Expo Go
```

If a simulator is already booted, you can also press `i` in the Expo terminal. First launch installs
Expo Go into the simulator automatically. Requires Xcode + an iOS simulator runtime.

## Presenting it

- **Start on Home.** The four **Demo Scenes** cards launch each use case; the **What's next** card opens
  the P1 roadmap. You can run them in any order, but the story above flows best.
- **Conversations are tap‑to‑advance.** Tap the **"Tap to continue"** button to reveal Penny's next line;
  decision points show choice buttons. Nothing requires typing on stage.
- **Fast‑forward controls** stand in for the passage of time: a "Fast‑forward 2 days" beat ends the
  cooling‑off timer (UC‑2), and "Fast‑forward to full" tops up the savings jar (UC‑4).
- **Roast mode (BR‑6):** the flame toggle on the **Penny** tab flips Penny to her blunt voice — re‑open
  the cooling‑off scene to see the roast easter egg.
- **Reset between run‑throughs:** **long‑press the ↻ icon** on the Home header to restore the seed data.

## Use cases

| UC | Where | Shows |
|----|-------|-------|
| **UC‑1** Categorize & split | Budget tab → "Check" | Auto‑categorization, confirm flagged transactions, split the Costco bill ($137.19 → Groceries $52.19 + Kitchen Appliances "air fryer" $85.00) |
| **UC‑2** Cooling‑off | Penny tab → "Let's talk about it" | Park an impulse (`wanted`), live 48h timer, grey budget hold, check‑back, dismiss → savings, jar hand‑off |
| **UC‑3** Ask Penny | Home → "Ask Penny for help" | Three entries (photo / share / extension), identify item, ask price, 3‑point untangle, multi‑entry showcase |
| **UC‑4** Save toward a goal | Goals tab → "Add to jar with Penny" | Pace estimate, fill the jar (restraint / action / round‑ups), reconcile vs balance, planned purchase |

Specs live in `docs/` (git‑ignored): the PRD, the shared business rules (`00-business-rules.md`,
BR‑1…BR‑6), and one file per use case.

## Tech

Expo SDK 56 · React Native · TypeScript · Expo Router (file‑based) · Zustand (one shared store whose
actions are the BR‑1 state transitions) · Reanimated + a custom scripted‑scene engine · a bespoke warm
design system (no UI kit). See `src/`:

```
src/
  app/                 # routes: (tabs)/ + modal scenes (categorize, cooling-off, ask, goal, roadmap)
  components/          # design system + chat/ScriptedScene engine
  store/               # Zustand store (BR-1 transitions) + derived selectors
  data/seed.ts         # the single shared mock dataset
  types/domain.ts      # the item state machine and friends
  constants/theme.ts   # palette, fonts, spacing, radius
```
