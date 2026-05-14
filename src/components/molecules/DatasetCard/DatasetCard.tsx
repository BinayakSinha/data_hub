import { Card, CardContent, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import type { Dataset } from '../../../types/dataset';
import { StatusBadge } from '../../molecules/StatusBadge/StatusBadge';

interface DatasetCardProps {
  dataset: Dataset;
}

export const DatasetCard = ({ dataset }: DatasetCardProps) => {
  return (
    <Card variant="outlined" sx={{ borderRadius: 2, transition: 'box-shadow 0.2s', '&:hover': { boxShadow: 3 } }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: '#0f172a' }}>
              {dataset.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ID: {dataset.id} | Rows: {dataset.rows.toLocaleString()}
            </Typography>
          </Box>
          <StatusBadge status={dataset.status} />
        </Box>

        <Button 
          component={Link} 
          to={`/datasets/${dataset.id}`} 
          variant="outlined" 
          color="primary" 
          size="small"
        >
          View Inspector &rarr;
        </Button>
      </CardContent>
    </Card>
  );
};