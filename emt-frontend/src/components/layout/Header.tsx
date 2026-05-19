import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Button, Box,
  IconButton, Menu, MenuItem, Avatar, Chip
} from '@mui/material';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import HotelIcon from '@mui/icons-material/Hotel';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../../context/AuthContext';

const navLinks = [
  { label: 'Почетна',      to: '/' },
  { label: 'Сместувања',   to: '/accommodations' },
  { label: 'Домаќини',     to: '/hosts' },
  { label: 'Земји',        to: '/countries' },
];

const Header: React.FC = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'rgba(15, 12, 8, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(201,168,76,0.25)',
      }}
    >
      <Toolbar sx={{ maxWidth: 1200, mx: 'auto', width: '100%', px: { xs: 2, md: 4 } }}>
        {/* Logo */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: 'flex', alignItems: 'center', gap: 1,
            textDecoration: 'none', mr: 4,
          }}
        >
          <HotelIcon sx={{ color: '#c9a84c', fontSize: 28 }} />
          <Typography
            variant="h6"
            sx={{
              fontFamily: 'Playfair Display, serif',
              fontWeight: 700,
              color: '#f5f0e8',
              letterSpacing: 1,
            }}
          >
            EMT<span style={{ color: '#c9a84c' }}>.</span>
          </Typography>
        </Box>

        {/* Desktop nav */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, flexGrow: 1 }}>
          {navLinks.map(link => (
            <Button
              key={link.to}
              component={Link}
              to={link.to}
              sx={{
                color: location.pathname === link.to ? '#c9a84c' : 'rgba(245,240,232,0.7)',
                fontFamily: 'DM Sans, sans-serif',
                fontWeight: location.pathname === link.to ? 600 : 400,
                textTransform: 'none',
                fontSize: '0.9rem',
                borderBottom: location.pathname === link.to
                  ? '2px solid #c9a84c' : '2px solid transparent',
                borderRadius: 0,
                pb: 0.5,
                '&:hover': { color: '#c9a84c', background: 'transparent' },
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>

        {/* Auth area */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, ml: 'auto' }}>
          {user ? (
            <>
              {isAdmin && (
                <Chip
                  label="Admin"
                  size="small"
                  sx={{
                    background: 'rgba(201,168,76,0.15)',
                    color: '#c9a84c',
                    border: '1px solid rgba(201,168,76,0.4)',
                    fontFamily: 'DM Sans',
                    fontSize: '0.7rem',
                  }}
                />
              )}
              <Avatar
                onClick={e => setAnchorEl(e.currentTarget)}
                sx={{
                  width: 34, height: 34, cursor: 'pointer',
                  bgcolor: '#c9a84c', color: '#0f0c08',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 700, fontSize: '0.85rem',
                }}
              >
                {user.name[0]}{user.surname[0]}
              </Avatar>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                PaperProps={{
                  sx: { background: '#1a1610', border: '1px solid rgba(201,168,76,0.3)' }
                }}
              >
                <MenuItem disabled sx={{ color: 'rgba(245,240,232,0.5)', fontSize: '0.8rem' }}>
                  {user.name} {user.surname}
                </MenuItem>
                <MenuItem
                  onClick={handleLogout}
                  sx={{ color: '#f5f0e8', fontFamily: 'DM Sans', '&:hover': { color: '#c9a84c' } }}
                >
                  Одјави се
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button
                component={Link} to="/login"
                variant="outlined"
                size="small"
                sx={{
                  borderColor: 'rgba(201,168,76,0.5)', color: '#c9a84c',
                  fontFamily: 'DM Sans', textTransform: 'none',
                  '&:hover': { borderColor: '#c9a84c', background: 'rgba(201,168,76,0.08)' }
                }}
              >
                Најави се
              </Button>
              <Button
                component={Link} to="/register"
                variant="contained"
                size="small"
                sx={{
                  background: '#c9a84c', color: '#0f0c08',
                  fontFamily: 'DM Sans', fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': { background: '#b8963e' }
                }}
              >
                Регистрирај се
              </Button>
            </>
          )}

          {/* Mobile menu */}
          <IconButton
            sx={{ display: { xs: 'flex', md: 'none' }, color: '#f5f0e8' }}
            onClick={e => setAnchorEl(e.currentTarget)}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
