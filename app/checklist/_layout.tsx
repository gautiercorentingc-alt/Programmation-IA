import { Stack } from 'expo-router';

export default function ChecklistLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#0F3460' },
        headerTintColor: '#E0E0E0',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: '#1A1A2E' },
      }}
    />
  );
}
