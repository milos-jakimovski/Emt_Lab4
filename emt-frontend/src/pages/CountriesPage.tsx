import React, { useState } from 'react';
import {
  Box, Typography, Button, Grid, Card, CardContent, CardActions,
  CircularProgress, Alert, IconButton, Tooltip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PublicIcon from '@mui/icons-material/Public';
import { useCountries } from '../hooks/useCountries';
import { useAuth } from '../context/AuthContext';
import CountryDialog from '../components/countries/CountryDialog';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import type { Country, CountryRequest } from '../types';

const continentColors: Record<string, string> = {
  Europe: '#6366f1', Asia: '#f59e0b', Africa: '#10b981',
  'North America': '#3b82f6', 'South America': '#ec4899',
  Oceania: '#14b8a6', Antarctica: '#94a3b8',
};

const CountriesPage: React.FC = () => {
  const { countries, loading, error, create, update, remove } = useCountries();
  const { isAdmin } = useAuth();

  const [dialogOpen, setDialogOpen]     = useState(false);
  const [editTarget, setEditTarget]     = useState<Country | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Country | null>(null);
  const [actionError, setActionError]   = useState<string | null>(null);

  const handleSave = async (data: CountryRequest) => {
    if (editTarget) await update(editTarget.id, data);
    else            await create(data);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try { await remove(deleteTarget.id); }
    catch (e: any) { setActionError(e?.response?.data?.message ?? 'Не може да се избрише.'); }
    finally { setDeleteTarget(null); }
  };

  const getColor = (continent: string) =>
    continentColors[continent] ?? '#c9a84c';

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <Typography variant="overline" sx={{ color: '#c9a84c', fontFamily: 'DM Sans', letterSpacing: 3 }}>
            Листа
          </Typography>
          <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '2.2rem', fontWeight: 700 }}>
            Земји
          </Typography>
        </Box>
        {isAdmin && (
          <Button startIcon={<AddIcon />} variant="contained"
            onClick={() => { setEditTarget(null); setDialogOpen(true); }}
            sx={{ background: '#c9a84c', color: '#0f0c08', fontFamily: 'DM Sans', fontWeight: 600,
                  textTransform: 'none', '&:hover': { background: '#b8963e' } }}>
            Додај
          </Button>
        )}
      </Box>

      {actionError && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setActionError(null)}>{actionError}</Alert>}
      {loading && <Box display="flex" justifyContent="center" py={8}><CircularProgress sx={{ color: '#c9a84c' }} /></Box>}
      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <Grid container spacing={2.5}>
          {countries.map(country => {
            const color = getColor(country.continent);
            return (
              <Grid item xs={12} sm={6} md={3} key={country.id}>
                <Card sx={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(201,168,76,0.15)',
                  borderRadius: 2,
                  transition: 'all 0.25s ease',
                  '&:hover': { border: `1px solid ${color}55`, transform: 'translateY(-2px)' },
                }}>
                  <CardContent>
                    <Box sx={{
                      width: 40, height: 4, borderRadius: 2,
                      background: color, mb: 2, opacity: 0.8,
                    }} />
                    <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '1.1rem', fontWeight: 600, mb: 0.5 }}>
                      {country.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: `${color}cc`, fontFamily: 'DM Sans', fontSize: '0.8rem' }}>
                      {country.continent}
                    </Typography>
                  </CardContent>
                  {isAdmin && (
                    <CardActions sx={{ pt: 0, justifyContent: 'flex-end' }}>
                      <Tooltip title="Уреди">
                        <IconButton size="small" onClick={() => { setEditTarget(country); setDialogOpen(true); }}
                          sx={{ color: 'rgba(245,240,232,0.5)', '&:hover': { color: '#c9a84c' } }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Избриши">
                        <IconButton size="small" onClick={() => setDeleteTarget(country)}
                          sx={{ color: 'rgba(245,240,232,0.5)', '&:hover': { color: '#f87171' } }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </CardActions>
                  )}
                </Card>
              </Grid>
            );
          })}

          {countries.length === 0 && (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <PublicIcon sx={{ fontSize: 60, color: 'rgba(201,168,76,0.3)', mb: 2 }} />
                <Typography sx={{ color: 'rgba(245,240,232,0.4)', fontFamily: 'DM Sans' }}>
                  Нема достапни земји.
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      )}

      <CountryDialog open={dialogOpen} country={editTarget}
        onSave={handleSave} onClose={() => { setDialogOpen(false); setEditTarget(null); }} />
      <ConfirmDialog open={Boolean(deleteTarget)} title="Избриши земја"
        message={`Дали сигурно сакаш да ја избришеш "${deleteTarget?.name}"?`}
        onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </Box>
  );
};

export default CountriesPage;
