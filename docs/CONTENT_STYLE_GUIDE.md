# Content Style Guide

## Tone

Funny, fast, meme-friendly, desi, adult-life comedy.

The game should feel like awkward life situations, not explicit adult content.

## Good content

- Boss pressure
- HR awkwardness
- Mom video calls
- Aunty shaadi questions
- Dating red flags
- Rent excuses
- College viva panic
- Startup founder nonsense
- WhatsApp group disasters

## Avoid

- Explicit sexual content
- Hate speech or slurs
- Religion-targeted jokes
- Real political figures
- Content involving minors in adult situations
- Harassment of protected groups
- Graphic violence
- Self-harm jokes

## Writing formula

Every situation should have:

1. A familiar awkward setup.
2. One clear NPC asking a question.
3. A timer pressure.
4. A funny fail consequence.

Example:

```json
{
  "npcId": "boss",
  "prompt": "Presentation blank kyun hai?",
  "failLine": "Boss ne live screen share laga diya."
}
```

## Excuse card rules

Each card should be short enough to read quickly.

Good:
- `Laptop update kha gaya`
- `Mummy ki kasam sach hai`
- `Blurry screenshot`

Too long:
- `Actually sir I was trying to prepare a better version but then my system went into automatic recovery mode and...`

## Result lines

Success should make the player feel clever.
Fail should make the player laugh.

Success examples:
- `NPC confused. You live to lie another day.`
- `Excuse accepted. Shame pending.`

Fail examples:
- `HR has joined the chat.`
- `Mom ne video call kar diya.`
- `Aunty ne biodata forward kar diya.`
