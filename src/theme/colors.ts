export const colors = {
  primary: '#FF6B00',       // brand orange
  background: '#FFFFFF',
  surface: '#F5F5F5',
  surfaceAlt: '#DEDEDE',
  text: '#1A1A1A',
  textSecondary: '#757575',
  border: '#E5E7EB',
  error: '#E53935',
  green: '#4CAF50',
} as const;

export type Colors = typeof colors;
