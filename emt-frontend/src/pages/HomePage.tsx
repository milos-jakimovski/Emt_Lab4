import React from 'react';
import { Box, Typography, Button, Grid, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import HotelIcon from '@mui/icons-material/Hotel';
import PeopleIcon from '@mui/icons-material/People';
import PublicIcon from '@mui/icons-material/Public';
import { useAuth } from '../context/AuthContext';

const features = [
  { icon: <HotelIcon sx={{ fontSize: 40, color: '#c9a84c' }} />, title: 'Сместувања', desc: 'Разгледај ги сите достапни сместувања — апартмани, хотели, куќи и повеќе.', to: '/accommodations' },
  { icon: <PeopleIcon sx={{ fontSize: 40, color: '#c9a84c' }} />, title: 'Домаќини', desc: 'Запознај ги домаќините и дознај од кои земји потекнуваат.', to: '/hosts' },
  { icon: <PublicIcon sx={{ fontSize: 40, color: '#c9a84c' }} />, title: 'Земји', desc: 'Истражи ги земјите и континентите каде се наоѓаат нашите сместувања.', to: '/countries' },
];

const HomePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <Box>
      {/* Hero */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '75vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute', inset: 0,
            background: `
              radial-gradient(ellipse 80% 60% at 50% -10%, rgba(201,168,76,0.15) 0%, transparent 70%),
              radial-gradient(ellipse 40% 40% at 80% 80%, rgba(201,168,76,0.07) 0%, transparent 60%)
            `,
          },
        }}
      >
        <Box
          sx={{
            position: 'relative', zIndex: 1,
            textAlign: 'center', px: 3, maxWidth: 720,
          }}
        >
          <Typography
            variant="overline"
            sx={{
              color: '#c9a84c', fontFamily: 'DM Sans', letterSpacing: 4,
              fontSize: '0.75rem', mb: 2, display: 'block',
            }}
          >
            EMT · ЛАБОРАТОРИСКИ ПРОЕКТ
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              fontSize: { xs: '2.8rem', md: '4.5rem' },
              color: '#f5f0e8',
              lineHeight: 1.1,
              mb: 3,
            }}
          >
            Изнајмување{' '}
            <Box component="span" sx={{ color: '#c9a84c' }}>
              сместувања
            </Box>
          </Typography>
          <Typography
            sx={{
              fontFamily: 'DM Sans', fontWeight: 300,
              fontSize: '1.1rem', color: 'rgba(245,240,232,0.65)',
              mb: 5, lineHeight: 1.7,
            }}
          >
            Платформа за управување со сместувања, домаќини и земји.
            Пребарувај, резервирај и управувај со лесниот интерфејс.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              component={Link} to="/accommodations"
              variant="contained"
              size="large"
              sx={{
                background: '#c9a84c', color: '#0f0c08',
                fontFamily: 'DM Sans', fontWeight: 600,
                px: 4, py: 1.5, textTransform: 'none', fontSize: '1rem',
                '&:hover': { background: '#b8963e' },
              }}
            >
              Разгледај сместувања
            </Button>
            {!user && (
              <Button
                component={Link} to="/register"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'rgba(201,168,76,0.5)', color: '#c9a84c',
                  fontFamily: 'DM Sans', px: 4, py: 1.5,
                  textTransform: 'none', fontSize: '1rem',
                  '&:hover': { borderColor: '#c9a84c', background: 'rgba(201,168,76,0.08)' },
                }}
              >
                Регистрирај се
              </Button>
            )}
          </Box>
        </Box>

        {/* Decorative lines */}
        <Box sx={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)',
        }} />
      </Box>

      {/* Features */}
      <Box sx={{ maxWidth: 1100, mx: 'auto', px: 3, py: 8 }}>
        <Typography
          sx={{
            fontFamily: 'Playfair Display, serif', textAlign: 'center',
            color: '#f5f0e8', fontSize: '2rem', fontWeight: 600, mb: 6,
          }}
        >
          Истражи ги модулите
        </Typography>
        <Grid container spacing={3}>
          {features.map(f => (
            <Grid item xs={12} md={4} key={f.title}>
              <Paper
                component={Link} to={f.to}
                sx={{
                  display: 'block', textDecoration: 'none',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(201,168,76,0.15)',
                  borderRadius: 2, p: 4,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    border: '1px solid rgba(201,168,76,0.45)',
                    background: 'rgba(201,168,76,0.05)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box sx={{ mb: 2 }}>{f.icon}</Box>
                <Typography sx={{
                  fontFamily: 'Playfair Display, serif', color: '#f5f0e8',
                  fontSize: '1.3rem', fontWeight: 600, mb: 1.5,
                }}>
                  {f.title}
                </Typography>
                <Typography sx={{ color: 'rgba(245,240,232,0.55)', fontFamily: 'DM Sans', lineHeight: 1.7 }}>
                  {f.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default HomePage;
