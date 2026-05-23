import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '@/src/components/ui/Card';
import { MetricRow } from '@/src/components/ui/MetricRow';
import { CurrentWeather } from '@/src/types';
import { useAppTheme } from '@/src/hooks/useAppTheme';
import { weatherEmoji } from '@/constants/Theme';
import { Typography } from '@/constants/Theme';

interface WeatherCardProps {
  weather: CurrentWeather;
  isMock?: boolean;
}

export function WeatherCard({ weather, isMock }: WeatherCardProps) {
  const { current, location, fetchedAt } = weather;
  const { colors } = useAppTheme();
  const emoji = weatherEmoji(current.weatherCode);

  return (
    <Card elevated accent>
      <LinearGradient
        colors={['rgba(59,130,246,0.35)', 'rgba(99,102,241,0.15)', 'transparent']}
        style={styles.heroGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>{emoji}</Text>
        <View style={styles.heroText}>
          <Text style={[styles.temp, { color: colors.text }]}>
            {Math.round(current.temperature)}°
          </Text>
          <Text style={[styles.unit, { color: colors.textSecondary }]}>Celsius</Text>
        </View>
      </View>

      <Text style={[styles.heading, { color: colors.text }]}>
        {current.description}
        {isMock ? ' · Demo' : ''}
      </Text>
      <Text style={[styles.coords, { color: colors.textSecondary }]}>
        📍 {location.latitude.toFixed(4)}°, {location.longitude.toFixed(4)}°
      </Text>
      <Text style={[styles.time, { color: colors.textSecondary }]}>
        Updated {new Date(fetchedAt).toLocaleString()}
      </Text>

      <View style={[styles.metrics, { borderTopColor: colors.border }]}>
        <MetricRow icon="💨" label="Wind" value={`${current.windSpeed} km/h`} highlight />
        <MetricRow icon="🧭" label="Direction" value={`${current.windDirection}°`} />
        <MetricRow icon="🌧️" label="Precipitation" value={`${current.precipitation} mm`} highlight />
        <MetricRow icon="💧" label="Humidity" value={`${current.humidity}%`} />
        <MetricRow icon="📊" label="Pressure" value={`${current.pressure} hPa`} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  heroGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 16,
  },
  heroEmoji: { fontSize: 56 },
  heroText: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  temp: { ...Typography.hero, fontSize: 52 },
  unit: { fontSize: 16, marginBottom: 10, fontWeight: '600' },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 6 },
  coords: { fontSize: 13, marginBottom: 2 },
  time: { fontSize: 12, marginBottom: 14 },
  metrics: { marginTop: 8, paddingTop: 4, borderTopWidth: 1 },
});
