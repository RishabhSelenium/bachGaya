import fs from 'node:fs';
import path from 'node:path';

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(new URL(`../${relativePath}`, import.meta.url), 'utf8'));
}

function escapeCell(value) {
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
}

const npcs = readJson('data/npcs.json');
const situations = readJson('data/situations.json');
const cards = readJson('data/excuse_cards.json');

const npcNames = new Map(npcs.map((npc) => [npc.id, npc.name]));
const cardById = new Map(cards.map((card) => [card.id, card]));
const outputDir = path.resolve('generated');
const outputPath = path.join(outputDir, 'content-review.md');

fs.mkdirSync(outputDir, { recursive: true });

const lines = [
  '# Bach Gaya Content Review',
  '',
  `Total questions: ${situations.length}`,
  `Total excuse cards: ${cards.length}`,
  '',
  '| # | Character | Situation | Option A | Option B | Option C | Option D | Correct Answer |',
  '| - | - | - | - | - | - | - | - |',
];

situations.forEach((situation, index) => {
  const options = situation.optionIds.map((optionId) => {
    const card = cardById.get(optionId);
    return card ? `${card.title} (${card.type})` : `MISSING: ${optionId}`;
  });
  const correctCard = cardById.get(situation.correctAnswerId);

  lines.push(
    [
      index + 1,
      npcNames.get(situation.npcId) ?? situation.npcId,
      situation.prompt,
      options[0],
      options[1],
      options[2],
      options[3],
      correctCard ? correctCard.title : `MISSING: ${situation.correctAnswerId}`,
    ]
      .map(escapeCell)
      .join(' | ')
      .replace(/^/, '| ')
      .replace(/$/, ' |'),
  );
});

fs.writeFileSync(outputPath, `${lines.join('\n')}\n`);

console.log(`Content review exported to ${outputPath}`);
console.log(`${situations.length} questions, ${cards.length} excuse cards.`);
