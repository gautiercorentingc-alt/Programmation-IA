import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CheckCategory, CheckStatus, Route, Direction, TripRecord } from '../data/types';
import { checklistFrUK } from '../data/checklist-fr-uk';
import { checklistUKFR } from '../data/checklist-uk-fr';

function deepCloneCategories(categories: CheckCategory[]): CheckCategory[] {
  return categories.map((cat) => ({
    ...cat,
    items: cat.items.map((item) => ({ ...item })),
  }));
}

interface ChecklistState {
  currentRoute: Route;
  currentDirection: Direction;
  categories: CheckCategory[];
  history: TripRecord[];
  setRoute: (route: Route) => void;
  setDirection: (direction: Direction) => void;
  initChecklist: (route: Route, direction: Direction) => void;
  setItemStatus: (categoryId: string, itemId: string, status: CheckStatus) => void;
  resetChecklist: () => void;
  saveToHistory: () => void;
  clearHistory: () => void;
}

export const useChecklistStore = create<ChecklistState>()(
  persist(
    (set, get) => ({
      currentRoute: 'calais-dover',
      currentDirection: 'fr-uk',
      categories: deepCloneCategories(checklistFrUK),
      history: [],

      setRoute: (route) => set({ currentRoute: route }),

      setDirection: (direction) => set({ currentDirection: direction }),

      initChecklist: (route, direction) => {
        const baseData = direction === 'fr-uk' ? checklistFrUK : checklistUKFR;
        set({
          currentRoute: route,
          currentDirection: direction,
          categories: deepCloneCategories(baseData),
        });
      },

      setItemStatus: (categoryId, itemId, status) => {
        set((state) => ({
          categories: state.categories.map((cat) => {
            if (cat.id !== categoryId) return cat;
            return {
              ...cat,
              items: cat.items.map((item) =>
                item.id === itemId ? { ...item, status } : item
              ),
            };
          }),
        }));
      },

      resetChecklist: () => {
        const { currentDirection } = get();
        const baseData = currentDirection === 'fr-uk' ? checklistFrUK : checklistUKFR;
        set({ categories: deepCloneCategories(baseData) });
      },

      saveToHistory: () => {
        const { currentRoute, currentDirection, categories } = get();
        const allItems = categories.flatMap((c) => c.items);
        const checkedCount = allItems.filter((i) => i.status !== 'unchecked').length;
        const blockingProblems = allItems.filter(
          (i) => i.severity === 'blocking' && i.status === 'problem'
        ).length;
        const warningProblems = allItems.filter(
          (i) => i.severity === 'warning' && i.status === 'problem'
        ).length;
        const uncheckedBlocking = allItems.filter(
          (i) => i.severity === 'blocking' && i.status === 'unchecked'
        ).length;

        let score: 'GO' | 'ATTENTION' | 'NO-GO' = 'GO';
        if (blockingProblems > 0) score = 'NO-GO';
        else if (uncheckedBlocking > 0 || warningProblems > 0) score = 'ATTENTION';

        const record: TripRecord = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          route: currentRoute,
          direction: currentDirection,
          score,
          checkedCount,
          totalCount: allItems.length,
          categories: deepCloneCategories(categories),
        };

        set((state) => ({ history: [record, ...state.history].slice(0, 50) }));
      },

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'truckpass-checklist',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
