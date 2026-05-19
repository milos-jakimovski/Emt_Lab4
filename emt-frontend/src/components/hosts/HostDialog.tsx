import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, MenuItem, Grid, CircularProgress, Alert
} from '@mui/material';
import type { Host, HostRequest, Country } from '../../types';

const emptyForm: HostRequest = { name: '', surname: '', countryId: 0 };

interface Props {
  open: boolean;
  host?: Host | null;
  countries: Country[];
  onSave: (data: HostRequest) => Promise<void>;
  onClose: () => void;
}

const HostDialog: React.FC<Props> = ({ open, host, countries, onSave, onClose }) => {
  const [form, setForm]     = useState<HostRequest>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState<string | null>(null);

  useEffect(() => {
    if (host) {
      const country = countries.find(c => c.name === host.countryName);
      setForm({ name: host.name, surname: host.surname, countryId: country?.id ?? 0 });
    } else {
      setForm(emptyForm);
    }
    setError(null);
  }, [host, open, countries]);

  const set = (field: keyof HostRequest) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [field]: field === 'countryId' ? Number(e.target.value) : e.target.value }));

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.surname.trim()) { setError('Ime и презиме се задолжителни.'); return; }
    if (!form.countryId) { setError('Изберете земја.'); return; }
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

  const fieldSx = {
    InputLabelProps: { sx: { color: 'rgba(245,240,232,0.6)' } },
    inputProps: { sx: { color: '#f5f0e8' } },
    sx: { '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } } }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm"
      PaperProps={{ sx: { background: '#1a1610', border: '1px solid rgba(201,168,76,0.3)' } }}>
      <DialogTitle sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
        {host ? 'Уреди домаќин' : 'Додај домаќин'}
      </DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField label="Ime" fullWidth value={form.name} onChange={set('name')} {...fieldSx} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Презиме" fullWidth value={form.surname} onChange={set('surname')} {...fieldSx} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Земја" select fullWidth value={form.countryId || ''}
              onChange={set('countryId')}
              InputLabelProps={{ sx: { color: 'rgba(245,240,232,0.6)' } }}
              inputProps={{ sx: { color: '#f5f0e8' } }}
              sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: 'rgba(201,168,76,0.4)' } },
                    '& .MuiSvgIcon-root': { color: '#c9a84c' } }}>
              {countries.map(c => (
                <MenuItem key={c.id} value={c.id} sx={{ background: '#1a1610', color: '#f5f0e8' }}>
                  {c.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} sx={{ color: 'rgba(245,240,232,0.6)', fontFamily: 'DM Sans' }}>Откажи</Button>
        <Button onClick={handleSubmit} disabled={saving} variant="contained"
          sx={{ background: '#c9a84c', color: '#0f0c08', fontFamily: 'DM Sans', fontWeight: 600,
                '&:hover': { background: '#b8963e' } }}>
          {saving ? <CircularProgress size={20} sx={{ color: '#0f0c08' }} /> : 'Зачувај'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default HostDialog;
