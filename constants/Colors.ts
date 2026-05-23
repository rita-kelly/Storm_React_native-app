import { Palette } from './Theme';

const tintColorLight = Palette.stormBlue;
const tintColorDark = Palette.cyan;

export default {
  light: {
    text: '#0F172A',
    textSecondary: '#64748B',
    background: '#E8EEF7',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    tint: tintColorLight,
    accent: Palette.lightningDark,
    tabIconDefault: '#94A3B8',
    tabIconSelected: tintColorLight,
    border: 'rgba(15,23,42,0.08)',
    cardOverlay: 'rgba(59,130,246,0.06)',
    tabBar: 'rgba(255,255,255,0.95)',
  },
  dark: {
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    background: '#0B1220',
    surface: 'rgba(30,41,59,0.85)',
    surfaceElevated: 'rgba(51,65,85,0.9)',
    tint: tintColorDark,
    accent: Palette.lightning,
    tabIconDefault: '#64748B',
    tabIconSelected: tintColorDark,
    border: 'rgba(148,163,184,0.15)',
    cardOverlay: 'rgba(59,130,246,0.12)',
    tabBar: 'rgba(15,23,42,0.95)',
  },
};

export type ColorScheme = 'light' | 'dark';
