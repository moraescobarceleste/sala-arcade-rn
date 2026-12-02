import type { SortOrder } from '@/store/usePreferencesStore';
import type { Machine } from '@/types';

const byName = (a: Machine, b: Machine): number => a.name.localeCompare(b.name, 'es');

export function sortMachines(machines: Machine[], order: SortOrder): Machine[] {
  const sorted = [...machines];
  switch (order) {
    case 'zone':
      return sorted.sort((a, b) => a.zone.localeCompare(b.zone, 'es') || byName(a, b));
    case 'tokens':
      return sorted.sort((a, b) => a.tokensPerPlay - b.tokensPerPlay || byName(a, b));
    default:
      return sorted.sort(byName);
  }
}
