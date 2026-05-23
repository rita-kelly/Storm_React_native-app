import { StyleSheet, View } from 'react-native';
import { Card } from '@/src/components/ui/Card';
import { Skeleton } from '@/src/components/ui/Skeleton';

export function WeatherSkeleton() {
  return (
    <Card elevated>
      <View style={styles.heroRow}>
        <Skeleton height={56} width={56} style={styles.round} />
        <Skeleton height={48} width="40%" />
      </View>
      <Skeleton height={18} width="70%" style={styles.mb} />
      <Skeleton height={14} width="50%" style={styles.mbLg} />
      {[1, 2, 3, 4, 5].map((i) => (
        <Skeleton key={i} height={40} style={styles.mb} />
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  heroRow: { flexDirection: 'row', gap: 16, marginBottom: 20, alignItems: 'center' },
  round: { borderRadius: 28 },
  mb: { marginBottom: 10 },
  mbLg: { marginBottom: 20 },
});
