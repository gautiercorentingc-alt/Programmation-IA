import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import '../global.css';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" backgroundColor="#1A1A2E" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0F3460' },
          headerTintColor: '#E0E0E0',
          headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          contentStyle: { backgroundColor: '#1A1A2E' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: '🚛 TruckPass',
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="checklist"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="history"
          options={{ title: 'Historique' }}
        />
        <Stack.Screen
          name="settings"
          options={{ title: 'Paramètres' }}
        />
      </Stack>
    </>
  );
}
