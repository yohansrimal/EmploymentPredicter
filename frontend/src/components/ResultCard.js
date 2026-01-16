import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const isFormal = result.prediction === 'Formal';
  const color = isFormal ? 'success' : 'error';
  const bgColor = isFormal ? '#e8f5e9' : '#ffebee';
  const borderColor = isFormal ? '#4caf50' : '#ef5350';

  return (
    <Box sx={{ 
      mb: 3, p: 3, borderRadius: 2, textAlign: 'center',
      backgroundColor: bgColor, 
      border: `1px solid ${borderColor}`
    }}>
      <Typography variant="overline" display="block" sx={{ letterSpacing: 2, color: 'text.secondary' }}>
        AI Model Prediction
      </Typography>
      <Typography variant="h2" sx={{ fontWeight: 'bold', color: isFormal ? '#2e7d32' : '#c62828' }}>
        {result.prediction.toUpperCase()} EMPLOYMENT
      </Typography>
      
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2, gap: 2 }}>
        <Typography variant="h6">Confidence:</Typography>
        <Box sx={{ width: '300px' }}>
          <LinearProgress 
            variant="determinate" 
            value={result.probability} 
            sx={{ height: 10, borderRadius: 5 }}
            color={color} 
          />
        </Box>
        <Typography variant="h6"><b>{result.probability}%</b></Typography>
      </Box>
    </Box>
  );
};

export default ResultCard;