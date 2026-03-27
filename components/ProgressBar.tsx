import React from 'react';
import { View, Text } from 'react-native';

interface ProgressBarProps {
  checked: number;
  total: number;
  color?: string;
}

export default function ProgressBar({ checked, total, color = '#00C896' }: ProgressBarProps) {
  const percent = total > 0 ? checked / total : 0;

  return (
    <View style={{ paddingHorizontal: 16, paddingVertical: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <Text style={{ color: '#9E9E9E', fontSize: 14 }}>Progression</Text>
        <Text style={{ color: '#E0E0E0', fontSize: 14, fontWeight: '600' }}>
          {checked}/{total}
        </Text>
      </View>
      <View
        style={{
          height: 8,
          backgroundColor: '#2D2D2D',
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            height: '100%',
            width: `${Math.round(percent * 100)}%`,
            backgroundColor: color,
            borderRadius: 4,
          }}
        />
      </View>
    </View>
  );
}
