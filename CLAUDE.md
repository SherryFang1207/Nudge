# Nudge demo — working notes

A front-end-only pitch demo (see `README.md`). **No real data, no API, no LLM** — everything is mock
or scripted. Specs are in `docs/` (git-ignored): the PRD and `UC Spec/` (business rules BR-1…BR-6 +
one file per use case). Read those before changing behavior.

## Conventions
- **One shared store.** `src/store/useStore.ts` (Zustand) is the single source of truth; its actions ARE
  the BR-1 state-machine transitions (`park`, `commitToGoal`, `dismiss`, `buy`, `splitTransaction`,
  `addToJar`). Budget/jar views are derived in `src/store/selectors.ts`. The seed data is `src/data/seed.ts`.
- **Scripted scenes.** Every Penny conversation is a `Step[]` played by `components/chat/ScriptedScene`
  inside a `SceneFrame` (header + confetti). Steps: `penny` / `user` / `card` (inline rich content) /
  `action` (silent store mutation) / `choice` (branch via `goto`, `goto:'END'` ends). See the existing
  scenes in `src/app/*.tsx` for the pattern; keep prices from fixtures/user input, never invented (BR-5).
- **Design system, no UI kit.** Use `AppText`, `Card`, `Button`, `Screen` and the tokens in
  `constants/theme.ts` (warm cream/peach/sage palette, Nunito). Status colors map to BR-1:
  grey=`wanted`, blue=`scheduled`, green=`bought`.
- Run `npx tsc --noEmit` before committing. Library docs: this is Expo SDK 56 — check
  https://docs.expo.dev/versions/v56.0.0/ rather than relying on memory.
