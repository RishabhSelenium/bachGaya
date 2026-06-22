export function getRoundTimerSeconds(roundNumber: number) {
  if (roundNumber <= 3) {
    return 12;
  }

  if (roundNumber <= 7) {
    return 10;
  }

  if (roundNumber <= 12) {
    return 8;
  }

  return Math.max(5.5, 8 - (roundNumber - 12) * 0.25);
}

export function getTimeoutSuspicionPenalty(roundNumber: number) {
  if (roundNumber <= 3) {
    return 15;
  }

  if (roundNumber <= 7) {
    return 20;
  }

  return 25;
}
