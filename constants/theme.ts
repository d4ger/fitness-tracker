import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#11181C',
    textMuted: '#687076',
    background: '#fff',
    card: '#fff',
    border: '#e5e7eb',
    tint: '#0a7ea4',
    primary: '#0a7ea4',
    primaryForeground: '#fff',
    secondary: '#6366f1',
    secondaryForeground: '#fff',
    success: '#22c55e',
    successForeground: '#fff',
    destructive: '#ef4444',
    destructiveForeground: '#fff',
    muted: '#f4f4f5',
    mutedForeground: '#71717a',
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: '#0a7ea4',
  },
  dark: {
    text: '#ECEDEE',
    textMuted: '#9BA1A6',
    background: '#151718',
    card: '#1c1c1e',
    border: '#2c2c2e',
    tint: '#fff',
    primary: '#0a7ea4',
    primaryForeground: '#fff',
    secondary: '#6366f1',
    secondaryForeground: '#fff',
    success: '#22c55e',
    successForeground: '#fff',
    destructive: '#ef4444',
    destructiveForeground: '#fff',
    muted: '#27272a',
    mutedForeground: '#a1a1aa',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#fff',
  },
};

export const MuscleGroupColors: Record<string, { bg: string; text: string }> = {
  Chest: { bg: '#fee2e2', text: '#b91c1c' },
  Back: { bg: '#dbeafe', text: '#1d4ed8' },
  Legs: { bg: '#dcfce7', text: '#15803d' },
  Shoulders: { bg: '#fef9c3', text: '#a16207' },
  Arms: { bg: '#f3e8ff', text: '#7c3aed' },
  Core: { bg: '#ffedd5', text: '#c2410c' },
  Cardio: { bg: '#fce7f3', text: '#be185d' },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
});
