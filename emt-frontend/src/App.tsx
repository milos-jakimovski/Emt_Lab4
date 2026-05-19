import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/shared/ProtectedRoute';
import HomePage from './pages/HomePage';
import AccommodationsPage from './pages/AccommodationsPage';
import HostsPage from './pages/HostsPage';
import CountriesPage from './pages/CountriesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary:    { main: '#c9a84c' },
    background: { default: '#0f0c08', paper: '#1a1610' },
    text:       { primary: '#f5f0e8', secondary: 'rgba(245,240,232,0.6)' },
  },
  typography: {
    fontFamily: 'DM Sans, sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: { root: { borderRadius: 8 } },
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: 12 } },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
        }
      }
    },
    MuiMenu: {
      styleOverrides: {
        paper: { backgroundImage: 'none' }
      }
    },
  },
});

const App: React.FC = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes inside Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected: requires authentication */}
            <Route path="/accommodations" element={
              <ProtectedRoute><AccommodationsPage /></ProtectedRoute>
            } />
            <Route path="/hosts" element={
              <ProtectedRoute><HostsPage /></ProtectedRoute>
            } />
            <Route path="/countries" element={
              <ProtectedRoute><CountriesPage /></ProtectedRoute>
            } />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
);

export default App;
