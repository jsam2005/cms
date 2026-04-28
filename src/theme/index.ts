import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#195BFF',
      light: '#4A7BFF',
      dark: '#0F3FD9',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1882FF',
      light: '#4A9BFF',
      dark: '#0F5FD9',
      contrastText: '#ffffff',
    },
    error: {
      main: '#FF4657',
      light: '#FF6B7A',
      dark: '#D91F2E',
    },
    warning: {
      main: '#FFA726',
      light: '#FFB74D',
      dark: '#F57C00',
    },
    success: {
      main: '#4CAF50',
      light: '#81C784',
      dark: '#388E3C',
    },
    info: {
      main: '#2196F3',
      light: '#64B5F6',
      dark: '#1976D2',
    },
    background: {
      default: '#F7F8FB',
      paper: '#ffffff',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#666666',
    },
    divider: '#E0E0E0',
  },
  typography: {
    fontFamily: '"Inter", "Arial", sans-serif',
    fontSize: 16,
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 2px 8px rgba(27,43,80,0.08)',
    '0 4px 16px rgba(27,43,80,0.12)',
    '0 8px 24px rgba(27,43,80,0.16)',
    '0 12px 32px rgba(27,43,80,0.20)',
    '0 16px 40px rgba(27,43,80,0.24)',
    '0 20px 48px rgba(27,43,80,0.28)',
    '0 24px 56px rgba(27,43,80,0.32)',
    '0 28px 64px rgba(27,43,80,0.36)',
    '0 32px 72px rgba(27,43,80,0.40)',
    '0 36px 80px rgba(27,43,80,0.44)',
    '0 40px 88px rgba(27,43,80,0.48)',
    '0 44px 96px rgba(27,43,80,0.52)',
    '0 48px 104px rgba(27,43,80,0.56)',
    '0 52px 112px rgba(27,43,80,0.60)',
    '0 56px 120px rgba(27,43,80,0.64)',
    '0 60px 128px rgba(27,43,80,0.68)',
    '0 64px 136px rgba(27,43,80,0.72)',
    '0 68px 144px rgba(27,43,80,0.76)',
    '0 72px 152px rgba(27,43,80,0.80)',
    '0 76px 160px rgba(27,43,80,0.84)',
    '0 80px 168px rgba(27,43,80,0.88)',
    '0 84px 176px rgba(27,43,80,0.92)',
    '0 88px 184px rgba(27,43,80,0.96)',
    '0 92px 192px rgba(27,43,80,1.00)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontWeight: 500,
        },
        contained: {
          boxShadow: '0 2px 8px rgba(27,43,80,0.08)',
          '&:hover': {
            boxShadow: '0 4px 16px rgba(27,43,80,0.12)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(27,43,80,0.08)',
          border: '1px solid #E0E0E0',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 8px rgba(27,43,80,0.08)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: 'none',
          boxShadow: '2px 0 8px rgba(27,43,80,0.08)',
        },
      },
    },
  },
});

export default theme;
