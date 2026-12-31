export type ThemeId = 'dark' | 'light';

export interface ThemeOption {
  id: ThemeId;
  namePt: string;
  nameEn: string;
  descriptionPt: string;
  descriptionEn: string;
  color: string;
  swatch: string[];
  isDarkPalette: boolean;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'dark',
    namePt: 'Escuro',
    nameEn: 'Dark',
    descriptionPt: 'Cinza neutro elevado, o escuro oficial do portfólio.',
    descriptionEn: 'Elevated neutral gray, the portfolio dark theme.',
    color: '#3a3a3c',
    swatch: ['#1c1c1e', '#2c2c2e', '#3a3a3c', '#8e8e93', '#aeaeb2', '#f5f5f7'],
    isDarkPalette: true,
  },
  {
    id: 'light',
    namePt: 'Claro',
    nameEn: 'Light',
    descriptionPt: 'Interface nítida e minimalista com fundo claro e alto contraste.',
    descriptionEn: 'Crisp, minimalist interface with light background and high contrast.',
    color: '#ffffff',
    swatch: ['#ffffff', '#f9fafb', '#f3f4f6', '#4b5563', '#374151', '#111827'],
    isDarkPalette: false,
  },
];

// Preferências salvas dos temas antigos migram sem quebrar:
// graphite e dark viram o escuro oficial; cream e light viram o claro.
export function normalizeTheme(stored: string | null): ThemeId {
  return stored === 'light' || stored === 'cream' ? 'light' : 'dark';
}

export function isLightTheme(theme: ThemeId | string): boolean {
  return theme === 'light' || theme === 'cream';
}
