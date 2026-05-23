import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { STORM_TYPE_STYLES } from '@/constants/Theme';
import { StormRecord } from '@/src/types';
import { useAppTheme } from '@/src/hooks/useAppTheme';

interface StormLocationListProps {
  records: StormRecord[];
}

export function StormLocationList({ records }: StormLocationListProps) {
  const { colors, radius } = useAppTheme();

  if (!records.length) return null;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}>
      {records.map((r) => {
        const style = STORM_TYPE_STYLES[r.stormType];
        const lat = r.location.latitude.toFixed(4);
        const lng = r.location.longitude.toFixed(4);
        const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

        return (
          <Pressable
            key={r.id}
            onPress={() => Linking.openURL(mapsUrl)}
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.md,
              },
            ]}>
            <Text style={styles.emoji}>{style.emoji}</Text>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {r.stormType}
            </Text>
            <Text style={[styles.coords, { color: colors.textSecondary }]}>
              {lat}°, {lng}°
            </Text>
            <Text style={[styles.link, { color: colors.tint }]}>Open in Maps →</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: 20, gap: 10, paddingBottom: 8 },
  card: {
    width: 140,
    padding: 12,
    borderWidth: 1,
  },
  emoji: { fontSize: 22, marginBottom: 4 },
  title: { fontSize: 13, fontWeight: '700', textTransform: 'capitalize' },
  coords: { fontSize: 11, marginTop: 4 },
  link: { fontSize: 10, fontWeight: '600', marginTop: 6 },
});
