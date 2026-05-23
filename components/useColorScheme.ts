import { useColorScheme as useColorSchemeCore } from 'react-native';
import type { ColorScheme } from '@/constants/Colors';

export const useColorScheme = (): ColorScheme => {
  const coreScheme = useColorSchemeCore();
  if (coreScheme === 'dark') return 'dark';
  return 'light';
};
