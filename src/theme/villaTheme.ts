import { createTheme, responsiveFontSizes } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    limestone: Palette['primary'];
    espresso: Palette['primary'];
    sand: {
      main: string;
      light: string;
      dark: string;
    };
  }
  interface PaletteOptions {
    limestone?: PaletteOptions['primary'];
    espresso?: PaletteOptions['primary'];
    sand?: {
      main: string;
      light: string;
      dark: string;
    };
  }
}

const displayFont = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
const bodyFont = '"Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, sans-serif';

let villaTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#4A3728', // Deep Teak / Bali Wood
      light: '#6D5441',
      dark: '#2F2218',
      contrastText: '#FAF7F2',
    },
    secondary: {
      main: '#4A634E', // Tropical Bamboo / Sage Green
      light: '#6B856F',
      dark: '#334636',
      contrastText: '#FAF7F2',
    },
    warning: {
      main: '#C86D51', // Muted Terracotta / Sunset Clay (CTA Accent)
      light: '#D98970',
      dark: '#A85238',
      contrastText: '#FAF7F2',
    },
    background: {
      default: '#FAF7F2', // Alabaster Sand / Linen
      paper: '#F1ECE4', // Warm Limestone
    },
    text: {
      primary: '#2F241C',
      secondary: '#625347',
    },
    divider: 'rgba(74, 55, 40, 0.12)',
    limestone: {
      main: '#F1ECE4',
      light: '#F7F3ED',
      dark: '#E4DCCE',
      contrastText: '#4A3728',
    },
    espresso: {
      main: '#231C16',
      light: '#3A2F26',
      dark: '#16110D',
      contrastText: '#FAF7F2',
    },
    sand: {
      main: '#FAF7F2',
      light: '#FFFFFF',
      dark: '#EDE5D8',
    },
  },
  typography: {
    fontFamily: bodyFont,
    h1: {
      fontFamily: displayFont,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      lineHeight: 1.08,
    },
    h2: {
      fontFamily: displayFont,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      lineHeight: 1.16,
    },
    h3: {
      fontFamily: displayFont,
      fontWeight: 500,
      lineHeight: 1.22,
    },
    h4: {
      fontFamily: displayFont,
      fontWeight: 600,
      lineHeight: 1.28,
    },
    h5: {
      fontFamily: displayFont,
      fontWeight: 600,
      lineHeight: 1.32,
    },
    h6: {
      fontFamily: bodyFont,
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
    subtitle1: {
      fontFamily: bodyFont,
      fontWeight: 400,
      lineHeight: 1.75,
    },
    body1: {
      fontFamily: bodyFont,
      fontSize: '0.98rem',
      lineHeight: 1.78,
      color: '#4F4238',
    },
    body2: {
      fontFamily: bodyFont,
      fontSize: '0.875rem',
      lineHeight: 1.65,
      color: '#625347',
    },
    overline: {
      fontFamily: bodyFont,
      fontWeight: 600,
      fontSize: '0.72rem',
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: '#4A634E',
    },
    button: {
      fontFamily: bodyFont,
      fontWeight: 500,
      letterSpacing: '0.04em',
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        body: {
          backgroundColor: '#FAF7F2',
          color: '#2F241C',
          overflowX: 'hidden',
        },
        '::selection': {
          backgroundColor: 'rgba(200, 109, 81, 0.22)',
          color: '#231C16',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 26,
          paddingBlock: 11,
          minHeight: 46,
          fontSize: '0.9rem',
          transition: 'all 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        },
        containedPrimary: {
          backgroundColor: '#4A3728',
          color: '#FAF7F2',
          boxShadow: 'none',
          '&:hover': {
            backgroundColor: '#2F2218',
            boxShadow: '0 8px 24px rgba(47, 34, 24, 0.18)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          borderWidth: 1.25,
          '&:hover': {
            borderWidth: 1.25,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: bodyFont,
          fontWeight: 500,
          borderRadius: 999,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        fullWidth: true,
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#FAF7F2',
            borderRadius: 10,
            transition: 'box-shadow 200ms ease, border-color 200ms ease',
            '& fieldset': {
              borderColor: 'rgba(74, 55, 40, 0.18)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(74, 55, 40, 0.42)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#4A3728',
              borderWidth: 1.5,
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#4A3728',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

villaTheme = responsiveFontSizes(villaTheme, {
  breakpoints: ['sm', 'md', 'lg'],
  factor: 2.4,
});

export { villaTheme };
export default villaTheme;
