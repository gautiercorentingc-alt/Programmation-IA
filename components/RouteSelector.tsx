import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Route, Direction } from '../data/types';

interface RouteSelectorProps {
  selectedRoute: Route;
  selectedDirection: Direction;
  onRouteChange: (route: Route) => void;
  onDirectionChange: (direction: Direction) => void;
}

const ROUTES: { value: Route; label: string; icon: string }[] = [
  { value: 'calais-dover', label: 'Calais', icon: '⚓' },
  { value: 'dunkerque-dover', label: 'Dunkerque', icon: '🚢' },
  { value: 'eurotunnel', label: 'Eurotunnel', icon: '🚇' },
];

const DIRECTIONS: { value: Direction; label: string }[] = [
  { value: 'fr-uk', label: 'France → Royaume-Uni' },
  { value: 'uk-fr', label: 'Royaume-Uni → France' },
];

function OptionButton<T extends string>({
  value,
  label,
  icon,
  selected,
  onPress,
}: {
  value: T;
  label: string;
  icon?: string;
  selected: boolean;
  onPress: (v: T) => void;
}) {
  return (
    <TouchableOpacity
      onPress={() => onPress(value)}
      activeOpacity={0.7}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 10,
        backgroundColor: selected ? '#0F3460' : 'transparent',
        borderWidth: 1.5,
        borderColor: selected ? '#00C896' : '#333355',
        marginBottom: 8,
      }}
    >
      {/* Radio dot */}
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 10,
          borderWidth: 2,
          borderColor: selected ? '#00C896' : '#9E9E9E',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 10,
        }}
      >
        {selected && (
          <View
            style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#00C896' }}
          />
        )}
      </View>
      {icon && <Text style={{ fontSize: 18, marginRight: 8 }}>{icon}</Text>}
      <Text
        style={{
          color: selected ? '#E0E0E0' : '#9E9E9E',
          fontSize: 16,
          fontWeight: selected ? '600' : '400',
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export default function RouteSelector({
  selectedRoute,
  selectedDirection,
  onRouteChange,
  onDirectionChange,
}: RouteSelectorProps) {
  return (
    <View>
      {/* Point de départ */}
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
        <Text
          style={{
            color: '#9E9E9E',
            fontSize: 13,
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: 0.8,
            marginBottom: 10,
          }}
        >
          📍 Point de départ
        </Text>
        {ROUTES.map((r) => (
          <OptionButton
            key={r.value}
            value={r.value}
            label={r.label}
            icon={r.icon}
            selected={selectedRoute === r.value}
            onPress={onRouteChange}
          />
        ))}
      </View>

      {/* Direction */}
      <View
        style={{
          backgroundColor: '#16213E',
          borderRadius: 12,
          padding: 14,
          borderWidth: 1,
          borderColor: '#333355',
        }}
      >
        <Text
          style={{
            color: '#9E9E9E',
            fontSize: 13,
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: 0.8,
            marginBottom: 10,
          }}
        >
          🧭 Direction
        </Text>
        {DIRECTIONS.map((d) => (
          <OptionButton
            key={d.value}
            value={d.value}
            label={d.label}
            selected={selectedDirection === d.value}
            onPress={onDirectionChange}
          />
        ))}
      </View>
    </View>
  );
}
