/** Central design tokens. See the art direction in the project brief. */
export const colors = {
  primary: '#2D6A4F', // vert santé
  primaryDark: '#1B4332',
  primaryLight: '#52B788',
  background: '#FAF7F2', // fond clair chaleureux
  surface: '#FFFFFF',
  accent: '#F4A261', // orange alertes calories
  text: '#1F2421',
  textMuted: '#6B7280',
  border: '#E7E2DA',
  danger: '#E76F51',
  success: '#2D6A4F',
  // Macro accent colors (protein / carbs / fat).
  protein: '#2D6A4F',
  carbs: '#F4A261',
  fat: '#E9C46A',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

export const typography = {
  title: { fontSize: 28, fontWeight: '700' as const },
  heading: { fontSize: 20, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
} as const;
