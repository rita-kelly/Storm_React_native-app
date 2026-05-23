import { useCallback, useEffect, useState } from 'react';
import {
  deleteStormRecord,
  loadStormRecords,
  saveStormRecord,
} from '@/src/services/storageService';
import { StormRecord } from '@/src/types';

export function useStormRecords() {
  const [records, setRecords] = useState<StormRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    const data = await loadStormRecords();
    setRecords(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const addRecord = useCallback(
    async (record: StormRecord) => {
      await saveStormRecord(record);
      await reload();
    },
    [reload]
  );

  const removeRecord = useCallback(
    async (id: string) => {
      await deleteStormRecord(id);
      await reload();
    },
    [reload]
  );

  return { records, loading, reload, addRecord, removeRecord };
}
