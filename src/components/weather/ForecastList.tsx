import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Card } from '@/src/components/ui/Card';
import { DailyForecast } from '@/src/types';
import { weatherCodeToDescription } from '@/src/utils/weatherCodes';
import { useAppTheme } from '@/src/hooks/useAppTheme';
import { weatherEmoji } from '@/constants/Theme';

export function ForecastList({ forecast }: { forecast: DailyForecast[] }) {
  const { colors } = useAppTheme();

  if (!forecast.length) return null;

  return (
    <View style={styles.wrap}>
      <Text style={[styles.title, { color: colors.text }]}>7-Day Outlook</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {forecast.map((day) => (
          <Card key={day.date} style={styles.dayCard} elevated>
            <Text style={styles.dayEmoji}>{weatherEmoji(day.weatherCode)}</Text>
            <Text style={[styles.date, { color: colors.text }]}>
              {new Date(day.date).toLocaleDateString(undefined, {
                weekday: 'short',
              })}
            </Text>
            <Text style={[styles.desc, { color: colors.textSecondary }]} numberOfLines={1}>
              {weatherCodeToDescription(day.weatherCode)}
            </Text>
            <Text style={[styles.temp, { color: colors.tint }]}>
              {Math.round(day.tempMax)}° / {Math.round(day.tempMin)}°
            </Text>
            <Text style={[styles.meta, { color: colors.textSecondary }]}>
              {day.precipitation}mm · {day.windSpeedMax}km/h
            </Text>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginTop: 4 },
  title: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  dayCard: { width: 128, marginRight: 10, marginBottom: 0, padding: 14 },
  dayEmoji: { fontSize: 28, marginBottom: 6 },
  date: { fontWeight: '700', fontSize: 14, marginBottom: 2 },
  desc: { fontSize: 11, marginBottom: 6 },
  temp: { fontSize: 15, fontWeight: '800' },
  meta: { fontSize: 10, marginTop: 4 },
});
