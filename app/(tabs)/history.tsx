import { useState } from 'react';
import { Alert, RefreshControl, StyleSheet } from 'react-native';
import { ScreenShell } from '@/src/components/ui/ScreenShell';
import { ScreenHeader } from '@/src/components/ui/ScreenHeader';
import { EmptyState } from '@/src/components/ui/EmptyState';
import { StormRecordCard } from '@/src/components/history/StormRecordCard';
import { useStormRecords } from '@/src/hooks/useStormRecords';
import { syncStormToCloud } from '@/src/services/cloudSyncService';
import { STORM_TYPES } from '@/src/constants/stormTypes';
import { useAppTheme } from '@/src/hooks/useAppTheme';

export default function HistoryScreen() {
  const { records, loading, reload, removeRecord } = useStormRecords();
  const { colors } = useAppTheme();
  const [syncingId, setSyncingId] = useState<string | null>(null);

  const stormLabel = (value: string) =>
    STORM_TYPES.find((t) => t.value === value)?.label ?? value;

  const handleSync = async (id: string) => {
    const record = records.find((r) => r.id === id);
    if (!record) return;
    setSyncingId(id);
    const result = await syncStormToCloud(record);
    setSyncingId(null);
    Alert.alert(
      result.ok ? 'Synced' : 'Cloud sync (stub)',
      result.ok
        ? `Uploaded with id ${result.remoteId}`
        : 'Set EXPO_PUBLIC_CLOUD_SYNC_URL to enable uploads.'
    );
  };

  return (
    <ScreenShell
      scrollProps={{
        refreshControl: (
          <RefreshControl
            refreshing={loading}
            onRefresh={reload}
            tintColor={colors.tint}
          />
        ),
      }}>
      <ScreenHeader
        emoji="📋"
        title="Storm Log"
        subtitle={`${records.length} chase${records.length !== 1 ? 's' : ''} on this device`}
        badge={records.length > 0 ? 'LOCAL STORAGE' : undefined}
      />

      {records.length === 0 && !loading && (
        <EmptyState
          emoji="🌪️"
          title="No chases yet"
          message="Document your first storm from the Document tab. Photos, GPS, and weather will be saved here."
        />
      )}

      {records.map((r) => (
        <StormRecordCard
          key={r.id}
          record={r}
          label={stormLabel(r.stormType)}
          syncing={syncingId === r.id}
          onSync={() => handleSync(r.id)}
          onDelete={() =>
            Alert.alert('Delete record?', 'This cannot be undone.', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Delete', style: 'destructive', onPress: () => removeRecord(r.id) },
            ])
          }
        />
      ))}
    </ScreenShell>
  );
}
