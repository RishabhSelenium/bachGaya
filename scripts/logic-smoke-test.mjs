import fs from 'node:fs';

const requiredCardTypes = ['cause', 'emotion', 'proof'];

function readJson(path) {
  return JSON.parse(fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const npcs = readJson('data/npcs.json');
const situations = readJson('data/situations.json');
const cards = readJson('data/excuse_cards.json');
const resultMessages = readJson('data/result_messages.json');

const npcIds = new Set(npcs.map((npc) => npc.id));
const cardIds = new Set();
const cardUseCounts = new Map();
const correctAnswerIds = new Set();
const situationsByNpc = new Map();

for (const type of requiredCardTypes) {
  const count = cards.filter((card) => card.type === type).length;
  assert(count >= 30, `Expected at least 30 ${type} cards, found ${count}.`);
}

for (const card of cards) {
  assert(!cardIds.has(card.id), `Duplicate card id: ${card.id}`);
  cardIds.add(card.id);
  assert(requiredCardTypes.includes(card.type), `Unknown card type for ${card.id}: ${card.type}`);
  assert(card.title.length > 0, `Card title missing for ${card.id}`);
}

for (const situation of situations) {
  assert(npcIds.has(situation.npcId), `Situation ${situation.id} references missing NPC ${situation.npcId}.`);
  assert(situation.tags.length >= 2, `Situation ${situation.id} needs at least 2 tags.`);
  assert(situation.baseSuspicion > 0 && situation.baseSuspicion < 30, `Suspicion out of range for ${situation.id}.`);
  assert(Array.isArray(situation.optionIds), `Situation ${situation.id} needs optionIds.`);
  assert(situation.optionIds.length === 4, `Situation ${situation.id} must have exactly 4 optionIds.`);
  assert(new Set(situation.optionIds).size === 4, `Situation ${situation.id} has duplicate optionIds.`);
  assert(situation.optionIds.includes(situation.correctAnswerId), `Situation ${situation.id} correctAnswerId must be in optionIds.`);

  assert(!correctAnswerIds.has(situation.correctAnswerId), `Correct answer reused: ${situation.correctAnswerId}`);
  correctAnswerIds.add(situation.correctAnswerId);

  situationsByNpc.set(situation.npcId, (situationsByNpc.get(situation.npcId) ?? 0) + 1);

  for (const optionId of situation.optionIds) {
    assert(cardIds.has(optionId), `Situation ${situation.id} references missing card ${optionId}.`);
    cardUseCounts.set(optionId, (cardUseCounts.get(optionId) ?? 0) + 1);
  }

  assert(
    cards.some((card) => card.tags.some((tag) => situation.tags.includes(tag))),
    `Situation ${situation.id} has no matching excuse card tags.`,
  );
}

for (const npc of npcs) {
  assert(situationsByNpc.get(npc.id) === 10, `Expected 10 situations for ${npc.id}, found ${situationsByNpc.get(npc.id) ?? 0}.`);
}

for (const [cardId, count] of cardUseCounts) {
  assert(count <= 6, `Card ${cardId} appears in ${count} questions; max allowed is 6.`);
}

assert(cards.length >= 90, `Expected at least 90 one-tap excuse cards, found ${cards.length}.`);
assert(situations.length >= 60, `Expected at least 60 situations, found ${situations.length}.`);
assert(resultMessages.success.length >= 6, 'Expected at least 6 success messages.');
assert(resultMessages.nearMiss.length >= 6, 'Expected at least 6 near miss messages.');
assert(resultMessages.fail.length >= 6, 'Expected at least 6 fail messages.');

console.log('Logic smoke test passed.');
console.log(`${npcs.length} NPCs, ${situations.length} situations, ${cards.length} excuse cards.`);
