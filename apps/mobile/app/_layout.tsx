import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { t } from '@parallax/design';
import { TopicProvider } from '../src/state';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  return (
    <TopicProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: t.bg },
        }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </TopicProvider>
  );
}
