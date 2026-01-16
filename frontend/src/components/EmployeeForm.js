import React from 'react';
import { Paper, Typography, TextField, MenuItem, Button } from '@mui/material';
import { SECTORS, GENDER, TRAINING, EDUCATION_LEVELS } from '../utils/constants';

const EmployeeForm = ({ formData, onChange, onSubmit, loading }) => {
  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2, height: '100%', overflowY: 'auto' }}>
      <Typography variant="h6" gutterBottom sx={{ color: 'text.primary', mb: 2 }}>
        Employee Profile
      </Typography>
      
      <TextField
        fullWidth label="Age" name="AGE" type="number"
        value={formData.AGE} onChange={onChange} margin="normal" variant="outlined"
      />

      <TextField
        select fullWidth label="Gender" name="SEX"
        value={formData.SEX} onChange={onChange} margin="normal" variant="outlined"
      >
        {GENDER.map((opt) => <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>)}
      </TextField>

      <TextField
        select fullWidth label="Residential Sector" name="SECTOR"
        value={formData.SECTOR} onChange={onChange} margin="normal" variant="outlined"
      >
        {SECTORS.map((opt) => <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>)}
      </TextField>

      <TextField
        select fullWidth label="Education Level" name="EDU"
        value={formData.EDU} onChange={onChange} margin="normal" variant="outlined"
      >
        {EDUCATION_LEVELS.map((opt) => <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>)}
      </TextField>

      <TextField
        select fullWidth label="Technical Training?" name="Q62"
        value={formData.Q62} onChange={onChange} margin="normal" variant="outlined"
      >
        {TRAINING.map((opt) => <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>)}
      </TextField>

      <Button 
        variant="contained" fullWidth size="large"
        sx={{ mt: 4, py: 1.5, fontWeight: 'bold' }}
        onClick={onSubmit}
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Predict Formality'}
      </Button>
    </Paper>
  );
};

export default EmployeeForm;