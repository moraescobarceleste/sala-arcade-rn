import type { SortOrder } from '@/store/usePreferencesStore';
import type { MachineGenre } from '@/types';

export const GENRE_LABEL: Record<MachineGenre, string> = {
  shooter: 'Disparos',
  racing: 'Carreras',
  pinball: 'Pinball',
  sports: 'Deportes',
  'light-gun': 'Pistola de luz',
  crane: 'Grúa de premios',
  fighting: 'Peleas',
  puzzle: 'Puzzle',
  rhythm: 'Ritmo',
};

export const SORT_LABEL: Record<SortOrder, string> = {
  name: 'Nombre',
  zone: 'Zona',
  tokens: 'Fichas',
};
