import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/src/hooks/useAppTheme';
import { Typography } from '@/constants/Theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  emoji?: string;
}

export function ScreenHeader({ title, subtitle, badge, emoji }: ScreenHeaderProps) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
        <View style={styles.textCol}>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          {subtitle ? (
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>
      {badge ? (
        <View style={[styles.badge, { backgroundColor: colors.cardOverlay, borderColor: colors.border }]}>
          <Text style={[styles.badgeText, { color: colors.tint }]}>{badge}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 20, marginTop: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  emoji: { fontSize: 36 },
  textCol: { flex: 1 },
  title: { ...Typography.h1 },
  subtitle: { ...Typography.body, marginTop: 4, fontSize: 14 },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: { fontSize: 12, fontWeight: '700', letterSpacing: 0.3 },
});
