import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert, CircularProgress, Link as MuiLink, Grid } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import HotelIcon from '@mui/icons-material/Hotel';
import userRepository from '../api/userRepository';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', surname: '', email: '', username: '', password: '', confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState<string | null>(null);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, surname, email, username, password, confirmPassword } = form;
    if (!name || !surname || !email || !username || !password) {
      setError('Пополни ги сите полиња.'); return;
    }
    if (password !== confirmPassword) {
      setError('Лозинките не се совпаѓаат.'); return;
    }
    setLoading(true);
    setError(null);
    try {
      await userRepository.register({ name, surname, email, username, password });
      navigate('/login');
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Грешка при регистрација. Корисничкото ime можеби е зафатено.');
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
        width: '100%', maxWidth: 480,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(201,168,76,0.2)',
        borderRadius: 3, p: 4,
      }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <HotelIcon sx={{ fontSize: 36, color: '#c9a84c', mb: 1 }} />
          <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '1.6rem', fontWeight: 700 }}>
            Регистрирај се
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(245,240,232,0.5)', fontFamily: 'DM Sans', mt: 0.5 }}>
            Создај нов профил за EMT
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField label="Ime" fullWidth value={form.name} onChange={set('name')} {...fieldSx} />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Презиме" fullWidth value={form.surname} onChange={set('surname')} {...fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Е-маил" type="email" fullWidth value={form.email} onChange={set('email')} {...fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Корисничко ime" fullWidth value={form.username} onChange={set('username')} {...fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Лозинка" type="password" fullWidth value={form.password} onChange={set('password')} {...fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Потврди лозинка" type="password" fullWidth value={form.confirmPassword} onChange={set('confirmPassword')} {...fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <Button
                type="submit" fullWidth variant="contained" size="large"
                disabled={loading}
                sx={{ mt: 0.5, background: '#c9a84c', color: '#0f0c08', fontFamily: 'DM Sans', fontWeight: 600,
                      textTransform: 'none', fontSize: '1rem', py: 1.5,
                      '&:hover': { background: '#b8963e' }, '&:disabled': { background: 'rgba(201,168,76,0.4)' } }}
              >
                {loading ? <CircularProgress size={22} sx={{ color: '#0f0c08' }} /> : 'Регистрирај се'}
              </Button>
            </Grid>
          </Grid>
        </Box>

        <Typography variant="body2" sx={{ textAlign: 'center', mt: 3, color: 'rgba(245,240,232,0.5)', fontFamily: 'DM Sans' }}>
          Веќе имаш профил?{' '}
          <MuiLink component={Link} to="/login" sx={{ color: '#c9a84c', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
            Најави се
          </MuiLink>
        </Typography>
      </Box>
    </Box>
  );
};

export default RegisterPage;
