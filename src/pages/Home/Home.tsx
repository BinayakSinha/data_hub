import { Box, Typography, CircularProgress } from '@mui/material';
import { useDatasets } from '../../hooks/useDatasets';
import { DashboardMetrics } from '../../components/organisms/DashboardMetrics/DashboardMetrics';

export const Home = () => {
  // Tapping into our new Global Context!
  const { datasets, loading } = useDatasets();

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      {/* Page Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold' }} color="#0f172a" gutterBottom>
          Data Hub Central
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Monitor your active ingestion pipelines and dataset telemetry in real-time.
        </Typography>
      </Box>

      {/* Summary Stats Row */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 2 }}>
        <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #e2e8f0', flex: 1, minWidth: '250px', textAlign: 'center' }}>
          <Typography color="text.secondary" sx={{ fontWeight: 'bold' }}>Total Active Pipelines</Typography>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>{datasets.length}</Typography>
        </Box>
        <Box sx={{ p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #e2e8f0', flex: 1, minWidth: '250px', textAlign: 'center' }}>
          <Typography color="text.secondary" sx={{ fontWeight: 'bold' }}>Total Vectors Processed</Typography>
          <Typography variant="h4" color="secondary" sx={{ fontWeight: 'bold' }}>
            {datasets.reduce((sum, curr) => sum + curr.rows, 0).toLocaleString()}
          </Typography>
        </Box>
      </Box>

      {/* The Visualizations Organism */}
      {datasets.length > 0 ? (
        <DashboardMetrics datasets={datasets} />
      ) : (
        <Typography color="text.secondary" align="center" sx={{ mt: 4 }}>
          No data available to visualize. Go to Datasets to ingest new data.
        </Typography>
      )}
    </Box>
  );
};