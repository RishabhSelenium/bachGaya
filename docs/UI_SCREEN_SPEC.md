# UI Screen Spec

## Global style

- Visual mood: comic, desi, meme-friendly, playful.
- Background: dark navy panels with colorful accents.
- Buttons: large, chunky, rounded, high contrast.
- Text: big and readable on mobile.
- Feedback: funny NPC reactions, quick haptics, success/fail color shifts.

## 1. Splash Screen

Purpose: brand punch.

Elements:
- Big `Bach Gaya!` logo.
- Subtitle `Excuse Factory`.
- Panicked player illustration or placeholder player avatar.
- Loading bar.

Behavior:
- Load assets/content.
- Auto-advance to Home.

## 2. Home Screen

Elements:
- Top resource bar: lives/energy, coins, settings.
- Player hero card with speech bubble: `Aaj kisko bachana hai?`
- Primary CTA: `PLAY`.
- Secondary CTAs: `Story Mode`, `Daily Disaster`.
- Bottom nav: Characters, Excuse Cards, Hall of Shame, Shop.

## 3. Mode Selection

Mode cards:
- Endless Mode: survive as long as possible.
- Story Mode: chapters and boss fights.
- Daily Disaster: same challenge for everyone.
- Time Attack: answer as many as possible.

MVP can make only Endless functional.

## 4. Game Play Screen

Elements:
- Pause button.
- Hearts/lives if used.
- Score.
- NPC name and portrait.
- Speech bubble with situation prompt.
- Timer bar.
- Suspicion meter.
- One-tap excuse cards for Endless Mode.

## 5. Excuse Builder

Elements:
- Header: `Build Your Excuse`.
- Three sections:
  1. Cause
  2. Emotion
  3. Proof
- 3 cards visible per section.
- Selected card gets green/yellow border.
- CTA: `Use Excuse` disabled until all three selected.

## 6. Result Success

Elements:
- Headline: `Bach Gaye! Kamal Kiya!`
- NPC reaction line.
- Stat deltas: Suspicion, Score, Combo.
- Total score.
- CTA: `Next`.
- Share button.

## 7. Result Fail

Elements:
- Headline: `Pakde Gaye!`
- NPC angry reaction.
- Fail reason.
- Stat deltas.
- CTA: `Try Again` or `Continue` if not full game over.
- Share button.

## 8. Game Over

Elements:
- Skull/comic icon.
- `GAME OVER!`
- Suspicion reached 100/100.
- Funny final fail line.
- Final score and best score.
- Buttons: `Home`, `Play Again`.

## 9. Story Mode Map

Elements:
- Chapter title like `Office Monday`.
- Path with level nodes.
- Star ratings.
- Locked boss fight.

MVP: static placeholder.

## 10. Characters Screen

Elements:
- NPC rows.
- Portrait.
- Name.
- Trait: Suspicion Expert, Emotion Expert, Sanskar Radar.
- Difficulty badge.

MVP: roster only.

## 11. Hall of Shame

Elements:
- Paper-style share card.
- Final excuse text.
- Believability %.
- Confidence %.
- Funny stamp: `Fired with Respect`, `Aunty Approved`, etc.
- Share and Save buttons.

## 12. Settings

Elements:
- Sound toggle.
- Music toggle.
- Vibration toggle.
- Language row.
- Tutorial row.
- Rate us row.
- Privacy policy row.
- Reset progress button.

MVP: local toggles only.
