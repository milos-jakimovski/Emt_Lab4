import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert, CircularProgress, Link as MuiLink } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import HotelIcon from '@mui/icons-material/Hotel';
import { useAuth } from '../context/AuthContext';
import userRepository from '../api/userRepository';

const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate  = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) { setError('Пополни ги сите полиња.'); return; }
    setLoading(true);
    setError(null);
    try {
      const res = await userRepository.login({ username, password });
      await login(res.token);
      navigate('/accommodations');
    } catch {
      setError('Погрешно корисничко ime или лозинка.');
    } finally {
      setLoading(false);
    }
  };

  const fieldSx = {
    InputLabelProps: { sx: { color: 'rgba(245,240,232,0.6)' } },
    inputProps: { sx: { color: '#f5f0e8' } },
    sx: {
      '& .MuiOutlinedInput-root': {
        '& fieldset': { borderColor: 'rgba(201,168,76,0.35)' },
        '&:hover fieldset': { borderColor: 'rgba(201,168,76,0.6)' },
        '&.Mui-focused fieldset': { borderColor: '#c9a84c' },
      }
    }
  };

  return (
    <Box sx={{
      minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      px: 2,
      background: `radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,168,76,0.1) 0%, transparent 70%)`,
    }}>
      <Box sx={{
        width: '100%', maxWidth: 400,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(201,168,76,0.2)',
        borderRadius: 3, p: 4,
      }}>
        {/* Logo */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <HotelIcon sx={{ fontSize: 36, color: '#c9a84c', mb: 1 }} />
          <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '1.6rem', fontWeight: 700 }}>
            Најави се
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(245,240,232,0.5)', fontFamily: 'DM Sans', mt: 0.5 }}>
            Добредојде назад во EMT
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Корисничко ime" fullWidth value={username}
            onChange={e => setUsername(e.target.value)} autoComplete="username"
            {...fieldSx}
          />
          <TextField
            label="Лозинка" type="password" fullWidth value={password}
            onChange={e => setPassword(e.target.value)} autoComplete="current-password"
            {...fieldSx}
          />
          <Button
            type="submit" fullWidth variant="contained" size="large"
            disabled={loading}
            sx={{ mt: 1, background: '#c9a84c', color: '#0f0c08', fontFamily: 'DM Sans', fontWeight: 600,
                  textTransform: 'none', fontSize: '1rem', py: 1.5,
                  '&:hover': { background: '#b8963e' }, '&:disabled': { background: 'rgba(201,168,76,0.4)' } }}
          >
            {loading ? <CircularProgress size={22} sx={{ color: '#0f0c08' }} /> : 'Најави се'}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ textAlign: 'center', mt: 3, color: 'rgba(245,240,232,0.5)', fontFamily: 'DM Sans' }}>
          Немаш профил?{' '}
          <MuiLink component={Link} to="/register" sx={{ color: '#c9a84c', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
            Регистрирај се
          </MuiLink>
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginPage;
