import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Machine } from '@/types';

const CACHE_KEY = 'machines-cache-v1';

export async function saveMachinesCache(machines: Machine[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(machines));
  } catch {
    // La caché es opcional: si falla al guardar, la app sigue funcionando.
  }
}

export async function loadMachinesCache(): Promise<Machine[] | null> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Machine[]) : null;
  } catch {
    return null;
  }
}
