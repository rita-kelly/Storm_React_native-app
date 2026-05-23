import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { STORM_TYPE_STYLES } from '@/constants/Theme';
import { StormRecord } from '@/src/types';
import { useAppTheme } from '@/src/hooks/useAppTheme';

interface StormRecordCardProps {
  record: StormRecord;
  label: string;
  onSync: () => void;
  onDelete: () => void;
  syncing: boolean;
}

export function StormRecordCard({
  record,
  label,
  onSync,
  onDelete,
  syncing,
}: StormRecordCardProps) {
  const { colors, shadow, radius } = useAppTheme();
  const typeStyle = STORM_TYPE_STYLES[record.stormType];

  return (
    <View
      style={[
        styles.card,
        { borderRadius: radius.lg, borderColor: colors.border },
        shadow(true),
      ]}>
      <Image source={{ uri: record.photoUri }} style={styles.thumb} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.75)']}
        style={styles.thumbOverlay}
      />
      <Text style={styles.thumbEmoji}>{typeStyle.emoji}</Text>

      <View style={[styles.body, { backgroundColor: colors.surface }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.type, { color: colors.text }]}>{label}</Text>
          <View style={[styles.pill, { backgroundColor: typeStyle.bg }]}>
            <Text style={[styles.pillText, { color: typeStyle.color }]}>
              {record.weatherConditions.temperature}°C
            </Text>
          </View>
        </View>

        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          {new Date(record.capturedAt).toLocaleString()}
        </Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          📍 {record.location.latitude.toFixed(4)}°, {record.location.longitude.toFixed(4)}°
        </Text>
        <Text style={[styles.weather, { color: colors.tint }]}>
          💨 {record.weatherConditions.windSpeed} km/h · 🌧️{' '}
          {record.weatherConditions.precipitation}mm
        </Text>
        {record.notes ? (
          <Text style={[styles.notes, { color: colors.text }]} numberOfLines={2}>
            "{record.notes}"
          </Text>
        ) : null}

        <View style={styles.actions}>
          <Pressable onPress={onSync} style={[styles.actionBtn, { borderColor: colors.border }]}>
            <Text style={[styles.actionText, { color: colors.tint }]}>
              {syncing ? '⏳ Syncing' : '☁️ Sync'}
            </Text>
          </Pressable>
          <Pressable onPress={onDelete} style={[styles.actionBtn, { borderColor: colors.border }]}>
            <Text style={[styles.actionText, { color: '#EF4444' }]}>🗑️ Delete</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
  },
  thumb: { width: '100%', height: 160 },
  thumbOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 160,
  },
  thumbEmoji: {
    position: 'absolute',
    top: 12,
    right: 14,
    fontSize: 32,
  },
  body: { padding: 16 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  type: { fontSize: 18, fontWeight: '800' },
  pill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  pillText: { fontSize: 12, fontWeight: '700' },
  meta: { fontSize: 12, marginBottom: 2 },
  weather: { fontSize: 13, fontWeight: '600', marginTop: 6 },
  notes: { fontSize: 13, fontStyle: 'italic', marginTop: 8, lineHeight: 18 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  actionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  actionText: { fontSize: 13, fontWeight: '600' },
});
