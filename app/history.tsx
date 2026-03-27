import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Modal,
} from 'react-native';
import { Stack } from 'expo-router';
import { useChecklistStore } from '../stores/checklistStore';
import { TripRecord } from '../data/types';
import { getScoreColor } from '../utils/scoring';

const ROUTE_LABELS: Record<string, string> = {
  'calais-dover': 'Calais → Dover',
  'dunkerque-dover': 'Dunkerque → Dover',
  eurotunnel: 'Eurotunnel',
};

const SCORE_ICON: Record<string, string> = {
  GO: '✅',
  ATTENTION: '⚠️',
  'NO-GO': '❌',
};

function TripDetailModal({
  trip,
  visible,
  onClose,
}: {
  trip: TripRecord;
  visible: boolean;
  onClose: () => void;
}) {
  const date = new Date(trip.date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const scoreColor = getScoreColor(trip.score);

  const problemItems = trip.categories.flatMap((c) =>
    c.items
      .filter((i) => i.status !== 'ok' && i.status !== 'unchecked')
      .map((i) => ({ ...i, categoryTitle: c.title }))
  );

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={{ flex: 1, backgroundColor: '#1A1A2E' }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 16,
            borderBottomWidth: 1,
            borderBottomColor: '#333355',
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#E0E0E0', fontSize: 17, fontWeight: '700' }}>
              Détail du passage
            </Text>
            <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 2 }}>{date}</Text>
          </View>
          <TouchableOpacity onPress={onClose}>
            <Text style={{ color: '#9E9E9E', fontSize: 16 }}>✕ Fermer</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ padding: 16 }}>
          {/* Header */}
          <View
            style={{
              backgroundColor: '#16213E',
              borderRadius: 12,
              padding: 14,
              marginBottom: 16,
              borderWidth: 1,
              borderColor: '#333355',
            }}
          >
            <Text style={{ color: '#E0E0E0', fontSize: 16, fontWeight: '600' }}>
              {ROUTE_LABELS[trip.route] ?? trip.route}
            </Text>
            <Text style={{ color: '#9E9E9E', fontSize: 14, marginTop: 4 }}>
              {trip.direction === 'fr-uk' ? 'France → Royaume-Uni' : 'Royaume-Uni → France'}
            </Text>
            <Text style={{ color: '#9E9E9E', fontSize: 14, marginTop: 4 }}>
              {trip.checkedCount}/{trip.totalCount} vérifiés
            </Text>
            <View style={{ marginTop: 8 }}>
              <Text style={{ color: scoreColor, fontSize: 20, fontWeight: '800' }}>
                {SCORE_ICON[trip.score]} {trip.score}
              </Text>
            </View>
          </View>

          {/* Problem items */}
          {problemItems.length > 0 ? (
            <View>
              <Text
                style={{
                  color: '#FF4444',
                  fontSize: 14,
                  fontWeight: '700',
                  marginBottom: 10,
                  textTransform: 'uppercase',
                }}
              >
                Points problématiques
              </Text>
              {problemItems.map((item) => (
                <View
                  key={item.id}
                  style={{
                    backgroundColor: '#16213E',
                    borderRadius: 10,
                    padding: 12,
                    marginBottom: 8,
                    borderWidth: 1,
                    borderColor: '#FF444444',
                  }}
                >
                  <Text style={{ color: '#E0E0E0', fontSize: 15 }}>{item.label}</Text>
                  <Text style={{ color: '#9E9E9E', fontSize: 12, marginTop: 2 }}>
                    {item.categoryTitle}
                  </Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={{ alignItems: 'center', paddingTop: 20 }}>
              <Text style={{ color: '#00C896', fontSize: 16 }}>
                ✅ Aucun problème signalé
              </Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

export default function HistoryScreen() {
  const { history, clearHistory } = useChecklistStore();
  const [selectedTrip, setSelectedTrip] = useState<TripRecord | null>(null);

  const handleClearHistory = () => {
    Alert.alert(
      "Effacer l'historique",
      'Supprimer tous les passages enregistrés ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Effacer', style: 'destructive', onPress: clearHistory },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1A1A2E' }}>
      <Stack.Screen
        options={{
          title: 'Historique des passages',
          headerStyle: { backgroundColor: '#0F3460' },
          headerTintColor: '#E0E0E0',
          headerRight: () =>
            history.length > 0 ? (
              <TouchableOpacity onPress={handleClearHistory}>
                <Text style={{ color: '#FF4444', fontSize: 14 }}>Effacer</Text>
              </TouchableOpacity>
            ) : null,
        }}
      />

      {history.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 48 }}>📜</Text>
          <Text style={{ color: '#9E9E9E', fontSize: 16, marginTop: 12, textAlign: 'center' }}>
            Aucun passage enregistré
          </Text>
          <Text style={{ color: '#666', fontSize: 14, marginTop: 8, textAlign: 'center' }}>
            Les passages sauvegardés{'\n'}apparaîtront ici
          </Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16 }}>
          {history.map((trip) => {
            const date = new Date(trip.date);
            const scoreColor = getScoreColor(trip.score);
            return (
              <TouchableOpacity
                key={trip.id}
                onPress={() => setSelectedTrip(trip)}
                activeOpacity={0.7}
                style={{
                  backgroundColor: '#16213E',
                  borderRadius: 12,
                  padding: 14,
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: '#333355',
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                {/* Score indicator */}
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: scoreColor + '22',
                    borderWidth: 2,
                    borderColor: scoreColor,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                  }}
                >
                  <Text style={{ fontSize: 20 }}>{SCORE_ICON[trip.score]}</Text>
                </View>

                {/* Info */}
                <View style={{ flex: 1 }}>
                  <Text style={{ color: '#E0E0E0', fontSize: 15, fontWeight: '600' }}>
                    {ROUTE_LABELS[trip.route] ?? trip.route}
                  </Text>
                  <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 2 }}>
                    {trip.direction === 'fr-uk' ? 'FR → UK' : 'UK → FR'} •{' '}
                    {date.toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: '2-digit',
                    })}{' '}
                    {date.getHours().toString().padStart(2, '0')}h
                    {date.getMinutes().toString().padStart(2, '0')}
                  </Text>
                  <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 2 }}>
                    {trip.checkedCount}/{trip.totalCount} vérifiés
                  </Text>
                </View>

                <Text style={{ color: scoreColor, fontWeight: '700', fontSize: 15 }}>
                  {trip.score}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      )}

      {selectedTrip && (
        <TripDetailModal
          trip={selectedTrip}
          visible={true}
          onClose={() => setSelectedTrip(null)}
        />
      )}
    </SafeAreaView>
  );
}
