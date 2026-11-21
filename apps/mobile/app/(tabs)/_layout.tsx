import { Tabs } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { t, s, sp, r } from '@parallax/design';

const items = [
  { name: 'index', title: 'Feed', mark: '01' },
  { name: 'lens', title: 'Lens', mark: '02' },
  { name: 'answer', title: 'Answer', mark: '03' },
  { name: 'graph', title: 'Graph', mark: '04' },
  { name: 'patterns', title: 'Patterns', mark: '05' },
] as const;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: t.accent,
        tabBarInactiveTintColor: t.muted,
        tabBarStyle: {
          backgroundColor: t.surface,
          borderTopColor: t.border,
          borderTopWidth: 1,
          height: 58,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: s.xs, fontWeight: '700' },
      }}>
      {items.map((item) => (
        <Tabs.Screen
          key={item.name}
          name={item.name}
          options={{
            title: item.title,
            tabBarIcon: ({ color, focused }) => (
              <View
                style={{
                  width: 26,
                  height: 18,
                  borderRadius: r.xs,
                  backgroundColor: focused ? t.accentSoft : t.neutralSoft,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    color,
                    fontSize: 9,
                    fontWeight: '800',
                    fontVariant: ['tabular-nums'],
                  }}>
                  {item.mark}
                </Text>
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
