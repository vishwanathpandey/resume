export interface ThemePalette {
  mode: 'light' | 'dark';
  bg: string;
  bgSubtle: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  success: string;
  successSoft: string;
  chipBg: string;
  chipBorder: string;
  heroGradientStart: string;
  heroGradientEnd: string;
}

export const LIGHT_THEME: ThemePalette = {
  mode: 'light',
  bg: '#F4F7FB',
  bgSubtle: '#EAF0F8',
  surface: '#FFFFFF',
  surfaceElevated: '#F8FAFD',
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',
  textPrimary: '#0F172A',
  textSecondary: '#334155',
  textMuted: '#64748B',
  accent: '#1D4ED8',
  accentSoft: '#DBEAFE',
  accentText: '#1E40AF',
  success: '#047857',
  successSoft: '#D1FAE5',
  chipBg: '#F1F5F9',
  chipBorder: '#E2E8F0',
  heroGradientStart: '#0F172A',
  heroGradientEnd: '#1E3A8A',
};

export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  bg: '#090D16',
  bgSubtle: '#111827',
  surface: '#111827',
  surfaceElevated: '#1A2333',
  border: '#1F2937',
  borderStrong: '#334155',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  accent: '#60A5FA',
  accentSoft: '#1E3A8A',
  accentText: '#BFDBFE',
  success: '#34D399',
  successSoft: '#064E3B',
  chipBg: '#1E293B',
  chipBorder: '#334155',
  heroGradientStart: '#0F172A',
  heroGradientEnd: '#172554',
};
