import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useChecklist } from '../../hooks/useChecklist';
import CategorySection from '../../components/CategorySection';
import ProgressBar from '../../components/ProgressBar';
import StatusBadge from '../../components/StatusBadge';
import { CheckStatus } from '../../data/types';
import { getScoreColor } from '../../utils/scoring';

type FilterMode = 'all' | 'blocking' | 'problems';

const ROUTE_LABELS: Record<string, string> = {
  'calais-dover': 'Calais → Dover',
  'dunkerque-dover': 'Dunkerque → Dover',
  eurotunnel: 'Eurotunnel',
};

export default function ChecklistScreen() {
  const { route } = useLocalSearchParams<{ route: string }>();
  const router = useRouter();
  const [filter, setFilter] = useState<FilterMode>('all');

  const {
    categories,
    scoreDetail,
    toggleItem,
    markProblem,
    clearProblem,
    resetChecklist,
    currentDirection,
  } = useChecklist();

  const routeLabel = ROUTE_LABELS[route ?? ''] ?? route;
  const dirLabel = currentDirection === 'fr-uk' ? 'FR → UK' : 'UK → FR';

  const handleLongPress = useCallback(
    (categoryId: string, itemId: string) => {
      const cat = categories.find((c) => c.id === categoryId);
      const item = cat?.items.find((i) => i.id === itemId);
      if (!item) return;

      if (item.status === 'problem') {
        clearProblem(categoryId, itemId);
        return;
      }

      Alert.alert(
        'Signaler un problème',
        `Marquer "${item.label}" comme problème ?`,
        [
          { text: 'Annuler', style: 'cancel' },
          {
            text: '❌ Signaler problème',
            style: 'destructive',
            onPress: () => markProblem(categoryId, itemId),
          },
        ]
      );
    },
    [categories, markProblem, clearProblem]
  );

  const handleToggle = useCallback(
    (categoryId: string, itemId: string, currentStatus: CheckStatus) => {
      if (currentStatus === 'problem') {
        clearProblem(categoryId, itemId);
      } else {
        toggleItem(categoryId, itemId, currentStatus);
      }
    },
    [toggleItem, clearProblem]
  );

  const handleReset = () => {
    Alert.alert(
      'Réinitialiser',
      'Remettre tous les items à zéro ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Réinitialiser', style: 'destructive', onPress: resetChecklist },
      ]
    );
  };

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => {
        if (filter === 'blocking') return item.severity === 'blocking';
        if (filter === 'problems') return item.status === 'problem';
        return true;
      }),
    }))
    .filter((cat) => cat.items.length > 0);

  const scoreColor = getScoreColor(scoreDetail.score);
  const canShowSummary = scoreDetail.completionPercent >= 50;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1A1A2E' }}>
      <Stack.Screen
        options={{
          title: `${routeLabel} • ${dirLabel}`,
          headerRight: () => (
            <TouchableOpacity onPress={handleReset} style={{ marginRight: 4 }}>
              <Text style={{ color: '#FFB300', fontSize: 14, fontWeight: '600' }}>Reset</Text>
            </TouchableOpacity>
          ),
        }}
      />

      {/* Progress bar + score */}
      <View style={{ backgroundColor: '#16213E', borderBottomWidth: 1, borderBottomColor: '#333355' }}>
        <ProgressBar
          checked={scoreDetail.checkedCount}
          total={scoreDetail.totalCount}
          color={scoreColor}
        />
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 10, gap: 10 }}>
          <StatusBadge score={scoreDetail.score} />
          <Text style={{ color: '#9E9E9E', fontSize: 13 }}>
            {scoreDetail.completionPercent}% complété
          </Text>
        </View>
      </View>

      {/* Filter bar */}
      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: 16,
          paddingVertical: 10,
          gap: 8,
        }}
      >
        {(['all', 'blocking', 'problems'] as FilterMode[]).map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 20,
              backgroundColor: filter === f ? '#0F3460' : '#2D2D2D',
              borderWidth: 1,
              borderColor: filter === f ? '#00C896' : 'transparent',
            }}
          >
            <Text style={{ color: filter === f ? '#00C896' : '#9E9E9E', fontSize: 13 }}>
              {f === 'all' ? 'Tous' : f === 'blocking' ? '⛔ Bloquants' : '❌ Problèmes'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Checklist */}
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
        {filteredCategories.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 40 }}>
            <Text style={{ color: '#9E9E9E', fontSize: 16 }}>
              {filter === 'problems' ? 'Aucun problème signalé ✓' : 'Aucun élément'}
            </Text>
          </View>
        ) : (
          filteredCategories.map((cat) => (
            <CategorySection
              key={cat.id}
              category={cat}
              onToggle={handleToggle}
              onLongPress={handleLongPress}
            />
          ))
        )}
      </ScrollView>

      {/* Floating summary button */}
      {canShowSummary && (
        <View
          style={{
            position: 'absolute',
            bottom: 24,
            left: 20,
            right: 20,
          }}
        >
          <TouchableOpacity
            onPress={() => router.push('/checklist/summary')}
            activeOpacity={0.85}
            style={{
              backgroundColor: scoreColor,
              borderRadius: 14,
              paddingVertical: 16,
              alignItems: 'center',
              shadowColor: scoreColor,
              shadowOpacity: 0.4,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 4 },
              elevation: 8,
            }}
          >
            <Text style={{ color: '#000', fontSize: 18, fontWeight: '800' }}>
              Voir le résumé →
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
