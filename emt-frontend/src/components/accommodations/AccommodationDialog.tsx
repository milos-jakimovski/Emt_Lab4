import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Grid, CircularProgress, Alert
} from '@mui/material';
import type { Accommodation, AccommodationRequest, Host } from '../../types';

const CATEGORIES = ['ROOM', 'HOUSE', 'FLAT', 'APARTMENT', 'HOTEL', 'MOTEL'] as const;
const STATES     = ['GOOD', 'BAD'] as const;

const emptyForm: AccommodationRequest = {
  name: '', category: 'APARTMENT', hostId: 0,
  state: 'GOOD', numRooms: 1, booked: false,
};

interface Props {
  open: boolean;
  accommodation?: Accommodation | null;
  hosts: Host[];
  onSave: (data: AccommodationRequest) => Promise<void>;
  onClose: () => void;
}

const AccommodationDialog: React.FC<Props> = ({ open, accommodation, hosts, onSave, onClose }) => {
  const [form, setForm]       = useState<AccommodationRequest>(emptyForm);
  const [saving, setSaving]   = useState(false);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    if (accommodation) {
      setForm({
        name: accommodation.name,
        category: accommodation.category,
        hostId: accommodation.hostId,
        state: accommodation.state,
        numRooms: accommodation.numRooms,
        booked: accommodation.booked,
      });
    } else {
      setForm(emptyForm);
    }
    setError(null);
  }, [accommodation, open]);

  const handleChange = (field: keyof AccommodationRequest) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = field === 'numRooms' ? Number(e.target.value)
                : field === 'hostId'   ? Number(e.target.value)
                : field === 'booked'   ? e.target.value === 'true'
                : e.target.value;
      setForm(prev => ({ ...prev, [field]: val }));
    };

  const handleSubmit = async () => {
    if (!form.name.trim()) { setError('Името е задолжително.'); return; }
    if (!form.hostId)      { setError('Изберете домаќин.');      return; }
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Грешка при зачувување.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open} onClose={onClose} fullWidth maxWidth="sm"
      PaperProps={{ sx: { background: '#1a1610', border: '1px solid rgba(201,168,76,0.3)' } }}
    >
      <DialogTitle sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8', pb: 1 }}>
        {accommodation ? 'Уреди сместување' : 'Додај сместување'}
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              label="Ime" fullWidth value={form.name}
              onChange={handleChange('name')}
              InputLabelProps={{ sx: { color: 'rgba(245,240,232,0.6)' } }}
              inputProps={{ sx: { color: '#f5f0e8' } }}
              sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } } }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Категорија" select fullWidth value={form.category}
              onChange={handleChange('category')}
              InputLabelProps={{ sx: { color: 'rgba(245,240,232,0.6)' } }}
              inputProps={{ sx: { color: '#f5f0e8' } }}
              sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } },
                    '& .MuiSvgIcon-root': { color: '#c9a84c' } }}
            >
              {CATEGORIES.map(c => (
                <MenuItem key={c} value={c} sx={{ background: '#1a1610', color: '#f5f0e8' }}>{c}</MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Состојба" select fullWidth value={form.state}
              onChange={handleChange('state')}
              InputLabelProps={{ sx: { color: 'rgba(245,240,232,0.6)' } }}
              inputProps={{ sx: { color: '#f5f0e8' } }}
              sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } },
                    '& .MuiSvgIcon-root': { color: '#c9a84c' } }}
            >
              {STATES.map(s => (
                <MenuItem key={s} value={s} sx={{ background: '#1a1610', color: '#f5f0e8' }}>{s}</MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Домаќин" select fullWidth value={form.hostId || ''}
              onChange={handleChange('hostId')}
              InputLabelProps={{ sx: { color: 'rgba(245,240,232,0.6)' } }}
              inputProps={{ sx: { color: '#f5f0e8' } }}
              sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } },
                    '& .MuiSvgIcon-root': { color: '#c9a84c' } }}
            >
              {hosts.map(h => (
                <MenuItem key={h.id} value={h.id} sx={{ background: '#1a1610', color: '#f5f0e8' }}>
                  {h.name} {h.surname}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Број на соби" type="number" fullWidth value={form.numRooms}
              onChange={handleChange('numRooms')}
              inputProps={{ min: 1, sx: { color: '#f5f0e8' } }}
              InputLabelProps={{ sx: { color: 'rgba(245,240,232,0.6)' } }}
              sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } } }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Резервирано" select fullWidth value={String(form.booked)}
              onChange={handleChange('booked')}
              InputLabelProps={{ sx: { color: 'rgba(245,240,232,0.6)' } }}
              inputProps={{ sx: { color: '#f5f0e8' } }}
              sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } },
                    '& .MuiSvgIcon-root': { color: '#c9a84c' } }}
            >
              <MenuItem value="false" sx={{ background: '#1a1610', color: '#f5f0e8' }}>Не</MenuItem>
              <MenuItem value="true"  sx={{ background: '#1a1610', color: '#f5f0e8' }}>Да</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(245,240,232,0.6)', fontFamily: 'DM Sans' }}>
          Откажи
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={saving}
          variant="contained"
          sx={{ background: '#c9a84c', color: '#0f0c08', fontFamily: 'DM Sans', fontWeight: 600,
                '&:hover': { background: '#b8963e' }, '&:disabled': { background: 'rgba(201,168,76,0.4)' } }}
        >
          {saving ? <CircularProgress size={20} sx={{ color: '#0f0c08' }} /> : 'Зачувај'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AccommodationDialog;
