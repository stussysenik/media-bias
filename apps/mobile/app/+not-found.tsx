import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';
import { s, sp, t } from '@parallax/design';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: sp.lg, backgroundColor: t.bg, gap: sp.md }}>
        <Text selectable style={{ color: t.ink, fontSize: s.lg, fontWeight: '800' }}>
          No such view
        </Text>
        <Link href="/" style={{ paddingVertical: sp.sm }}>
          <Text style={{ color: t.accent, fontSize: s.base, fontWeight: '700' }}>Back to the feed</Text>
        </Link>
      </View>
    </>
  );
}
