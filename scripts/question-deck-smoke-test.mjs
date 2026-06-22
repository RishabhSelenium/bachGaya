import fs from 'node:fs';

function readJson(path) {
  return JSON.parse(fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function createQuestionDeck(situations) {
  return shuffle(situations.map((situation) => situation.id));
}

function drawSituationFromDeck(situations, deck) {
  const nextDeck = deck.length > 0 ? [...deck] : createQuestionDeck(situations);
  const nextSituationId = nextDeck.shift();
  const situation = situations.find((item) => item.id === nextSituationId) ?? situations[0];

  return {
    situation,
    remainingDeck: nextDeck,
  };
}

const situations = readJson('data/situations.json');
let deck = createQuestionDeck(situations);
const firstCycle = [];

for (let index = 0; index < situations.length; index += 1) {
  const drawn = drawSituationFromDeck(situations, deck);
  firstCycle.push(drawn.situation.id);
  deck = drawn.remainingDeck;
}

if (new Set(firstCycle).size !== situations.length) {
  throw new Error('Question deck repeated a situation before all questions were used.');
}

const nextDraw = drawSituationFromDeck(situations, deck);

if (!nextDraw.situation?.id) {
  throw new Error('Question deck did not reshuffle after all questions were used.');
}

console.log('Question deck smoke test passed.');
console.log(`${firstCycle.length} unique questions before repeat cycle.`);
