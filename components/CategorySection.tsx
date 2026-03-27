import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CheckCategory, CheckStatus } from '../data/types';
import CheckItemComponent from './CheckItemComponent';

interface CategorySectionProps {
  category: CheckCategory;
  onToggle: (categoryId: string, itemId: string, currentStatus: CheckStatus) => void;
  onLongPress: (categoryId: string, itemId: string) => void;
  defaultExpanded?: boolean;
}

export default function CategorySection({
  category,
  onToggle,
  onLongPress,
  defaultExpanded = true,
}: CategorySectionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const checkedCount = category.items.filter((i) => i.status !== 'unchecked').length;
  const problemCount = category.items.filter((i) => i.status === 'problem').length;
  const total = category.items.length;

  const allDone = checkedCount === total;
  const hasProblems = problemCount > 0;

  let headerBorderColor = '#333355';
  if (hasProblems) headerBorderColor = '#FF444466';
  else if (allDone) headerBorderColor = '#00C89666';

  return (
    <View
      style={{
        marginBottom: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: headerBorderColor,
        overflow: 'hidden',
        backgroundColor: '#16213E',
      }}
    >
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setExpanded((v) => !v)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 14,
          backgroundColor: '#0F3460',
        }}
      >
        <Text style={{ fontSize: 22, marginRight: 10 }}>{category.emoji}</Text>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#E0E0E0', fontSize: 17, fontWeight: '700' }}>
            {category.title}
          </Text>
          <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 2 }}>
            {checkedCount}/{total} vérifiés
            {hasProblems ? `  •  ${problemCount} problème${problemCount > 1 ? 's' : ''}` : ''}
          </Text>
        </View>
        {/* Mini progress bar */}
        <View
          style={{
            width: 48,
            height: 6,
            backgroundColor: '#2D2D2D',
            borderRadius: 3,
            overflow: 'hidden',
            marginRight: 10,
          }}
        >
          <View
            style={{
              height: '100%',
              width: `${Math.round((checkedCount / total) * 100)}%`,
              backgroundColor: hasProblems ? '#FF4444' : '#00C896',
              borderRadius: 3,
            }}
          />
        </View>
        <Text style={{ color: '#9E9E9E', fontSize: 18 }}>{expanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {expanded && (
        <View style={{ padding: 10 }}>
          {category.items.map((item) => (
            <CheckItemComponent
              key={item.id}
              item={item}
              categoryId={category.id}
              onToggle={onToggle}
              onLongPress={onLongPress}
            />
          ))}
        </View>
      )}
    </View>
  );
}
