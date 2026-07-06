import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import RingkasanMatkulScreen from './src/screens/RingkasanMatkulScreen';
import DaftarPertemuanScreen from './src/screens/DaftarPertemuanScreen';
import JadwalMingguanScreen from './src/screens/JadwalMingguanScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#E84393',
          tabBarInactiveTintColor: '#D8A5BE',
          tabBarShowLabel: true,
          tabBarStyle: styles.tabBar,
          tabBarItemStyle: styles.tabBarItem,
          tabBarLabelStyle: styles.tabBarLabel,
          tabBarIcon: ({ focused, color }) => {
            let iconName;
            if (route.name === 'Ringkasan') {
              iconName = focused ? 'book' : 'book-outline';
            } else if (route.name === 'Pertemuan') {
              iconName = focused ? 'albums' : 'albums-outline';
            } else if (route.name === 'Mingguan') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            }
            return <Ionicons name={iconName} size={22} color={color} />;
          },
        })}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanMatkulScreen}
          options={{ title: 'Ringkasan' }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={DaftarPertemuanScreen}
          options={{ title: 'Pertemuan' }}
        />
        <Tab.Screen
          name="Mingguan"
          component={JadwalMingguanScreen}
          options={{ title: 'Mingguan' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 18,
    height: 66,
    borderRadius: 24,
    backgroundColor: '#fff',
    borderTopWidth: 0,
    paddingTop: 10,
    paddingBottom: 10,
    shadowColor: '#E84393',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
  },
  tabBarItem: { paddingVertical: 2 },
  tabBarLabel: { fontSize: 11, fontWeight: '700', marginTop: 2 },
});
