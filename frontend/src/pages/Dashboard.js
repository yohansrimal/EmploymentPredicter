import React, { useState } from 'react';
import { Container, Grid, Box, Typography, Paper, Alert, Snackbar } from '@mui/material';
import { DEFAULT_FORM_STATE } from '../utils/constants';
import { predictEmploymentFormality } from '../services/api';
import EmployeeForm from '../components/EmployeeForm';
import ResultCard from '../components/ResultCard';
import FeatureChart from '../components/FeatureChart';

const Dashboard = () => {
  const [formData, setFormData] = useState(DEFAULT_FORM_STATE);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await predictEmploymentFormality(formData);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ backgroundColor: '#f4f6f8', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      <Container maxWidth={false} sx={{ py: 3, borderBottom: '1px solid #e0e0e0', backgroundColor: '#fff' }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1a237e' }}>
          Predicting Employment Formality in Sri Lanka
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          AI-driven analysis of workforce formality using CatBoost and SHAP.
        </Typography>
      </Container>


      <Container maxWidth={true} sx={{ py: 3, flexGrow: 1 }}>
        <Grid container spacing={3} sx={{ height: '100%' }}>
          
          <Grid item xs={12} md={3}>
            <EmployeeForm 
              formData={formData} 
              onChange={handleInputChange} 
              onSubmit={handlePredict}
              loading={loading}
            />
          </Grid>


          <Grid item xs={12} md={9} sx={{ display: 'flex', flexDirection: 'column' }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              {!result ? (
                <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: 0.5 }}>
                  <Typography variant="h5">Ready to analyze. Please submit the form.</Typography>
                </Box>
              ) : (
                <>
                  <ResultCard result={result} />
                  <FeatureChart data={result.shap_values} />
                </>
              )}
            </Paper>
          </Grid>

        </Grid>
      </Container>

      <Snackbar open={!!error} autoHideDuration={6000} onClose={() => setError(null)}>
        <Alert severity="error" sx={{ width: '100%' }}>{error}</Alert>
      </Snackbar>
    </Box>
  );
};

export default Dashboard;