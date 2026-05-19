import React, { useState } from 'react';
import {
  Box, Typography, Button, Grid, Card, CardContent, CardActions,
  Chip, CircularProgress, Alert, IconButton, Tooltip
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd';
import HotelIcon from '@mui/icons-material/Hotel';
import { useAccommodations } from '../hooks/useAccommodations';
import { useHosts } from '../hooks/useHosts';
import { useAuth } from '../context/AuthContext';
import AccommodationDialog from '../components/accommodations/AccommodationDialog';
import ConfirmDialog from '../components/shared/ConfirmDialog';
import type { Accommodation, AccommodationRequest } from '../types';

const categoryColor: Record<string, string> = {
  ROOM: '#6366f1', HOUSE: '#059669', FLAT: '#0891b2',
  APARTMENT: '#c9a84c', HOTEL: '#dc2626', MOTEL: '#9333ea',
};

const AccommodationsPage: React.FC = () => {
  const { accommodations, loading, error, create, update, remove, book } = useAccommodations();
  const { hosts } = useHosts();
  const { isAdmin } = useAuth();

  const [dialogOpen, setDialogOpen]       = useState(false);
  const [editTarget, setEditTarget]       = useState<Accommodation | null>(null);
  const [deleteTarget, setDeleteTarget]   = useState<Accommodation | null>(null);
  const [actionError, setActionError]     = useState<string | null>(null);

  const handleSave = async (data: AccommodationRequest) => {
    if (editTarget) await update(editTarget.id, data);
    else            await create(data);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await remove(deleteTarget.id);
    } catch (e: any) {
      setActionError(e?.response?.data?.message ?? 'Не може да се избрише.');
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleBook = async (id: number) => {
    try { await book(id); }
    catch (e: any) { setActionError(e?.response?.data?.message ?? 'Не може да се резервира.'); }
  };

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 5 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
        <Box>
          <Typography variant="overline" sx={{ color: '#c9a84c', fontFamily: 'DM Sans', letterSpacing: 3 }}>
            Каталог
          </Typography>
          <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '2.2rem', fontWeight: 700 }}>
            Сместувања
          </Typography>
        </Box>
        {isAdmin && (
          <Button
            startIcon={<AddIcon />}
            variant="contained"
            onClick={() => { setEditTarget(null); setDialogOpen(true); }}
            sx={{ background: '#c9a84c', color: '#0f0c08', fontFamily: 'DM Sans', fontWeight: 600,
                  textTransform: 'none', '&:hover': { background: '#b8963e' } }}
          >
            Додај
          </Button>
        )}
      </Box>

      {actionError && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setActionError(null)}>{actionError}</Alert>
      )}

      {loading && (
        <Box display="flex" justifyContent="center" py={8}>
          <CircularProgress sx={{ color: '#c9a84c' }} />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && (
        <Grid container spacing={2.5}>
          {accommodations.map(acc => (
            <Grid item xs={12} sm={6} md={4} key={acc.id}>
              <Card sx={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(201,168,76,0.15)',
                borderRadius: 2,
                transition: 'all 0.25s ease',
                '&:hover': { border: '1px solid rgba(201,168,76,0.35)', transform: 'translateY(-2px)' },
              }}>
                <CardContent sx={{ pb: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Chip
                      label={acc.category}
                      size="small"
                      sx={{
                        background: `${categoryColor[acc.category] ?? '#c9a84c'}22`,
                        color: categoryColor[acc.category] ?? '#c9a84c',
                        border: `1px solid ${categoryColor[acc.category] ?? '#c9a84c'}55`,
                        fontFamily: 'DM Sans', fontSize: '0.7rem',
                      }}
                    />
                    <Chip
                      label={acc.booked ? 'Резервирано' : 'Слободно'}
                      size="small"
                      sx={{
                        background: acc.booked ? 'rgba(220,38,38,0.15)' : 'rgba(5,150,105,0.15)',
                        color: acc.booked ? '#f87171' : '#34d399',
                        fontFamily: 'DM Sans', fontSize: '0.7rem',
                      }}
                    />
                  </Box>
                  <Typography sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', fontSize: '1.1rem', fontWeight: 600, mb: 1 }}>
                    {acc.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(245,240,232,0.5)', fontFamily: 'DM Sans' }}>
                    🛏 {acc.numRooms} соби &nbsp;·&nbsp; {acc.state === 'GOOD' ? '✅ Добра состојба' : '⚠️ Лоша состојба'}
                  </Typography>
                </CardContent>
                <CardActions sx={{ pt: 0, justifyContent: 'flex-end', gap: 0.5 }}>
                  {!acc.booked && (
                    <Tooltip title="Резервирај">
                      <IconButton size="small" onClick={() => handleBook(acc.id)}
                        sx={{ color: '#c9a84c', '&:hover': { background: 'rgba(201,168,76,0.1)' } }}>
                        <BookmarkAddIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                  {isAdmin && (
                    <>
                      <Tooltip title="Уреди">
                        <IconButton size="small"
                          onClick={() => { setEditTarget(acc); setDialogOpen(true); }}
                          sx={{ color: 'rgba(245,240,232,0.5)', '&:hover': { color: '#c9a84c' } }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Избриши">
                        <IconButton size="small"
                          onClick={() => setDeleteTarget(acc)}
                          sx={{ color: 'rgba(245,240,232,0.5)', '&:hover': { color: '#f87171' } }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}

          {accommodations.length === 0 && (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <HotelIcon sx={{ fontSize: 60, color: 'rgba(201,168,76,0.3)', mb: 2 }} />
                <Typography sx={{ color: 'rgba(245,240,232,0.4)', fontFamily: 'DM Sans' }}>
                  Нема достапни сместувања.
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      )}

      <AccommodationDialog
        open={dialogOpen}
        accommodation={editTarget}
        hosts={hosts}
        onSave={handleSave}
        onClose={() => { setDialogOpen(false); setEditTarget(null); }}
      />
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Избриши сместување"
        message={`Дали сигурно сакаш да го избришеш "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Box>
  );
};

export default AccommodationsPage;
