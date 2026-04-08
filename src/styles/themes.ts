export interface ThemeConfig {
  id: string;
  name: string;
  background: string;
  glow: string;
}

export const ATOMO_THEMES: ThemeConfig[] = [
  { 
    id: 'romance', 
    name: 'Romântico', 
    background: 'radial-gradient(circle, #FF758C 0%, #FF7EB3 100%)',
    glow: 'rgba(255, 117, 140, 0.4)'
  },
  { 
    id: 'dark', 
    name: 'Noite', 
    background: 'radial-gradient(circle, #232526 0%, #000000 100%)',
    glow: 'rgba(35, 37, 38, 0.4)'
  },
  { 
    id: 'neon', 
    name: 'Neon', 
    background: 'radial-gradient(circle, #614385 0%, #516395 100%)',
    glow: 'rgba(97, 67, 133, 0.4)'
  },
  { 
    id: 'luxury', 
    name: 'Ouro', 
    background: 'radial-gradient(circle, #1f1c2c 0%, #928dab 100%)',
    glow: 'rgba(31, 28, 44, 0.4)'
  },
];
