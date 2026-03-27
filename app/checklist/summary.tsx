import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Share,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { useChecklist } from '../../hooks/useChecklist';
import { getScoreColor, getScoreLabel } from '../../utils/scoring';
import ProgressBar from '../../components/ProgressBar';

const ROUTE_LABELS: Record<string, string> = {
  'calais-dover': 'Calais → Dover',
  'dunkerque-dover': 'Dunkerque → Dover',
  eurotunnel: 'Eurotunnel',
};

export default function SummaryScreen() {
  const router = useRouter();
  const { categories, scoreDetail, currentRoute, currentDirection, saveToHistory, resetChecklist } =
    useChecklist();

  const scoreColor = getScoreColor(scoreDetail.score);
  const scoreLabel = getScoreLabel(scoreDetail.score);
  const routeLabel = ROUTE_LABELS[currentRoute] ?? currentRoute;
  const dirLabel = currentDirection === 'fr-uk' ? 'FR → UK' : 'UK → FR';
  const today = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  const blockingItems = categories
    .flatMap((c) =>
      c.items
        .filter((i) => i.severity === 'blocking' && i.status !== 'ok')
        .map((i) => ({ ...i, categoryTitle: c.title }))
    );

  const warningItems = categories
    .flatMap((c) =>
      c.items
        .filter((i) => i.severity === 'warning' && i.status === 'problem')
        .map((i) => ({ ...i, categoryTitle: c.title }))
    );

  const handleSave = () => {
    saveToHistory();
    router.push('/history');
  };

  const handleRestart = () => {
    resetChecklist();
    router.back();
  };

  const handleShare = async () => {
    const problemLines = blockingItems.map(
      (i) => `• [${i.categoryTitle}] ${i.label} — ${i.status === 'problem' ? 'PROBLÈME' : 'NON VÉRIFIÉ'}`
    );
    const warningLines = warningItems.map(
      (i) => `• [${i.categoryTitle}] ${i.label} — PROBLÈME`
    );

    const text = [
      `TruckPass — Rapport de passage`,
      `${routeLabel} | ${dirLabel} | ${today}`,
      `Score : ${scoreDetail.score}`,
      `Progression : ${scoreDetail.checkedCount}/${scoreDetail.totalCount}`,
      '',
      blockingItems.length > 0 ? 'Points bloquants :' : '',
      ...problemLines,
      warningItems.length > 0 ? '\nAvertissements :' : '',
      ...warningLines,
    ]
      .filter((l) => l !== undefined)
      .join('\n');

    await Share.share({ message: text });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1A1A2E' }}>
      <Stack.Screen options={{ title: 'Résumé du passage' }} />

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Title */}
        <View style={{ marginBottom: 20 }}>
          <Text style={{ color: '#9E9E9E', fontSize: 13, marginBottom: 4 }}>
            RÉSUMÉ DU PASSAGE
          </Text>
          <Text style={{ color: '#E0E0E0', fontSize: 17, fontWeight: '600' }}>
            {routeLabel} · {dirLabel}
          </Text>
          <Text style={{ color: '#9E9E9E', fontSize: 14, marginTop: 2 }}>{today}</Text>
        </View>

        {/* Progress */}
        <View
          style={{
            backgroundColor: '#16213E',
            borderRadius: 12,
            paddingVertical: 8,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: '#333355',
          }}
        >
          <ProgressBar
            checked={scoreDetail.checkedCount}
            total={scoreDetail.totalCount}
            color={scoreColor}
          />
        </View>

        {/* Score card */}
        <View
          style={{
            backgroundColor: '#16213E',
            borderRadius: 14,
            padding: 20,
            borderWidth: 2,
            borderColor: scoreColor,
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 48 }}>
            {scoreDetail.score === 'GO' ? '🟢' : scoreDetail.score === 'ATTENTION' ? '🟡' : '🔴'}
          </Text>
          <Text
            style={{
              color: scoreColor,
              fontSize: 26,
              fontWeight: '800',
              marginTop: 8,
            }}
          >
            {scoreDetail.score}
          </Text>
          <Text style={{ color: '#9E9E9E', fontSize: 14, marginTop: 4, textAlign: 'center' }}>
            {scoreLabel}
          </Text>
        </View>

        {/* Blocking issues */}
        {blockingItems.length > 0 && (
          <View
            style={{
              backgroundColor: '#3D000022',
              borderRadius: 12,
              padding: 14,
              borderWidth: 1,
              borderColor: '#FF444466',
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                color: '#FF4444',
                fontSize: 14,
                fontWeight: '700',
                marginBottom: 10,
                textTransform: 'uppercase',
              }}
            >
              ⛔ Points bloquants non résolus
            </Text>
            {blockingItems.map((item) => (
              <View key={item.id} style={{ marginBottom: 6, flexDirection: 'row' }}>
                <Text style={{ color: '#FF4444', fontSize: 14, marginRight: 6 }}>•</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: '#E0E0E0', fontSize: 14 }}>{item.label}</Text>
                  <Text style={{ color: '#9E9E9E', fontSize: 12 }}>
                    {item.categoryTitle} —{' '}
                    <Text
                      style={{
                        color: item.status === 'problem' ? '#FF4444' : '#FFB300',
                        fontWeight: '700',
                      }}
                    >
                      {item.status === 'problem' ? 'Problème signalé' : 'Non vérifié'}
                    </Text>
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Warning issues */}
        {warningItems.length > 0 && (
          <View
            style={{
              backgroundColor: '#3D200022',
              borderRadius: 12,
              padding: 14,
              borderWidth: 1,
              borderColor: '#FFB30066',
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                color: '#FFB300',
                fontSize: 14,
                fontWeight: '700',
                marginBottom: 10,
                textTransform: 'uppercase',
              }}
            >
              ⚠️ Avertissements
            </Text>
            {warningItems.map((item) => (
              <View key={item.id} style={{ marginBottom: 6, flexDirection: 'row' }}>
                <Text style={{ color: '#FFB300', fontSize: 14, marginRight: 6 }}>•</Text>
                <Text style={{ color: '#E0E0E0', fontSize: 14, flex: 1 }}>{item.label}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Success message */}
        {scoreDetail.score === 'GO' && (
          <View
            style={{
              backgroundColor: '#003D2E',
              borderRadius: 12,
              padding: 16,
              borderWidth: 1,
              borderColor: '#00C89666',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <Text style={{ fontSize: 32 }}>✅</Text>
            <Text
              style={{ color: '#00C896', fontSize: 16, fontWeight: '700', marginTop: 8 }}
            >
              Tout est en ordre !
            </Text>
            <Text style={{ color: '#9E9E9E', fontSize: 14, marginTop: 4, textAlign: 'center' }}>
              Vous pouvez procéder à l'embarquement.
            </Text>
          </View>
        )}

        {/* Actions */}
        <TouchableOpacity
          onPress={handleSave}
          activeOpacity={0.85}
          style={{
            backgroundColor: '#00C896',
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <Text style={{ color: '#000', fontSize: 17, fontWeight: '800' }}>
            💾 Sauvegarder dans l'historique
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleShare}
          activeOpacity={0.85}
          style={{
            backgroundColor: '#16213E',
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: 'center',
            marginBottom: 12,
            borderWidth: 1,
            borderColor: '#333355',
          }}
        >
          <Text style={{ color: '#E0E0E0', fontSize: 17, fontWeight: '600' }}>
            📤 Partager le rapport
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleRestart}
          activeOpacity={0.85}
          style={{
            backgroundColor: '#16213E',
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#333355',
          }}
        >
          <Text style={{ color: '#9E9E9E', fontSize: 17, fontWeight: '600' }}>
            🔁 Recommencer
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
