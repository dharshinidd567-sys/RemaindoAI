import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import AIAssistantScreen from '../screens/ai/AIAssistantScreen';
import RemindersScreen from '../screens/reminders/RemindersScreen';
import TasksScreen from '../screens/tasks/TasksScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#090B20',
          borderTopColor: '#1A1E3E',
          height: 64,
        },
        tabBarActiveTintColor: '#8A7FFF',
        tabBarInactiveTintColor: '#A8B0D5',
      }}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="AI" component={AIAssistantScreen} />
      <Tab.Screen name="Reminders" component={RemindersScreen} />
      <Tab.Screen name="Tasks" component={TasksScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
