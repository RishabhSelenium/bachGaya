# Codex Prompts for Bach Gaya! — Excuse Factory

Use these prompts one by one. Do not ask Codex to build everything in one shot.

---

## Prompt 0 — Start the Expo project

```text
I am a beginner. Help me create a React Native Expo TypeScript game called Bach Gaya: Excuse Factory.

Use the attached handoff pack as the visual and gameplay reference.

Tasks:
1. Create/confirm a clean Expo TypeScript structure.
2. Copy assets from the handoff pack into the project assets folder.
3. Create the src folder structure from AGENTS.md.
4. Install only the dependencies needed for the MVP:
   - @react-native-async-storage/async-storage
   - expo-haptics
   - expo-linear-gradient if useful for backgrounds
5. Explain every command I need to run.

Do not implement full gameplay yet. First set up the project cleanly.
```

---

## Prompt 1 — Theme and reusable UI components

```text
Read AGENTS.md and design/design_tokens.json.

Build the reusable UI foundation for the game:
- theme/tokens.ts
- theme/assets.ts
- components/ScreenShell.tsx
- components/AppButton.tsx
- components/MeterBar.tsx
- components/TimerBar.tsx
- components/NPCPortrait.tsx
- components/ExcuseCard.tsx
- components/StatDeltaRow.tsx

Match the comic mobile UI reference:
- dark navy backgrounds
- chunky rounded buttons
- yellow primary CTA
- green success CTA
- cream cards
- large readable text
- simple shadows

After coding, explain how I can open the app and visually check these components.
```

---

## Prompt 2 — Static screens matching the UI board

```text
Create static versions of these screens using the reusable components:
- SplashScreen
- HomeScreen
- ModeSelectionScreen
- GamePlayScreen
- ExcuseBuilderScreen
- ResultScreen
- GameOverScreen
- StoryMapScreen
- CharactersScreen
- HallOfShameScreen
- SettingsScreen

Use assets/reference/screens as visual reference.
Use placeholder data if needed.
Use a simple screen state in App.tsx to switch between screens with buttons.
Do not add full game logic yet.

After coding, give me a screen-by-screen test checklist.
```

---

## Prompt 3 — Content and game types

```text
Add the local content and TypeScript models.

Tasks:
1. Move/import these JSON files into src/content:
   - npcs.json
   - situations.json
   - excuse_cards.json
   - result_messages.json
2. Create game/types.ts for NPC, Situation, ExcuseCard, SelectedExcuse, GameSession, Result.
3. Create game/difficulty.ts for timer and difficulty rules.
4. Create game/scoring.ts for suspicion, shame, score, combo, and result calculations.

Rules:
- Card types are cause, emotion, proof.
- Each excuse must use one card from each type.
- Suspicion reaches 100 = game over.
- NPC likes/hates should affect scoring.

Add small unit-like pure function examples or console-safe test cases where possible.
Explain the game math in beginner terms.
```

---

## Prompt 4 — Make the core loop playable

```text
Connect the screens into a playable MVP loop:

Home → Mode Selection → Game Play → Excuse Builder → Result → next round or Game Over.

Requirements:
- Random situation and matching NPC each round.
- Timer counts down on Game Play and/or Excuse Builder.
- Timeout increases suspicion and can cause game over.
- Player selects one cause, one emotion, and one proof.
- Use Excuse calculates result.
- Show success or fail result with stat deltas.
- Continue to next round until suspicion reaches 100.
- Save best score using AsyncStorage.
- Add haptic feedback for success/fail/game over.

Keep code beginner-friendly and explain how I test one full run.
```

---

## Prompt 5 — Polish interactions

```text
Polish the feel of the playable MVP.

Add:
- button press scale feedback
- fail screen shake effect
- success confetti-like simple emoji burst or lightweight animation without heavy libraries
- timer warning when below 3 seconds
- card selected state
- funny random success/fail lines
- settings toggles for sound/music/vibration, saved locally

Do not add ads or monetization yet.
```

---

## Prompt 6 — Hall of Shame share card

```text
Implement the Hall of Shame share card.

Requirements:
- After each game over, generate a funny share card using the final excuse/result.
- Show: excuse text, believability %, confidence %, final title/stamp.
- Use a React Native view styled like the reference paper card.
- If needed, add react-native-view-shot and expo-sharing, but explain why.
- Add Share and Save buttons.

Keep it optional; app should still work if sharing is unavailable in Expo Go.
```

---

## Prompt 7 — Android build readiness

```text
Prepare the app for Android testing.

Tasks:
- Check app.json/app.config settings.
- Add app icon and splash assets from assets/ui.
- Check package scripts.
- Explain how to run on Android using Expo Go.
- Explain how to create a preview build later using EAS.
- Do not publish anything yet.
```
