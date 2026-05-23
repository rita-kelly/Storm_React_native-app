/**
 * Cloud integration stub — wire to Firebase, Supabase, AWS S3, etc.
 * Do NOT commit API keys; load from environment at build time.
 *
 * Example: process.env.EXPO_PUBLIC_CLOUD_SYNC_URL
 */
import { StormRecord } from '@/src/types';

export interface CloudSyncConfig {
  endpoint: string;
  apiKey?: string;
}

const DEFAULT_ENDPOINT =
  process.env.EXPO_PUBLIC_CLOUD_SYNC_URL ?? 'https://api.example.com/storms';

export async function syncStormToCloud(
  record: StormRecord,
  config: CloudSyncConfig = { endpoint: DEFAULT_ENDPOINT }
): Promise<{ ok: boolean; remoteId?: string }> {
  if (!config.endpoint || config.endpoint.includes('example.com')) {
    // Integration placeholder — no real upload without configured endpoint
    return { ok: false };
  }

  try {
    const response = await fetch(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify(record),
    });

    if (!response.ok) return { ok: false };
    const body = (await response.json()) as { id?: string };
    return { ok: true, remoteId: body.id };
  } catch {
    return { ok: false };
  }
}
