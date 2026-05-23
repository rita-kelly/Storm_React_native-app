import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenShell } from '@/src/components/ui/ScreenShell';
import { ScreenHeader } from '@/src/components/ui/ScreenHeader';
import { StormMapView } from '@/src/components/map/StormMapView';
import { StormLocationList } from '@/src/components/map/StormLocationList';
import { useStormRecords } from '@/src/hooks/useStormRecords';
import { useAppTheme } from '@/src/hooks/useAppTheme';
import { STORM_TYPE_STYLES } from '@/constants/Theme';

const DEFAULT_CENTER = {
  latitude: 39.8283,
  longitude: -98.5795,
};

export default function MapScreen() {
  const { records } = useStormRecords();
  const { colors, shadow, radius } = useAppTheme();

  const { center, zoom } = useMemo(() => {
    if (records.length === 0) {
      return { center: DEFAULT_CENTER, zoom: 4 };
    }
    if (records.length === 1) {
      return { center: records[0].location, zoom: 11 };
    }
    const avgLat =
      records.reduce((s, r) => s + r.location.latitude, 0) / records.length;
    const avgLng =
      records.reduce((s, r) => s + r.location.longitude, 0) / records.length;
    return { center: { latitude: avgLat, longitude: avgLng }, zoom: 7 };
  }, [records]);

  return (
    <ScreenShell scrollable={false} noPadding>
      <View style={styles.container}>
        <View style={styles.headerPad}>
          <ScreenHeader
            emoji="🗺️"
            title="Chase Map"
            subtitle={
              records.length
                ? `${records.length} storm pin${records.length > 1 ? 's' : ''} on map`
                : 'Document storms to plot chase locations'
            }
            badge="OPENSTREETMAP"
          />
        </View>

        <View
          style={[
            styles.mapWrap,
            { borderColor: colors.border, borderRadius: radius.lg },
            shadow(true),
          ]}>
          <StormMapView records={records} center={center} zoom={zoom} />
        </View>

        {records.length === 0 ? (
          <View style={[styles.hint, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.hintText, { color: colors.textSecondary }]}>
              No pins yet — save a storm in Document to see it here.
            </Text>
          </View>
        ) : (
          <>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Chase locations</Text>
            <StormLocationList records={records} />
            <View style={[styles.legend, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              {records.slice(0, 5).map((r) => (
                <View key={r.id} style={styles.legendRow}>
                  <Text style={styles.legendEmoji}>{STORM_TYPE_STYLES[r.stormType].emoji}</Text>
                  <Text style={[styles.legendText, { color: colors.textSecondary }]}>
                    {r.stormType} · {new Date(r.capturedAt).toLocaleDateString()}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerPad: { paddingHorizontal: 20, paddingBottom: 8 },
  mapWrap: {
    flex: 1,
    marginHorizontal: 20,
    marginBottom: 10,
    overflow: 'hidden',
    borderWidth: 1,
    minHeight: 380,
  },
  hint: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  hintText: { fontSize: 13, fontWeight: '500', textAlign: 'center', lineHeight: 20 },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  legend: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
  },
  legendRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendEmoji: { fontSize: 16 },
  legendText: { fontSize: 12, fontWeight: '500', textTransform: 'capitalize' },
});
