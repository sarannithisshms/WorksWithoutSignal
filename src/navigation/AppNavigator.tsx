import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TodayVisitsScreen from '../screens/TodayVisitsScreen';
import AddVisitScreen from '../screens/AddVisitScreen';

import { RootStackParamList } from '../types/navigation.types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="TodayVisits"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#172033',
        headerTitleStyle: {
          fontWeight: '700',
        },
        contentStyle: {
          backgroundColor: '#F4F6FA',
        },
      }}
    >
      <Stack.Screen
        name="TodayVisits"
        component={TodayVisitsScreen}
        options={{
          title: "Today's Visits",
        }}
      />

      <Stack.Screen
        name="AddVisit"
        component={AddVisitScreen}
        options={{
          title: 'Log New Visit',
          presentation: 'modal',
        }}
      />
    </Stack.Navigator>
  );
}