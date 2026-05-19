import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Grid, CircularProgress, Alert
} from '@mui/material';
import type { Country, CountryRequest } from '../../types';

const emptyForm: CountryRequest = { name: '', continent: '' };

interface Props {
  open: boolean;
  country?: Country | null;
  onSave: (data: CountryRequest) => Promise<void>;
  onClose: () => void;
}

const CountryDialog: React.FC<Props> = ({ open, country, onSave, onClose }) => {
  const [form, setForm]     = useState<CountryRequest>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState<string | null>(null);

  useEffect(() => {
    setForm(country ? { name: country.name, continent: country.continent } : emptyForm);
    setError(null);
  }, [country, open]);

  const set = (field: keyof CountryRequest) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.continent.trim()) { setError('Сите полиња се задолжителни.'); return; }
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
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs"
      PaperProps={{ sx: { background: '#1a1610', border: '1px solid rgba(201,168,76,0.3)' } }}>
      <DialogTitle sx={{ fontFamily: 'Playfair Display, serif', color: '#f5f0e8' }}>
        {country ? 'Уреди земја' : 'Додај земја'}
      </DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField label="Ime" fullWidth value={form.name} onChange={set('name')} {...fieldSx} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Континент" fullWidth value={form.continent} onChange={set('continent')} {...fieldSx} />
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

export default CountryDialog;
