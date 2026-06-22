import AsyncStorage from '@react-native-async-storage/async-storage';

const SETTINGS_KEY = 'bach_gaya_settings';

export type GameSettings = {
  soundEnabled: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
};

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  hapticsEnabled: true,
};

export async function getSettings() {
  const storedValue = await AsyncStorage.getItem(SETTINGS_KEY);

  if (!storedValue) {
    return DEFAULT_SETTINGS;
  }

  try {
    return {
      ...DEFAULT_SETTINGS,
      ...JSON.parse(storedValue),
    } as GameSettings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings: GameSettings) {
  await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
