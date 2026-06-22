import resultMessages from '../../data/result_messages.json';

import { getTimeoutSuspicionPenalty } from './difficulty';
import { ExcuseCard, Npc, RoundResult, Situation } from './types';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function countMatches(source: string[], targets: string[]) {
  return source.filter((item) => targets.includes(item)).length;
}

function randomMessage(messages: string[]) {
  return messages[Math.floor(Math.random() * messages.length)] ?? 'Excuse processed.';
}

function prettyTag(tag: string) {
  return tag.replace(/-/g, ' ');
}

function buildReasons({
  answer,
  npc,
  npcHates,
  npcLikes,
  situationMatches,
  suspicionDelta,
}: {
  answer: ExcuseCard;
  npc: Npc;
  npcHates: string[];
  npcLikes: string[];
  situationMatches: string[];
  suspicionDelta: number;
}) {
  const reasons: string[] = [];

  if (npcLikes.length > 0) {
    reasons.push(`${npc.name} likes ${prettyTag(npcLikes[0])}.`);
  }

  if (npcHates.length > 0) {
    reasons.push(`${npc.name} hates ${prettyTag(npcHates[0])}.`);
  }

  if (answer.id === 'intern_deleted') {
    reasons.push('Blaming intern is risky.');
  } else if (answer.risk >= 40 || suspicionDelta >= 18) {
    reasons.push('This excuse was too risky.');
  }

  if (answer.proof >= 50 && !reasons.some((reason) => reason.includes('proof'))) {
    reasons.push('Proof made it believable.');
  }

  if (situationMatches.length > 0 && reasons.length < 2) {
    reasons.push(`Matched ${prettyTag(situationMatches[0])}.`);
  }

  if (reasons.length === 0) {
    reasons.push(suspicionDelta <= 8 ? 'Somehow it sounded believable.' : `${npc.name} was not buying it.`);
  }

  return reasons.slice(0, 2);
}

export function getAnswerSuspicionDelta({
  answer,
  npc,
  roundNumber,
  situation,
}: {
  answer: ExcuseCard;
  npc: Npc;
  roundNumber: number;
  situation: Situation;
}) {
  const situationMatches = countMatches(answer.tags, situation.tags);
  const npcLikes = countMatches(answer.tags, npc.likes);
  const npcHates = countMatches(answer.tags, npc.hates);

  const internMercy = answer.id === 'intern_deleted' ? 8 : 0;
  const rawSuspicionDelta =
    situation.baseSuspicion +
    answer.risk * 0.35 +
    answer.shame * 0.2 -
    answer.believability * 0.22 -
    answer.proof * 0.12 -
    situationMatches * 4 -
    npcLikes * 5 +
    npcHates * 7 -
    internMercy;

  const baseDelta = Math.round(clamp(rawSuspicionDelta, -12, 34));

  return roundNumber <= 5 ? Math.min(baseDelta, 18) : baseDelta;
}

export function calculateAnswerResult({
  answer,
  npc,
  roundNumber,
  score,
  situation,
  suspicion,
  remainingSeconds,
}: {
  answer: ExcuseCard;
  npc: Npc;
  roundNumber: number;
  score: number;
  situation: Situation;
  suspicion: number;
  remainingSeconds: number;
}): RoundResult {
  const situationMatches = answer.tags.filter((tag) => situation.tags.includes(tag));
  const npcLikes = answer.tags.filter((tag) => npc.likes.includes(tag));
  const npcHates = answer.tags.filter((tag) => npc.hates.includes(tag));
  const calculatedSuspicionDelta = getAnswerSuspicionDelta({ answer, npc, roundNumber, situation });
  const success = answer.id === situation.correctAnswerId;
  const nearMiss = !success && (situationMatches.length >= 2 || npcLikes.length > 0 || calculatedSuspicionDelta <= 12);
  const suspicionDelta = success
    ? Math.min(calculatedSuspicionDelta, 6)
    : nearMiss
      ? Math.max(calculatedSuspicionDelta, 8)
      : Math.max(calculatedSuspicionDelta, 14);
  const suspicionAfter = clamp(suspicion + suspicionDelta, 0, 100);
  const scoreDelta = success
    ? Math.round(80 + answer.believability + answer.proof * 0.5 + remainingSeconds * 8)
    : Math.max(10, Math.round(45 + answer.believability * 0.35 - Math.max(0, suspicionDelta) * 2));

  return {
    answerTitle: answer.title,
    isTimeout: false,
    success,
    nearMiss,
    message: randomMessage(success ? resultMessages.success : nearMiss ? resultMessages.nearMiss : resultMessages.fail),
    suspicionDelta,
    scoreDelta,
    suspicionAfter,
    scoreAfter: score + scoreDelta,
    remainingSeconds,
    reasons: buildReasons({
      answer,
      npc,
      npcHates,
      npcLikes,
      situationMatches,
      suspicionDelta,
    }),
    situationPrompt: situation.prompt,
    npcId: npc.id,
    npcName: npc.name,
  };
}

export function calculateTimeoutResult({
  npc,
  roundNumber,
  score,
  situation,
  suspicion,
}: {
  npc: Npc;
  roundNumber: number;
  score: number;
  situation: Situation;
  suspicion: number;
}): RoundResult {
  const suspicionDelta = getTimeoutSuspicionPenalty(roundNumber);
  const suspicionAfter = clamp(suspicion + suspicionDelta, 0, 100);

  return {
    answerTitle: 'No excuse. Full panic.',
    isTimeout: true,
    success: false,
    nearMiss: false,
    message: situation.failLine,
    suspicionDelta,
    scoreDelta: 0,
    suspicionAfter,
    scoreAfter: score,
    remainingSeconds: 0,
    reasons: ['No answer in time.', 'Panic raised suspicion.'],
    situationPrompt: situation.prompt,
    npcId: npc.id,
    npcName: npc.name,
  };
}
