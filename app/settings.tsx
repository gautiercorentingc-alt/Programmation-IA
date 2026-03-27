import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { Stack } from 'expo-router';
import { useSettingsStore, AppLanguage } from '../stores/settingsStore';
import { useChecklistStore } from '../stores/checklistStore';

const NOTIFICATION_OPTIONS = [30, 60, 120, 240];

export default function SettingsScreen() {
  const {
    driverName,
    language,
    notificationsEnabled,
    notificationLeadMinutes,
    setDriverName,
    setLanguage,
    setNotificationsEnabled,
    setNotificationLeadMinutes,
  } = useSettingsStore();

  const { clearHistory } = useChecklistStore();

  const [nameInput, setNameInput] = useState(driverName);

  const handleSaveName = () => {
    setDriverName(nameInput.trim());
  };

  const handleClearData = () => {
    Alert.alert(
      'Remise à zéro',
      "Effacer l'historique de tous les passages ?",
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Effacer',
          style: 'destructive',
          onPress: () => {
            clearHistory();
            Alert.alert('', 'Historique effacé.');
          },
        },
      ]
    );
  };

  const formatLeadTime = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    return `${minutes / 60}h`;
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1A1A2E' }}>
      <Stack.Screen
        options={{
          title: 'Paramètres',
          headerStyle: { backgroundColor: '#0F3460' },
          headerTintColor: '#E0E0E0',
        }}
      />

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        {/* Driver name */}
        <SectionHeader title="Conducteur" />
        <SettingCard>
          <Text style={labelStyle}>Prénom du chauffeur</Text>
          <TextInput
            value={nameInput}
            onChangeText={setNameInput}
            onBlur={handleSaveName}
            onSubmitEditing={handleSaveName}
            placeholder="Votre prénom..."
            placeholderTextColor="#666"
            style={{
              color: '#E0E0E0',
              fontSize: 17,
              backgroundColor: '#0F3460',
              borderRadius: 8,
              paddingHorizontal: 14,
              paddingVertical: 12,
              marginTop: 8,
              borderWidth: 1,
              borderColor: '#333355',
            }}
            returnKeyType="done"
          />
        </SettingCard>

        {/* Language */}
        <SectionHeader title="Langue" />
        <SettingCard>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {(['fr', 'en'] as AppLanguage[]).map((lang) => (
              <TouchableOpacity
                key={lang}
                onPress={() => setLanguage(lang)}
                style={{
                  flex: 1,
                  paddingVertical: 12,
                  borderRadius: 10,
                  backgroundColor: language === lang ? '#0F3460' : 'transparent',
                  borderWidth: 1.5,
                  borderColor: language === lang ? '#00C896' : '#333355',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 24 }}>{lang === 'fr' ? '🇫🇷' : '🇬🇧'}</Text>
                <Text
                  style={{
                    color: language === lang ? '#00C896' : '#9E9E9E',
                    fontSize: 14,
                    fontWeight: language === lang ? '700' : '400',
                    marginTop: 4,
                  }}
                >
                  {lang === 'fr' ? 'Français' : 'English'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </SettingCard>

        {/* Notifications */}
        <SectionHeader title="Notifications" />
        <SettingCard>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <Text style={labelStyle}>Rappel pré-départ</Text>
              <Text style={{ color: '#9E9E9E', fontSize: 13, marginTop: 2 }}>
                Notification avant l'heure de départ
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#333355', true: '#00C896' }}
              thumbColor={notificationsEnabled ? '#fff' : '#9E9E9E'}
            />
          </View>

          {notificationsEnabled && (
            <View style={{ marginTop: 16 }}>
              <Text style={{ color: '#9E9E9E', fontSize: 14, marginBottom: 10 }}>
                Délai avant départ
              </Text>
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
                {NOTIFICATION_OPTIONS.map((mins) => (
                  <TouchableOpacity
                    key={mins}
                    onPress={() => setNotificationLeadMinutes(mins)}
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 8,
                      borderRadius: 20,
                      backgroundColor:
                        notificationLeadMinutes === mins ? '#0F3460' : '#2D2D2D',
                      borderWidth: 1,
                      borderColor:
                        notificationLeadMinutes === mins ? '#00C896' : 'transparent',
                    }}
                  >
                    <Text
                      style={{
                        color: notificationLeadMinutes === mins ? '#00C896' : '#9E9E9E',
                        fontSize: 14,
                        fontWeight: '600',
                      }}
                    >
                      {formatLeadTime(mins)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </SettingCard>

        {/* Données */}
        <SectionHeader title="Données" />
        <SettingCard>
          <TouchableOpacity
            onPress={handleClearData}
            style={{
              paddingVertical: 14,
              borderRadius: 10,
              backgroundColor: '#3D000033',
              borderWidth: 1,
              borderColor: '#FF444444',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#FF4444', fontSize: 16, fontWeight: '600' }}>
              🗑️ Effacer l'historique
            </Text>
          </TouchableOpacity>
        </SettingCard>

        {/* App info */}
        <View style={{ alignItems: 'center', marginTop: 32 }}>
          <Text style={{ color: '#444466', fontSize: 13 }}>TruckPass v1.0.0</Text>
          <Text style={{ color: '#444466', fontSize: 12, marginTop: 4 }}>
            Checklist Transmanche — Calais / Dunkerque / Eurotunnel
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <Text
      style={{
        color: '#9E9E9E',
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
        marginTop: 24,
        paddingLeft: 4,
      }}
    >
      {title}
    </Text>
  );
}

function SettingCard({ children }: { children: React.ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: '#16213E',
        borderRadius: 12,
        padding: 14,
        borderWidth: 1,
        borderColor: '#333355',
      }}
    >
      {children}
    </View>
  );
}

const labelStyle = {
  color: '#E0E0E0',
  fontSize: 16,
  fontWeight: '500' as const,
};
