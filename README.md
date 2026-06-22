# Bach Gaya! — Excuse Factory Codex Handoff Pack

This pack contains the visual references, starter art assets, data schema, sample content, and Codex prompts for implementing the game in **React Native + Expo + TypeScript**.

## What is inside

- `assets/reference/full-ui-board.png` — the full UI concept board.
- `assets/reference/screens/` — cropped screen references for each major screen.
- `assets/ui/` — reusable placeholder UI assets: logo, app icon, buttons, cards, panels, bars.
- `assets/characters/` — simple placeholder NPC/player portraits.
- `assets/icons/` — simple placeholder menu/action icons.
- `assets/backgrounds/` — simple mobile backgrounds.
- `data/` — starter NPCs, situations, excuse cards, and result messages.
- `design/` — design tokens and screen map.
- `AGENTS.md` — copy this into the root of your Expo project so Codex follows the project rules.
- `codex/CODEX_PROMPTS.md` — paste these prompts into Codex milestone by milestone.
- `docs/IMPLEMENTATION_PLAN.md` — build roadmap.
- `docs/UI_SCREEN_SPEC.md` — detailed screen requirements.
- `docs/CONTENT_STYLE_GUIDE.md` — writing rules for funny, Play Store-safe content.

## Important note

The cropped mockup screens are **visual references**, not final layered production art. The PNG UI assets are practical placeholders so Codex can build the first playable prototype without waiting for a full art pipeline.

## Recommended app stack

- React Native + Expo
- TypeScript
- AsyncStorage for best score/settings
- Expo Haptics for punchy feedback
- React Native Gesture Handler for swipes/taps if needed
- React Native ViewShot + Expo Sharing later for Hall of Shame share cards

## First build target

Build only this first:

1. Home screen
2. Mode selection
3. Game play screen
4. Excuse builder
5. Success/fail result
6. Game over
7. Best score persistence

Do not add ads, login, in-app purchases, or cloud leaderboards until the core loop feels funny.
