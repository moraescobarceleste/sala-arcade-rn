import { usePreferencesStore } from '@/store/usePreferencesStore';

export function usePreferences() {
  const sortOrder = usePreferencesStore((state) => state.sortOrder);
  const compactMode = usePreferencesStore((state) => state.compactMode);
  const setSortOrder = usePreferencesStore((state) => state.setSortOrder);
  const setCompactMode = usePreferencesStore((state) => state.setCompactMode);

  return { sortOrder, setSortOrder, compactMode, setCompactMode };
}
