import { useCallback, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import { CharactersScreen } from './src/screens/CharactersScreen';
import { GameOverScreen } from './src/screens/GameOverScreen';
import { GameplayScreen } from './src/screens/GameplayScreen';
import { HallOfShameScreen } from './src/screens/HallOfShameScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { ModeSelectionScreen } from './src/screens/ModeSelectionScreen';
import { ResultScreen } from './src/screens/ResultScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { SplashScreen } from './src/screens/SplashScreen';
import { StoryMapScreen } from './src/screens/StoryMapScreen';
import { useExcuseGame } from './src/game/useExcuseGame';
import { DEFAULT_SETTINGS, GameSettings, getSettings, saveSettings } from './src/storage/settingsStorage';
import { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const game = useExcuseGame();
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    let isMounted = true;

    getSettings().then((storedSettings) => {
      if (isMounted) {
        setSettings(storedSettings);
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const updateSettings = useCallback((nextSettings: GameSettings) => {
    setSettings(nextSettings);
    saveSettings(nextSettings).catch(() => {
      // Settings are helpful, but a failed save should not interrupt play.
    });
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#151C2B' },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Home">
          {(props) => <HomeScreen {...props} bestScore={game.bestScore} />}
        </Stack.Screen>
        <Stack.Screen name="ModeSelection">
          {(props) => <ModeSelectionScreen {...props} onStartGame={game.startGame} />}
        </Stack.Screen>
        <Stack.Screen name="Gameplay">
          {(props) => (
            <GameplayScreen
              {...props}
              currentRound={game.currentRound}
              hapticsEnabled={settings.hapticsEnabled}
              session={game.session}
              onAnswer={game.submitAnswer}
              onTimeout={game.submitTimeout}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Result">
          {(props) => (
            <ResultScreen
              {...props}
              lastResult={game.lastResult}
              onNextRound={game.startNextRound}
              onRetry={game.retryCurrentRound}
              soundEnabled={settings.soundEnabled}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="GameOver">
          {(props) => (
            <GameOverScreen
              {...props}
              score={game.session.score}
              bestScore={game.bestScore}
              suspicion={game.session.suspicion}
              roundsPlayed={game.session.roundNumber}
              onRestart={game.startGame}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="HallOfShame">
          {(props) => (
            <HallOfShameScreen
              {...props}
              lastResult={game.lastResult}
              score={game.session.score}
              suspicion={game.session.suspicion}
              roundsPlayed={game.session.roundNumber}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="StoryMap" component={StoryMapScreen} />
        <Stack.Screen name="Characters" component={CharactersScreen} />
        <Stack.Screen name="Settings">
          {(props) => (
            <SettingsScreen
              {...props}
              bestScore={game.bestScore}
              settings={settings}
              onResetBestScore={game.resetStoredBestScore}
              onUpdateSettings={updateSettings}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
