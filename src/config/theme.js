import { DarkTheme } from '@react-navigation/native';

// Paleta dark mode do TuneGuess (cinzento bastante escuro + roxo como destaque)
export const colors = {
  background: '#1B1C20',
  surface: '#26272D',
  surfaceAlt: '#32343C',
  border: '#3F414B',
  text: '#ECEDF2',
  muted: '#A3A6B3',
  primary: '#5B4FE0',
  onPrimary: '#FFFFFF',
  accent: '#B3AEFF',
  success: '#4ADE80',
  danger: '#F87171',
};

export const spacing = { sm: 8, md: 12, lg: 16 };
export const radius = { md: 12, pill: 22 };

// Tema do React Navigation (mantém "fonts" do DarkTheme e troca as cores)
export const navigationTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.accent,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.primary,
  },
};

export const stackScreenOptions = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.text,
  headerTitleStyle: { fontWeight: '700' },
  contentStyle: { backgroundColor: colors.background },
};
