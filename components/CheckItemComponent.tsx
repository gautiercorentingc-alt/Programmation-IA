import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { CheckItem, CheckStatus } from '../data/types';

interface CheckItemProps {
  item: CheckItem;
  categoryId: string;
  onToggle: (categoryId: string, itemId: string, currentStatus: CheckStatus) => void;
  onLongPress: (categoryId: string, itemId: string) => void;
}

const SEVERITY_COLORS = {
  blocking: '#FF4444',
  warning: '#FFB300',
  info: '#64B5F6',
};

const STATUS_BG = {
  unchecked: '#2D2D2D',
  ok: '#003D2E',
  problem: '#3D0000',
};

const STATUS_BORDER = {
  unchecked: '#444466',
  ok: '#00C896',
  problem: '#FF4444',
};

export default function CheckItemComponent({
  item,
  categoryId,
  onToggle,
  onLongPress,
}: CheckItemProps) {
  const [expanded, setExpanded] = useState(false);

  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle(categoryId, item.id, item.status);
  };

  const handleLongPress = async () => {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    onLongPress(categoryId, item.id);
  };

  const statusIcon = item.status === 'ok' ? '✓' : item.status === 'problem' ? '!' : '○';
  const statusColor =
    item.status === 'ok' ? '#00C896' : item.status === 'problem' ? '#FF4444' : '#9E9E9E';

  return (
    <View
      style={{
        backgroundColor: STATUS_BG[item.status],
        borderWidth: 1,
        borderColor: STATUS_BORDER[item.status],
        borderRadius: 10,
        marginBottom: 8,
        overflow: 'hidden',
      }}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={handlePress}
        onLongPress={handleLongPress}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 14,
          minHeight: 56,
        }}
      >
        {/* Status indicator circle */}
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            borderWidth: 2,
            borderColor: statusColor,
            backgroundColor:
              item.status === 'ok'
                ? '#00C896'
                : item.status === 'problem'
                ? '#FF4444'
                : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}
        >
          <Text
            style={{
              color: item.status === 'unchecked' ? '#9E9E9E' : '#fff',
              fontSize: 18,
              fontWeight: '700',
            }}
          >
            {statusIcon}
          </Text>
        </View>

        {/* Label + severity */}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: '#E0E0E0',
              fontSize: 16,
              fontWeight: '500',
              lineHeight: 22,
            }}
          >
            {item.label}
          </Text>
          {item.severity === 'blocking' && (
            <Text
              style={{
                color: SEVERITY_COLORS.blocking,
                fontSize: 11,
                fontWeight: '700',
                marginTop: 2,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}
            >
              ⛔ BLOQUANT
            </Text>
          )}
          {item.severity === 'warning' && (
            <Text
              style={{
                color: SEVERITY_COLORS.warning,
                fontSize: 11,
                fontWeight: '700',
                marginTop: 2,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
              }}
            >
              ⚠️ AVERTISSEMENT
            </Text>
          )}
        </View>

        {/* Detail toggle */}
        {item.detail ? (
          <TouchableOpacity
            onPress={() => setExpanded((v) => !v)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={{ color: '#9E9E9E', fontSize: 20 }}>{expanded ? '▲' : '▼'}</Text>
          </TouchableOpacity>
        ) : null}
      </TouchableOpacity>

      {/* Detail section */}
      {expanded && item.detail ? (
        <View
          style={{
            paddingHorizontal: 14,
            paddingBottom: 12,
            paddingTop: 0,
            borderTopWidth: 1,
            borderTopColor: '#333355',
          }}
        >
          <Text style={{ color: '#9E9E9E', fontSize: 14, lineHeight: 20 }}>
            {item.detail}
          </Text>
        </View>
      ) : null}

      {/* Problem banner */}
      {item.status === 'problem' && (
        <View
          style={{
            backgroundColor: '#FF444422',
            paddingHorizontal: 14,
            paddingVertical: 6,
            borderTopWidth: 1,
            borderTopColor: '#FF444444',
          }}
        >
          <Text style={{ color: '#FF4444', fontSize: 12, fontWeight: '600' }}>
            Problème signalé — Appuyez pour effacer
          </Text>
        </View>
      )}
    </View>
  );
}
