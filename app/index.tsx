import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useChecklistStore } from '../stores/checklistStore';
import { useSettingsStore } from '../stores/settingsStore';
import RouteSelector from '../components/RouteSelector';
import { Route, Direction } from '../data/types';

function formatDate(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.toDateString() === now.toDateString()) {
    return `aujourd'hui ${d.getHours().toString().padStart(2, '0')}h${d.getMinutes().toString().padStart(2, '0')}`;
  }
  if (d.toDateString() === yesterday.toDateString()) {
    return `hier ${d.getHours().toString().padStart(2, '0')}h${d.getMinutes().toString().padStart(2, '0')}`;
  }
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' });
}

const SCORE_ICON: Record<string, string> = {
  GO: '✅',
  ATTENTION: '⚠️',
  'NO-GO': '❌',
};

export default function HomeScreen() {
  const router = useRouter();
  const { currentRoute, currentDirection, history, setRoute, setDirection, initChecklist } =
    useChecklistStore();
  const { driverName } = useSettingsStore();

  const [selectedRoute, setSelectedRoute] = useState<Route>(currentRoute);
  const [selectedDirection, setSelectedDirection] = useState<Direction>(currentDirection);

  const lastTrip = history[0];

  const handleStart = () => {
    initChecklist(selectedRoute, selectedDirection);
    router.push(`/checklist/${selectedRoute}?direction=${selectedDirection}`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1A1A2E' }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Header */}
        <View style={{ marginBottom: 28 }}>
          <Text
            style={{
              color: '#00C896',
              fontSize: 32,
              fontWeight: '800',
              letterSpacing: -0.5,
            }}
          >
            🚛 TruckPass
          </Text>
          <Text style={{ color: '#9E9E9E', fontSize: 15, marginTop: 2 }}>
            Checklist Transmanche
          </Text>
          {driverName ? (
            <Text style={{ color: '#E0E0E0', fontSize: 18, marginTop: 10, fontWeight: '600' }}>
              Bonjour, {driverName} 👋
            </Text>
          ) : null}
        </View>

        {/* Route Selector */}
        <RouteSelector
          selectedRoute={selectedRoute}
          selectedDirection={selectedDirection}
          onRouteChange={setSelectedRoute}
          onDirectionChange={setSelectedDirection}
        />

        {/* Start Button */}
        <TouchableOpacity
          onPress={handleStart}
          activeOpacity={0.85}
          style={{
            backgroundColor: '#00C896',
            borderRadius: 14,
            paddingVertical: 18,
            alignItems: 'center',
            marginTop: 24,
            shadowColor: '#00C896',
            shadowOpacity: 0.3,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 4 },
            elevation: 6,
          }}
        >
          <Text style={{ color: '#000', fontSize: 20, fontWeight: '800', letterSpacing: 0.3 }}>
            🚀 Démarrer la checklist
          </Text>
        </TouchableOpacity>

        {/* Last trip */}
        {lastTrip && (
          <View
            style={{
              marginTop: 24,
              backgroundColor: '#16213E',
              borderRadius: 12,
              padding: 14,
              borderWidth: 1,
              borderColor: '#333355',
            }}
          >
            <Text style={{ color: '#9E9E9E', fontSize: 13, marginBottom: 6 }}>
              Dernier passage
            </Text>
            <Text style={{ color: '#E0E0E0', fontSize: 15 }}>
              {SCORE_ICON[lastTrip.score]}{' '}
              {lastTrip.direction === 'fr-uk' ? 'FR → UK' : 'UK → FR'} —{' '}
              {formatDate(lastTrip.date)}
            </Text>
            <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 4 }}>
              {lastTrip.checkedCount}/{lastTrip.totalCount} vérifiés
            </Text>
          </View>
        )}

        {/* Quick links */}
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
          <TouchableOpacity
            onPress={() => router.push('/history')}
            style={{
              flex: 1,
              backgroundColor: '#16213E',
              borderRadius: 10,
              padding: 14,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#333355',
            }}
          >
            <Text style={{ fontSize: 22 }}>📜</Text>
            <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 4 }}>Historique</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push('/settings')}
            style={{
              flex: 1,
              backgroundColor: '#16213E',
              borderRadius: 10,
              padding: 14,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: '#333355',
            }}
          >
            <Text style={{ fontSize: 22 }}>⚙️</Text>
            <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 4 }}>Paramètres</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
