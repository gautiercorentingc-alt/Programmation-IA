import React from 'react';
import { View, Text } from 'react-native';
import { TripScore } from '../utils/scoring';

interface StatusBadgeProps {
  score: TripScore;
}

const SCORE_STYLES: Record<TripScore, { bg: string; text: string; label: string }> = {
  GO: { bg: '#00C896', text: '#000', label: '✅ GO' },
  ATTENTION: { bg: '#FFB300', text: '#000', label: '⚠️ ATTENTION' },
  'NO-GO': { bg: '#FF4444', text: '#fff', label: '❌ NO-GO' },
};

export default function StatusBadge({ score }: StatusBadgeProps) {
  const style = SCORE_STYLES[score];
  return (
    <View
      style={{
        backgroundColor: style.bg,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ color: style.text, fontWeight: '700', fontSize: 16 }}>
        {style.label}
      </Text>
    </View>
  );
}
