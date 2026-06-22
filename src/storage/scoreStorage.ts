import AsyncStorage from '@react-native-async-storage/async-storage';

const BEST_SCORE_KEY = 'bach_gaya_best_score';

export async function getBestScore() {
  const storedValue = await AsyncStorage.getItem(BEST_SCORE_KEY);
  const score = Number(storedValue);

  return Number.isFinite(score) && score > 0 ? score : 0;
}

export async function saveBestScore(score: number) {
  await AsyncStorage.setItem(BEST_SCORE_KEY, String(Math.max(0, Math.round(score))));
}

export async function resetBestScore() {
  await AsyncStorage.removeItem(BEST_SCORE_KEY);
}
