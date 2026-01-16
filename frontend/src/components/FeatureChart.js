import React from 'react';
import { Box, Typography } from '@mui/material';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell 
} from 'recharts';

const FeatureChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <Box sx={{ flexGrow: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <Typography variant="h6" gutterBottom sx={{ borderBottom: '2px solid #eee', pb: 1 }}>
        Factor Analysis
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
        Positive values indicate contribution towards Formal employment.
      </Typography>
      
      <Box sx={{ flexGrow: 1, width: '100%', minHeight: '300px' }}>
        <ResponsiveContainer>
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" />
            <YAxis dataKey="feature" type="category" width={100} tick={{fontSize: 12, fontWeight: '600'}} />
            <Tooltip 
              cursor={{fill: 'transparent'}}
              contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <ReferenceLine x={0} stroke="#666" />
            <Bar dataKey="impact" name="Impact Value" barSize={20}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.impact > 0 ? '#2e7d32' : '#c62828'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default FeatureChart;