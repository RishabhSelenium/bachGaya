import { useCallback, useEffect, useMemo, useState } from 'react';

import cardsJson from '../../data/excuse_cards.json';
import npcsJson from '../../data/npcs.json';
import situationsJson from '../../data/situations.json';
import { getBestScore, resetBestScore, saveBestScore } from '../storage/scoreStorage';

import { getRoundTimerSeconds } from './difficulty';
import { calculateAnswerResult, calculateTimeoutResult } from './scoring';
import {
  ExcuseCard,
  GameSession,
  Npc,
  Round,
  RoundResult,
  Situation,
} from './types';

const INITIAL_SESSION: GameSession = {
  score: 0,
  suspicion: 0,
  roundNumber: 0,
};

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function getScenarioOptions(cards: ExcuseCard[], situation: Situation) {
  const cardById = new Map(cards.map((card) => [card.id, card]));
  const options = situation.optionIds
    .map((cardId) => cardById.get(cardId))
    .filter((card): card is ExcuseCard => Boolean(card));

  return shuffle(options);
}

function createRoundFromSituation(situation: Situation, npcs: Npc[], cards: ExcuseCard[], roundNumber: number): Round {
  const npc = npcs.find((item) => item.id === situation.npcId) ?? npcs[0];

  return {
    id: `${situation.id}-${Date.now()}-${Math.random()}`,
    situation,
    npc,
    options: getScenarioOptions(cards, situation),
    timerSeconds: getRoundTimerSeconds(roundNumber),
  };
}

function createQuestionDeck(situations: Situation[]) {
  return shuffle(situations.map((situation) => situation.id));
}

function drawSituationFromDeck(situations: Situation[], deck: string[]) {
  const nextDeck = deck.length > 0 ? [...deck] : createQuestionDeck(situations);
  const nextSituationId = nextDeck.shift();
  const situation = situations.find((item) => item.id === nextSituationId) ?? situations[0];

  return {
    situation,
    remainingDeck: nextDeck,
  };
}

function recreateRound(round: Round, roundNumber: number): Round {
  return {
    ...round,
    id: `${round.situation.id}-retry-${Date.now()}-${Math.random()}`,
    options: shuffle(round.options),
    timerSeconds: getRoundTimerSeconds(roundNumber),
  };
}

export function useExcuseGame() {
  const npcs = useMemo(() => npcsJson as Npc[], []);
  const situations = useMemo(() => situationsJson as Situation[], []);
  const cards = useMemo(() => cardsJson as ExcuseCard[], []);

  const [session, setSession] = useState<GameSession>(INITIAL_SESSION);
  const [currentRound, setCurrentRound] = useState<Round | null>(null);
  const [lastResult, setLastResult] = useState<RoundResult | null>(null);
  const [questionDeck, setQuestionDeck] = useState<string[]>([]);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    let isMounted = true;

    getBestScore().then((storedBestScore) => {
      if (isMounted) {
        setBestScore(storedBestScore);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const storeResult = useCallback((result: RoundResult) => {
    setLastResult(result);
    setSession((previous) => ({
      ...previous,
      score: result.scoreAfter,
      suspicion: result.suspicionAfter,
    }));

    if (result.scoreAfter > bestScore) {
      setBestScore(result.scoreAfter);
      saveBestScore(result.scoreAfter).catch(() => {
        // Best score persistence should never block gameplay.
      });
    }
  }, [bestScore]);

  const resetStoredBestScore = useCallback(() => {
    setBestScore(0);
    resetBestScore().catch(() => {
      // Reset is a convenience action; keep the app usable if storage fails.
    });
  }, []);

  const startGame = useCallback(() => {
    const nextSession = { ...INITIAL_SESSION, roundNumber: 1 };
    const nextDeck = createQuestionDeck(situations);
    const { remainingDeck, situation } = drawSituationFromDeck(situations, nextDeck);

    setSession(nextSession);
    setLastResult(null);
    setQuestionDeck(remainingDeck);
    setCurrentRound(createRoundFromSituation(situation, npcs, cards, nextSession.roundNumber));
  }, [cards, npcs, situations]);

  const startNextRound = useCallback(() => {
    const nextRoundNumber = session.roundNumber + 1;
    const { remainingDeck, situation } = drawSituationFromDeck(situations, questionDeck);

    setLastResult(null);
    setSession((previous) => ({ ...previous, roundNumber: nextRoundNumber }));
    setQuestionDeck(remainingDeck);
    setCurrentRound(createRoundFromSituation(situation, npcs, cards, nextRoundNumber));
  }, [cards, npcs, questionDeck, session.roundNumber, situations]);

  const retryCurrentRound = useCallback(() => {
    if (!currentRound || !lastResult) {
      startGame();
      return;
    }

    const previousScore = Math.max(0, lastResult.scoreAfter - lastResult.scoreDelta);
    const previousSuspicion = Math.max(0, Math.min(100, lastResult.suspicionAfter - lastResult.suspicionDelta));

    setSession((previous) => ({
      ...previous,
      score: previousScore,
      suspicion: previousSuspicion,
    }));
    setLastResult(null);
    setCurrentRound(recreateRound(currentRound, session.roundNumber));
  }, [currentRound, lastResult, session.roundNumber, startGame]);

  const submitAnswer = useCallback(
    (answerId: string, remainingSeconds: number) => {
      if (!currentRound) {
        return null;
      }

      const answer = currentRound.options.find((option) => option.id === answerId);

      if (!answer) {
        return null;
      }

      const result = calculateAnswerResult({
        answer,
        npc: currentRound.npc,
        roundNumber: session.roundNumber,
        score: session.score,
        situation: currentRound.situation,
        suspicion: session.suspicion,
        remainingSeconds,
      });

      storeResult(result);

      return result;
    },
    [currentRound, session.roundNumber, session.score, session.suspicion, storeResult],
  );

  const submitTimeout = useCallback(() => {
    if (!currentRound) {
      return null;
    }

    const result = calculateTimeoutResult({
      npc: currentRound.npc,
      roundNumber: session.roundNumber,
      score: session.score,
      situation: currentRound.situation,
      suspicion: session.suspicion,
    });

    storeResult(result);

    return result;
  }, [currentRound, session.roundNumber, session.score, session.suspicion, storeResult]);

  return {
    bestScore,
    currentRound,
    lastResult,
    session,
    resetStoredBestScore,
    retryCurrentRound,
    startGame,
    startNextRound,
    submitAnswer,
    submitTimeout,
  };
}
