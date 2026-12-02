import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type SortOrder = 'name' | 'zone' | 'tokens';

interface PreferencesState {
  sortOrder: SortOrder;
  compactMode: boolean;
  simulateOffline: boolean;
  setSortOrder: (order: SortOrder) => void;
  setCompactMode: (value: boolean) => void;
  setSimulateOffline: (value: boolean) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      sortOrder: 'name',
      compactMode: false,
      simulateOffline: false,
      setSortOrder: (sortOrder) => set({ sortOrder }),
      setCompactMode: (compactMode) => set({ compactMode }),
      setSimulateOffline: (simulateOffline) => set({ simulateOffline }),
    }),
    {
      name: 'arcade-preferences',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        sortOrder: state.sortOrder,
        compactMode: state.compactMode,
      }),
    },
  ),
);
