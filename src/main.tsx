import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import App from './App';
import { villaTheme } from './theme/villaTheme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={villaTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
);
