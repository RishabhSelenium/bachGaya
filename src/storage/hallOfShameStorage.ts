import AsyncStorage from '@react-native-async-storage/async-storage';

const HALL_OF_SHAME_KEY = 'bach_gaya_hall_of_shame';
const MAX_RECEIPTS = 10;

export type HallOfShameReceipt = {
  id: string;
  title: string;
  excuse: string;
  score: number;
  suspicion: number;
  roundsPlayed: number;
  savedAt: string;
};

export async function saveHallOfShameReceipt(receipt: HallOfShameReceipt) {
  const storedValue = await AsyncStorage.getItem(HALL_OF_SHAME_KEY);
  const existing = storedValue ? (JSON.parse(storedValue) as HallOfShameReceipt[]) : [];
  const nextReceipts = [receipt, ...existing].slice(0, MAX_RECEIPTS);

  await AsyncStorage.setItem(HALL_OF_SHAME_KEY, JSON.stringify(nextReceipts));
}
