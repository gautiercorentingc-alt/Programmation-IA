import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type AppLanguage = 'fr' | 'en';

interface SettingsState {
  driverName: string;
  language: AppLanguage;
  notificationsEnabled: boolean;
  notificationLeadMinutes: number;
  setDriverName: (name: string) => void;
  setLanguage: (lang: AppLanguage) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setNotificationLeadMinutes: (minutes: number) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      driverName: '',
      language: 'fr',
      notificationsEnabled: false,
      notificationLeadMinutes: 120,

      setDriverName: (name) => set({ driverName: name }),
      setLanguage: (language) => set({ language }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
      setNotificationLeadMinutes: (minutes) => set({ notificationLeadMinutes: minutes }),
    }),
    {
      name: 'truckpass-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
