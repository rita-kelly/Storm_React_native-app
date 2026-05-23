import { LinearGradient } from 'expo-linear-gradient';
import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ScrollViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

/** Hardcoded — avoids undefined gradient from hook/module load order. */
const GRADIENT_LIGHT = ['#DBEAFE', '#E0E7FF', '#E8EEF7'] as const;
const GRADIENT_DARK = ['#0B1220', '#111827', '#1E1B4B'] as const;

interface ScreenShellProps {
  children: ReactNode;
  scrollable?: boolean;
  scrollProps?: ScrollViewProps;
  noPadding?: boolean;
}

export function ScreenShell({
  children,
  scrollable = true,
  scrollProps,
  noPadding,
}: ScreenShellProps) {
  const scheme = useColorScheme();
  const colors = Colors[scheme] ?? Colors.light;

  const content = (
    <View style={[styles.inner, noPadding && styles.noPad]}>{children}</View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={scheme === 'dark' ? GRADIENT_DARK : GRADIENT_LIGHT}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        {scrollable ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            refreshControl={scrollProps?.refreshControl}
            keyboardShouldPersistTaps={scrollProps?.keyboardShouldPersistTaps}
            contentInsetAdjustmentBehavior={scrollProps?.contentInsetAdjustmentBehavior}>
            {content}
          </ScrollView>
        ) : (
          content
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  inner: { paddingHorizontal: 20, paddingBottom: 28 },
  noPad: { paddingHorizontal: 0 },
  scrollContent: { flexGrow: 1 },
});
