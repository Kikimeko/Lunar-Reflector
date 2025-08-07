import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="register" />
      <Stack.Screen name="login" />
      <Stack.Screen name="chart-calculation" />
      <Stack.Screen name="non-reflector" />
      <Stack.Screen name="onboarding/welcome-reflector" />
      <Stack.Screen name="onboarding/decision-assessment" />
      <Stack.Screen name="onboarding/energy-patterns" />
      <Stack.Screen name="onboarding/personalization" />
    </Stack>
  );
}