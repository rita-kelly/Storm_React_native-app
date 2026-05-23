import { Pressable, StyleSheet, Text } from 'react-native';
import { STORM_TYPE_STYLES } from '@/constants/Theme';
import { StormClassification } from '@/src/types';
import { useAppTheme } from '@/src/hooks/useAppTheme';

interface StormTypeChipProps {
  type: StormClassification;
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function StormTypeChip({ type, label, selected, onPress }: StormTypeChipProps) {
  const style = STORM_TYPE_STYLES[type];
  const { colors, radius } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          borderRadius: radius.full,
          borderColor: selected ? style.color : colors.border,
          backgroundColor: selected ? style.bg : colors.surface,
        },
        selected && { borderWidth: 2 },
      ]}>
      <Text style={styles.emoji}>{style.emoji}</Text>
      <Text
        style={[
          styles.label,
          { color: selected ? style.color : colors.text },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    marginRight: 10,
    gap: 6,
  },
  emoji: { fontSize: 16 },
  label: { fontSize: 13, fontWeight: '600' },
});
