import { CharacterId } from '../theme/characterAssets';

export type CardType = 'cause' | 'emotion' | 'proof';

export const CARD_TYPES: CardType[] = ['cause', 'emotion', 'proof'];

export const CARD_TYPE_LABELS: Record<CardType, string> = {
  cause: 'Cause',
  emotion: 'Emotion',
  proof: 'Proof',
};

export type Npc = {
  id: CharacterId;
  name: string;
  archetype: string;
  difficulty: 'low' | 'medium' | 'high';
  likes: string[];
  hates: string[];
  color: string;
  catchphrase: string;
};

export type Situation = {
  id: string;
  npcId: CharacterId;
  chapter: string;
  prompt: string;
  timerSeconds: number;
  baseSuspicion: number;
  tags: string[];
  failLine: string;
  optionIds: string[];
  correctAnswerId: string;
};

export type ExcuseCard = {
  id: string;
  type: CardType;
  title: string;
  tags: string[];
  believability: number;
  drama?: number;
  risk: number;
  proof: number;
  shame: number;
};

export type Round = {
  id: string;
  situation: Situation;
  npc: Npc;
  options: ExcuseCard[];
  timerSeconds: number;
};

export type RoundResult = {
  answerTitle: string;
  isTimeout: boolean;
  success: boolean;
  nearMiss: boolean;
  message: string;
  suspicionDelta: number;
  scoreDelta: number;
  suspicionAfter: number;
  scoreAfter: number;
  remainingSeconds: number;
  reasons: string[];
  situationPrompt: string;
  npcId: CharacterId;
  npcName: string;
};

export type GameSession = {
  score: number;
  suspicion: number;
  roundNumber: number;
};
