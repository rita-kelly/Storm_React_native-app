import Colors from '@/constants/Colors';
import { getShadow, Spacing, Radius, Typography } from '@/constants/Theme';
import { useColorScheme } from '@/components/useColorScheme';

export function useAppTheme() {
  const scheme = useColorScheme();
  const colors = Colors[scheme] ?? Colors.light;
  const isDark = scheme === 'dark';

  return {
    scheme,
    colors,
    isDark,
    spacing: Spacing,
    radius: Radius,
    typography: Typography,
    shadow: getShadow,
  };
}
