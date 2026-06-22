# Bach Gaya! — Excuse Factory

The user is a beginner. Explain steps clearly and avoid assuming React Native expertise.

## Tech stack

- React Native with Expo
- TypeScript
- No external game engine
- Prefer simple React state and data-driven logic before adding libraries
- Use local JSON content from `src/content` or `data`
- Use `@react-native-async-storage/async-storage` for best score and settings
- Use `expo-haptics` for correct/wrong feedback
- Use `expo-linear-gradient` for polished backgrounds if already installed
- Add new dependencies only when clearly needed and explain why

## Visual direction

Match the reference images in `assets/reference/`:
- Comic mobile game look
- Dark navy panels
- Big yellow/green buttons
- Cream cards
- Funny NPC reactions
- Large readable text
- Rounded cards and chunky shadows
- Bright success/fail states

Use `design/design_tokens.json` for colors, spacing, radius, and motion.

## Game concept

Game title: `Bach Gaya! — Excuse Factory`

The player survives awkward situations by building excuses from three card types:
1. Cause
2. Emotion
3. Proof

Flow:
Home → Mode Selection → Game Play → Excuse Builder → Result → next round or Game Over.

The player loses when suspicion reaches 100.

## Code structure

Prefer this structure:

```text
src/
  components/
    AppButton.tsx
    ScreenShell.tsx
    MeterBar.tsx
    TimerBar.tsx
    NPCPortrait.tsx
    ExcuseCard.tsx
    StatDeltaRow.tsx
  screens/
    SplashScreen.tsx
    HomeScreen.tsx
    ModeSelectionScreen.tsx
    GamePlayScreen.tsx
    ExcuseBuilderScreen.tsx
    ResultScreen.tsx
    GameOverScreen.tsx
    StoryMapScreen.tsx
    CharactersScreen.tsx
    HallOfShameScreen.tsx
    SettingsScreen.tsx
  game/
    types.ts
    scoring.ts
    difficulty.ts
    useExcuseGame.ts
  content/
    npcs.json
    situations.json
    excuse_cards.json
    result_messages.json
  theme/
    tokens.ts
    assets.ts
  storage/
    scoreStorage.ts
    settingsStorage.ts
```

## Engineering rules

- Keep components small and readable.
- Use discriminated TypeScript unions for card types and screen names.
- Avoid magic strings; put screen ids and card types in types/constants.
- Do not overbuild navigation in MVP; a simple state-machine screen switch is fine.
- Every feature should be testable in Expo Go.
- After each change, explain how to run and test it.
- When errors happen, explain the cause in beginner-friendly terms.

## Quality rules

- Gameplay must feel fast: big buttons, low friction, instant feedback.
- Losing should be funny, not frustrating.
- Avoid explicit sexual content, hate content, real political figures, religion-targeted jokes, minors in adult contexts, or abusive slurs.
- Use adult-life comedy: boss, family, dating awkwardness, shaadi pressure, rent, HR, college, startup chaos.

## MVP boundaries

Do not implement in MVP:
- Ads
- In-app purchases
- Login
- Online leaderboard
- User-generated content
- Backend
- AI content generation inside the app

Build data-driven local content first.
