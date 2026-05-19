import React from 'react';
import { Box, Typography, Link as MuiLink } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';

const Footer: React.FC = () => (
  <Box
    component="footer"
    sx={{
      mt: 'auto',
      py: 4,
      px: 3,
      background: 'rgba(15,12,8,0.97)',
      borderTop: '1px solid rgba(201,168,76,0.2)',
      textAlign: 'center',
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, mb: 1 }}>
      <HotelIcon sx={{ color: '#c9a84c', fontSize: 20 }} />
      <Typography
        sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontWeight: 600 }}
      >
        EMT<span style={{ color: '#c9a84c' }}>.</span>
      </Typography>
    </Box>
    <Typography variant="body2" sx={{ color: 'rgba(245,240,232,0.4)', fontFamily: 'DM Sans' }}>
      © {new Date().getFullYear()} EMT Rental Accommodations. ФИНКИ — УКИМ.
    </Typography>
  </Box>
);

export default Footer;
