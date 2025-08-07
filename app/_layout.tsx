import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { BackgroundTaskService } from '@/services/backgroundTaskService';

export default function RootLayout() {
  useFrameworkReady();

  useEffect(() => {
    // Initialize background task for lunar phase updates
    const initializeBackgroundTasks = async () => {
      // Only initialize background tasks on native platforms
      if (Platform.OS === 'web') {
        console.log('Background tasks not supported on web platform');
        return;
      }

      try {
        await BackgroundTaskService.initializeLunarPhaseTask();
        console.log('Background tasks initialized successfully');
      } catch (error) {
        console.error('Failed to initialize background tasks:', error);
      }
    };

    initializeBackgroundTasks();
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
