import { StyleSheet, View, type ViewProps } from 'react-native';
import { useAppTheme } from '@/src/hooks/useAppTheme';

interface CardProps extends ViewProps {
  elevated?: boolean;
  accent?: boolean;
}

export function Card({ style, elevated, accent, children, ...props }: CardProps) {
  const { colors, shadow, radius } = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: accent ? colors.tint : colors.border,
          borderRadius: radius.lg,
        },
        elevated && shadow(true),
        accent && styles.accentBorder,
        style,
      ]}
      {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderWidth: 1,
    marginBottom: 14,
  },
  accentBorder: { borderWidth: 1.5 },
});
