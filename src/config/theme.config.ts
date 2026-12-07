export type ThemeMode = 'light' | 'dark' | 'system'

export const themeConfig = {
  storageKey: 'ehsan-portfolio-theme',
  defaultTheme: 'system' as ThemeMode,
  themes: ['light', 'dark', 'system'] as const,
} as const
