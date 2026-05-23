import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useAppTheme } from '@/src/hooks/useAppTheme';
import { Palette, Radius } from '@/constants/Theme';

type Variant = 'primary' | 'secondary' | 'outline' | 'danger' | 'success';

interface AppButtonProps extends PressableProps {
  label: string;
  variant?: Variant;
  size?: 'md' | 'lg';
}

export function AppButton({
  label,
  variant = 'primary',
  size = 'md',
  style,
  disabled,
  ...props
}: AppButtonProps) {
  const { colors, shadow } = useAppTheme();

  const bg =
    variant === 'primary'
      ? Palette.stormBlue
      : variant === 'success'
        ? Palette.success
        : variant === 'danger'
          ? Palette.danger
          : variant === 'secondary'
            ? colors.surfaceElevated
            : 'transparent';

  const textColor =
    variant === 'outline' ? colors.tint : variant === 'secondary' ? colors.text : '#fff';

  const elevatedStyle = variant === 'primary' ? shadow(true) : undefined;

  return (
    <Pressable
      style={(state) => {
        const userStyle: StyleProp<ViewStyle> =
          typeof style === 'function' ? style(state) : style;
        const { pressed } = state;
        return [
          styles.base,
          size === 'lg' && styles.lg,
          { backgroundColor: bg, borderColor: variant === 'outline' ? colors.tint : 'transparent' },
          variant === 'outline' && styles.outline,
          elevatedStyle,
          pressed && styles.pressed,
          disabled && styles.disabled,
          userStyle,
        ];
      }}
      disabled={disabled}
      {...props}>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: Radius.md,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  lg: { paddingVertical: 16 },
  outline: { borderWidth: 1.5 },
  label: { fontSize: 15, fontWeight: '700', letterSpacing: 0.3 },
  pressed: { opacity: 0.88, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.5 },
});
