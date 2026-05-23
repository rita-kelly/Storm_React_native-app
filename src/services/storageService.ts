import AsyncStorage from '@react-native-async-storage/async-storage';
import { StormRecord } from '@/src/types';

const STORAGE_KEY = '@storm_chaser/records';

export async function loadStormRecords(): Promise<StormRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StormRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveStormRecord(record: StormRecord): Promise<void> {
  const existing = await loadStormRecords();
  const updated = [record, ...existing.filter((r) => r.id !== record.id)];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export async function deleteStormRecord(id: string): Promise<void> {
  const existing = await loadStormRecords();
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(existing.filter((r) => r.id !== id))
  );
}

export async function getStormRecordById(id: string): Promise<StormRecord | null> {
  const records = await loadStormRecords();
  return records.find((r) => r.id === id) ?? null;
}
