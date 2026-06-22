# Implementation Plan

## Build philosophy

Build the game as a **data-driven comedy card game**, not as a heavy game engine project. React Native is enough because the main loop is screens, buttons, cards, timers, local storage, and fun feedback.

## Phase 1 — Project setup

Goal: clean Expo TypeScript app with assets and docs.

Deliverables:
- Expo app runs on phone/emulator.
- `AGENTS.md` exists in project root.
- Assets copied into `/assets`.
- Content JSON copied into `src/content`.

Codex should not write gameplay yet in this phase.

## Phase 2 — Visual system

Goal: make the app visually match the reference board.

Build:
- `tokens.ts` from `design_tokens.json`
- `ScreenShell`
- `AppButton`
- `MeterBar`
- `TimerBar`
- `ExcuseCard`
- `NPCPortrait`
- `StatDeltaRow`

Acceptance check:
- Buttons look chunky.
- Cards are cream/white with shadows.
- Backgrounds are dark navy or comic gradients.
- Text is large and readable.

## Phase 3 — Static screen shell

Goal: every major screen exists before gameplay logic.

Screens:
1. Splash
2. Home
3. Mode Selection
4. Game Play
5. Excuse Builder
6. Result Success/Fail
7. Game Over
8. Story Map
9. Characters
10. Hall of Shame
11. Settings

Acceptance check:
- You can navigate through all screens with temporary buttons.
- Screens look close to `assets/reference/screens`.

## Phase 4 — Game engine

Goal: pure TypeScript game logic before wiring UI.

Core data:
- NPCs
- Situations
- Excuse cards
- Results

Core functions:
- `getRandomSituation()`
- `getNpcForSituation()`
- `calculateExcuseResult()`
- `getTimerForRound()`
- `applyResultToSession()`
- `isGameOver()`

Scoring idea:

```text
basePower = cause.believability + emotion.believability + proof.proof
riskPenalty = average card risk
npcBonus = +10 when cards match NPC likes, -10 when they match NPC hates
speedBonus = remainingSeconds * 5
suspicionDelta = situation.baseSuspicion + riskPenalty - basePower/5 - npcBonus
scoreDelta = 100 + speedBonus + comboBonus - max(0, suspicionDelta)
```

Keep the math simple and tune after playtesting.

## Phase 5 — Playable MVP loop

Goal: full run from start to game over.

Flow:

```text
Home → Mode Selection → Game Play → Excuse Builder → Result → Next Round → Game Over
```

Rules:
- Start suspicion at 0.
- Every wrong/weak excuse increases suspicion.
- Every strong excuse reduces or barely increases suspicion.
- Suspicion >= 100 ends the run.
- Score and best score persist.

Acceptance check:
- You can play 3–10 rounds.
- You can lose.
- You can restart.
- Best score saves.

## Phase 6 — Feel and comedy polish

Add:
- haptics
- button press feedback
- timer warning
- selected-card state
- funny NPC reaction lines
- success/fail animation
- game over punchline

Acceptance check:
- Losing is funny.
- Success feels rewarding.
- Timer creates pressure.

## Phase 7 — Retention features

Only after MVP feels fun:
- Daily Disaster
- Story chapters
- unlockable NPCs
- Hall of Shame share card
- local achievements
- tutorial

## Phase 8 — Monetization later

Do not add monetization until the game is fun.

Best placements later:
- Rewarded ad: one revive called `One More Lie`
- Rewarded ad: extra proof card
- Optional cosmetic themes
- No-ads purchase

Avoid interstitials during jokes/results.

## Phase 9 — Play Store prep

Later tasks:
- App icon polish
- Splash screen polish
- Privacy policy
- Store screenshots
- Content rating questionnaire
- Internal testing track
- Crash/error monitoring

## First playtest target

The first prototype is successful if a player says:

> “One more round, I want to see the next stupid situation.”
