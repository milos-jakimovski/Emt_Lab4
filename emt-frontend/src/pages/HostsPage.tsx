import React, { useState } from 'react';
import {
  Box, Typography, Button, Grid, Card, CardContent, CardActions,
  CircularProgress, Alert, IconButton, Tooltip, Avatar
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PeopleIcon from '@mui/icons-material/People';
import { useHosts } from '../hooks/useHosts';
import { useCountries } from '../hooks/useCountries';
import { useAuth } from '../context/AuthContext';
import HostDialog from '../components/hosts/HostDialog';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import type { Host, HostRequest } from '../types';

const HostsPage: React.FC = () => {
  const { hosts, loading, error, create, update, remove } = useHosts();
  const { countries } = useCountries();
  const { isAdmin } = useAuth();

  const [dialogOpen, setDialogOpen]     = useState(false);
  const [editTarget, setEditTarget]     = useState<Host | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Host | null>(null);
  const [actionError, setActionError]   = useState<string | null>(null);

  const handleSave = async (data: HostRequest) => {
    if (editTarget) await update(editTarget.id, data);
    else            await create(data);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try { await remove(deleteTarget.id); }
    catch (e: any) { setActionError(e?.response?.data?.message ?? 'Не може да се избрише.'); }
    finally { setDeleteTarget(null); }
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <Typography variant="overline" sx={{ color: '#c9a84c', fontFamily: 'DM Sans', letterSpacing: 3 }}>
            Листа
          </Typography>
          <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '2.2rem', fontWeight: 700 }}>
            Домаќини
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
          {hosts.map(host => (
            <Grid item xs={12} sm={6} md={4} key={host.id}>
              <Card sx={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(201,168,76,0.15)',
                borderRadius: 2,
                transition: 'all 0.25s ease',
                '&:hover': { border: '1px solid rgba(201,168,76,0.35)', transform: 'translateY(-2px)' },
              }}>
                <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                  <Avatar sx={{ bgcolor: 'rgba(201,168,76,0.2)', color: '#c9a84c', fontFamily: 'Playfair Display', fontWeight: 700 }}>
                    {host.name[0]}{host.surname[0]}
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '1.05rem', fontWeight: 600 }}>
                      {host.name} {host.surname}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(245,240,232,0.5)', fontFamily: 'DM Sans', mt: 0.5 }}>
                      🌍 {host.countryName}
                    </Typography>
                  </Box>
                </CardContent>
                {isAdmin && (
                  <CardActions sx={{ pt: 0, justifyContent: 'flex-end' }}>
                    <Tooltip title="Уреди">
                      <IconButton size="small" onClick={() => { setEditTarget(host); setDialogOpen(true); }}
                        sx={{ color: 'rgba(245,240,232,0.5)', '&:hover': { color: '#c9a84c' } }}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Избриши">
                      <IconButton size="small" onClick={() => setDeleteTarget(host)}
                        sx={{ color: 'rgba(245,240,232,0.5)', '&:hover': { color: '#f87171' } }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </CardActions>
                )}
              </Card>
            </Grid>
          ))}

          {hosts.length === 0 && (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <PeopleIcon sx={{ fontSize: 60, color: 'rgba(201,168,76,0.3)', mb: 2 }} />
                <Typography sx={{ color: 'rgba(245,240,232,0.4)', fontFamily: 'DM Sans' }}>
                  Нема достапни домаќини.
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      )}

      <HostDialog open={dialogOpen} host={editTarget} countries={countries}
        onSave={handleSave} onClose={() => { setDialogOpen(false); setEditTarget(null); }} />
      <ConfirmDialog open={Boolean(deleteTarget)} title="Избриши домаќин"
        message={`Дали сигурно сакаш да го избришеш "${deleteTarget?.name} ${deleteTarget?.surname}"?`}
        onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} />
    </Box>
  );
};

export default HostsPage;
