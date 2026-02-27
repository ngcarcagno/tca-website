export const themeConfig = {
  colors: {
    primary: {
      main: '#2463eb', // Vibrant Royal Blue
      dark: '#1e40af', // Deep Primary Blue
      light: '#60a5fa', 
    },
    secondary: {
      main: '#FBBF24', // Accent Gold
      light: '#fde68a',
    },
    background: {
      light: '#f6f6f8', // Pure Light base
      dark: '#111621',  
      cardBlue: '#e0f2fe',
      cardCream: '#fffbeb',
      cardGreen: '#dcfce7',
      cardPurple: '#f3e8ff',
      cardPink: '#fce7f3',
    },
    text: {
      primary: '#111827', // Dark for headings/body (formerly charcoal)
      secondary: '#4B5563', // Soft Gray
      light: '#ffffff',
      muted: '#9ca3af',
    },
    border: {
      light: '#e5e7eb',
      dark: '#374151',
    }
  },
  
  typography: {
    fonts: {
      display: '"Playfair Display", serif',
      body: '"DM Sans", sans-serif',
      ui: '"Inter", sans-serif',
    },
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
      '6xl': '3.75rem',
      '7xl': '4.5rem',
    },
    weights: {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      black: '900',
    },
    lineHeights: {
      tight: '1.1',
      normal: '1.5',
      relaxed: '1.625',
    }
  },
  
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
    '2xl': '4rem',
    '3xl': '6rem',
    '4xl': '8rem',
  },
  
  borderRadius: {
    sm: '0.5rem',
    md: '1rem',
    lg: '2rem',
    xl: '3rem',
    full: '9999px',
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    glow: '0 0 20px rgba(36, 99, 235, 0.15)',
    soft: '0 10px 40px -10px rgba(0,0,0,0.08)',
  },
  
  animations: {
    durations: {
      fast: '150ms',
      normal: '300ms',
      slow: '500ms',
    },
    easings: {
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    }
  },
  
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  zIndex: {
    base: 0,
    dropdown: 10,
    sticky: 20,
    modal: 50,
    cursor: 100,
  }
} as const;

export type ThemeConfig = typeof themeConfig;
