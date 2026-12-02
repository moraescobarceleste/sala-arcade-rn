import { loadMachinesCache, saveMachinesCache } from '@/storage/machinesCache';
import type { Machine, NewMachinePayload } from '@/types';

import { api } from './client';

export interface MachinesResult {
  machines: Machine[];
  fromCache: boolean;
}

export const fetchMachines = async (): Promise<Machine[]> => {
  const { data } = await api.get<Machine[]>('/machines');
  return data;
};

export const fetchMachinesWithCache = async (): Promise<MachinesResult> => {
  try {
    const machines = await fetchMachines();
    void saveMachinesCache(machines);
    return { machines, fromCache: false };
  } catch (error) {
    const cached = await loadMachinesCache();
    if (cached) {
      return { machines: cached, fromCache: true };
    }
    throw error;
  }
};

export const fetchMachine = async (id: string): Promise<Machine> => {
  try {
    const { data } = await api.get<Machine>(`/machines/${id}`);
    return data;
  } catch (error) {
    const cached = await loadMachinesCache();
    const machine = cached?.find((item) => item.id === id);
    if (machine) {
      return machine;
    }
    throw error;
  }
};

export const createMachine = async (payload: NewMachinePayload): Promise<Machine> => {
  const { data } = await api.post<Machine>('/machines', payload);
  return data;
};
