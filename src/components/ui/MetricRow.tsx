import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/hooks/useAppTheme';

interface MetricRowProps {
  label: string;
  value: string;
  icon?: string;
  highlight?: boolean;
}

export function MetricRow({ label, value, icon, highlight }: MetricRowProps) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <View style={styles.left}>
        {icon ? <Text style={styles.icon}>{icon}</Text> : null}
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      </View>
      <Text
        style={[
          styles.value,
          { color: highlight ? colors.accent : colors.text },
          highlight && styles.highlight,
        ]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  icon: { fontSize: 16 },
  label: { fontSize: 14 },
  value: { fontSize: 15, fontWeight: '600' },
  highlight: { fontWeight: '800', fontSize: 16 },
});
