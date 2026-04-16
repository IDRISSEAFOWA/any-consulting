import { createTheme } from '@mui/material/styles';

const modernTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: 'rgba(0, 107, 113)',
      light: 'rgba(0, 137, 143)',
      dark: 'rgba(0, 77, 82)',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ffffff',
      light: '#f8f9fa',
      dark: '#e9ecef',
      contrastText: 'rgba(0, 107, 113)',
    },
    error: {
      main: '#ef4444',
    },
    warning: {
      main: '#f97316',
    },
    info: {
      main: '#3b82f6',
    },
    success: {
      main: '#10b981',
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    text: {
      primary: '#1f2937',
      secondary: '#6b7280',
    },
  }
});

export default modernTheme;
