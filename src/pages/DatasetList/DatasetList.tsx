import { Typography, CircularProgress, Box, Grid } from '@mui/material';
import { useDatasets } from '../../hooks/useDatasets';
import { DatasetCard } from '../../components/molecules/DatasetCard/DatasetCard';
import { AppButton } from '../../components/molecules/AppButton/AppButton';
import { api } from '../../services/api';

export const DatasetList = () => {
  // 1. Grab our newly exported setDatasets function
  const { datasets, loading, setDatasets } = useDatasets();

  // 2. The POST Logic
  const handleCreateNew = () => {
    // We cast status to 'Raw' to satisfy our strict TypeScript interface
    const newDataset = {
      name: `Pipeline Data ${Math.floor(Math.random() * 9000) + 1000}`,
      status: "Raw" as const, 
      rows: Math.floor(Math.random() * 100000),
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    api.create(newDataset)
      .then(res => {
        // 3. Take the newly created item from the backend (which now has an ID) 
        // and append it to our local state so it appears instantly.
        setDatasets(prev => [...prev, res.data]);
      })
      .catch(err => console.error("Failed to create dataset:", err));
  };

  if (loading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Active Datasets</Typography>
        
        {/* Replace the comment with our AppButton Atom */}
        <AppButton 
          label="+ Ingest New Data" 
          color="secondary" 
          onClick={handleCreateNew} 
        />
      </Box>
      
      <Grid container spacing={3}>
        {datasets.map(dataset => (
          <Grid size={{ xs: 12, md: 6 }} key={dataset.id}>
            <DatasetCard dataset={dataset} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};