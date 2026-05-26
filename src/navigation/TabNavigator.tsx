import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { LibraryScreen } from '../screens/LibraryScreen';
import { tokens } from '../theme/tokens';

const Tab = createBottomTabNavigator();

// Simple text icon to avoid an icon library dependency.
const tabIcon = (label: string) => ({ color }: { color: string }) =>
  <Text style={{ color, fontSize: 20 }}>{label}</Text>;

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: tokens.colors.primary,
        tabBarInactiveTintColor: tokens.colors.textMuted,
        tabBarStyle: {
          backgroundColor: tokens.colors.surface,
          borderTopColor: tokens.colors.border,
        },
        headerStyle: { backgroundColor: tokens.colors.surface },
        headerTintColor: tokens.colors.text,
      }}
    >
      <Tab.Screen
        name="Library"
        component={LibraryScreen}
        options={{ tabBarIcon: tabIcon('🖼️') }}
      />
    </Tab.Navigator>
  );
}
