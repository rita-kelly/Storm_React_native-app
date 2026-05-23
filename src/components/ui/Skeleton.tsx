import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, type ViewStyle } from 'react-native';
import { useAppTheme } from '@/src/hooks/useAppTheme';

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  style?: ViewStyle;
}

export function Skeleton({ width = '100%', height = 20, style }: SkeletonProps) {
  const opacity = useRef(new Animated.Value(0.35)).current;
  const { colors, isDark } = useAppTheme();
  const base = isDark ? 'rgba(71,85,105,0.6)' : 'rgba(203,213,225,0.8)';

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.9, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.35, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View style={[{ opacity, width, height }, style]}>
      <View style={[styles.block, { backgroundColor: base, height, borderColor: colors.border }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  block: { borderRadius: 10, borderWidth: StyleSheet.hairlineWidth },
});
