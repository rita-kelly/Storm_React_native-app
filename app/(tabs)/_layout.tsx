import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';
import { Platform, StyleSheet } from 'react-native';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.tint,
        tabBarInactiveTintColor: colors.tabIconDefault,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          letterSpacing: 0.3,
        },
        headerShown: useClientOnlyValue(false, true),
        sceneStyle: { backgroundColor: 'transparent' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Weather',
          tabBarIcon: ({ color, focused }) => (
            <SymbolView
              name={{ ios: 'cloud.bolt.rain.fill', android: 'thunderstorm', web: 'cloud' }}
              tintColor={color}
              size={focused ? 28 : 24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="document"
        options={{
          title: 'Document',
          tabBarIcon: ({ color, focused }) => (
            <SymbolView
              name={{ ios: 'camera.fill', android: 'photo_camera', web: 'camera' }}
              tintColor={color}
              size={focused ? 28 : 24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color, focused }) => (
            <SymbolView
              name={{ ios: 'book.fill', android: 'menu_book', web: 'list' }}
              tintColor={color}
              size={focused ? 28 : 24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ color, focused }) => (
            <SymbolView
              name={{ ios: 'map.fill', android: 'map', web: 'map' }}
              tintColor={color}
              size={focused ? 28 : 24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
