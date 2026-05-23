import { StormClassification } from '@/src/types';

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const Typography = {
  hero: { fontSize: 48, fontWeight: '800' as const, letterSpacing: -1 },
  h1: { fontSize: 28, fontWeight: '800' as const, letterSpacing: -0.5 },
  h2: { fontSize: 20, fontWeight: '700' as const },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  caption: { fontSize: 12, fontWeight: '500' as const },
  label: { fontSize: 13, fontWeight: '600' as const, letterSpacing: 0.5 },
} as const;

export const Palette = {
  stormBlue: '#3B82F6',
  stormIndigo: '#6366F1',
  stormPurple: '#8B5CF6',
  lightning: '#FBBF24',
  lightningDark: '#F59E0B',
  danger: '#EF4444',
  success: '#10B981',
  cyan: '#22D3EE',
} as const;

export const STORM_TYPE_STYLES: Record<
  StormClassification,
  { color: string; bg: string; emoji: string }
> = {
  thunderstorm: { color: '#A78BFA', bg: 'rgba(139,92,246,0.2)', emoji: '⛈️' },
  tornado: { color: '#F87171', bg: 'rgba(239,68,68,0.2)', emoji: '🌪️' },
  hail: { color: '#67E8F9', bg: 'rgba(34,211,238,0.2)', emoji: '🧊' },
  squall: { color: '#818CF8', bg: 'rgba(99,102,241,0.2)', emoji: '💨' },
  hurricane: { color: '#FCD34D', bg: 'rgba(245,158,11,0.2)', emoji: '🌀' },
  other: { color: '#94A3B8', bg: 'rgba(100,116,139,0.2)', emoji: '🌩️' },
};

export function weatherEmoji(code: number): string {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 48) return '🌫️';
  if (code <= 67) return '🌧️';
  if (code <= 77) return '❄️';
  if (code <= 86) return '🌦️';
  if (code <= 99) return '⛈️';
  return '🌡️';
}

export const BackgroundGradients = {
  light: ['#DBEAFE', '#E0E7FF', '#E8EEF7'] as const,
  dark: ['#0B1220', '#111827', '#1E1B4B'] as const,
};

export function getShadow(elevated: boolean) {
  return elevated
    ? {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 8,
      }
    : {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        elevation: 3,
      };
}
