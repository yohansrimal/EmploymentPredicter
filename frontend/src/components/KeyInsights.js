import React from 'react';
import { Paper, Typography, Box, Chip, Stack } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const KeyInsights = ({ shapValues }) => {
  if (!shapValues) return null;

  // Separate positive (Formal) and negative (Informal) contributors
  const positives = shapValues.filter(x => x.impact > 0);
  const negatives = shapValues.filter(x => x.impact < 0);

  return (
    <Paper elevation={0} sx={{ p: 2, backgroundColor: '#fff', border: '1px solid #e0e0e0', borderRadius: 2, height: '100%' }}>
      <Typography variant="h6" gutterBottom sx={{ color: '#333' }}>
        Key Insights
      </Typography>
      
      <Stack spacing={2}>
        {/* Factors helping Formal Status */}
        <Box>
          <Typography variant="subtitle2" color="success.main" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <CheckCircleIcon sx={{ fontSize: 18, mr: 1 }} /> Supporting Factors (Formal)
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {positives.length > 0 ? (
              positives.map((item) => (
                <Chip 
                  key={item.feature} 
                  label={`${item.feature}`} 
                  size="small" 
                  color="success" 
                  variant="outlined" 
                />
              ))
            ) : (
              <Typography variant="caption" color="text.secondary">None identified</Typography>
            )}
          </Box>
        </Box>

        {/* Factors pulling towards Informal */}
        <Box>
          <Typography variant="subtitle2" color="error.main" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <CancelIcon sx={{ fontSize: 18, mr: 1 }} /> Risk Factors (Informal)
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {negatives.length > 0 ? (
              negatives.map((item) => (
                <Chip 
                  key={item.feature} 
                  label={`${item.feature}`} 
                  size="small" 
                  color="error" 
                  variant="outlined" 
                />
              ))
            ) : (
              <Typography variant="caption" color="text.secondary">None identified</Typography>
            )}
          </Box>
        </Box>
      </Stack>
    </Paper>
  );
};

export default KeyInsights;