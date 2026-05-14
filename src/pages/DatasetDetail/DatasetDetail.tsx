import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Box, Typography, Button, CircularProgress, Divider } from '@mui/material';
import type { Dataset } from '../../types/dataset';
import { api } from '../../services/api';
import { StatusBadge } from '../../components/molecules/StatusBadge/StatusBadge';
import { AppButton } from '../../components/molecules/AppButton/AppButton';
import { PipelineTerminal } from '../../components/organisms/PipelineTerminal/PipelineTerminal';

export const DatasetDetail = () => {
  const { id } = useParams<{ id: string }>(); 
  const navigate = useNavigate();
  
  const [dataset, setDataset] = useState<Dataset | null>(null);
  const [loading, setLoading] = useState(true);

  // GET: Fetch initial data
  useEffect(() => {
    if (id) {
      api.getOne(id)
        .then(res => {
          setDataset(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to fetch dataset:", err);
          setLoading(false);
        });
    }
  }, [id]);

  // PATCH: Archive
  const handleArchive = () => {
    if (!id) return;
    api.updatePartial(id, { status: 'Archived' }).then(res => setDataset(res.data)); 
  };

  // NEW: A generic PATCH function that the Terminal can use
  const handleStatusChange = (newStatus: Dataset['status']) => {
    if (!id) return;
    api.updatePartial(id, { status: newStatus })
      .then(res => setDataset(res.data))
      .catch(err => console.error("Failed to update status:", err));
  };

  // PUT: Full Replace
  const handleReset = () => {
    if (!id) return;
    const resetData: Dataset = {
      id: id,
      name: "RESET - Nullified Dataset",
      status: "Raw",
      rows: 0,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    api.updateFull(id, resetData)
      .then(res => setDataset(res.data));
  };

  // DELETE: Destroy record
  const handleDelete = () => {
    if (!id) return;
    if (window.confirm("CRITICAL: Are you sure you want to permanently delete this dataset?")) {
      api.delete(id).then(() => {
        navigate('/datasets'); // Redirect to list
      });
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
  if (!dataset) return <Typography color="error">Dataset not found.</Typography>;

  return (
    <Box>
      <Button component={Link} to="/datasets" sx={{ mb: 3 }}>&larr; Return to Dashboard</Button>

      <Box sx={{ p: 4, border: '1px solid #e2e8f0', borderRadius: 2, bgcolor: 'white' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>{dataset.name}</Typography>
          <StatusBadge status={dataset.status} />
        </Box>

        <Box sx={{ mb: 4, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Typography color="text.secondary"><strong>System ID:</strong> {dataset.id}</Typography>
          <Typography color="text.secondary"><strong>Total Vectors:</strong> {dataset.rows.toLocaleString()}</Typography>
          <Typography color="text.secondary"><strong>Last Modified:</strong> {dataset.lastUpdated}</Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Action Buttons using our AppButton Atom */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <AppButton label="PATCH (Archive)" color="warning" onClick={handleArchive} />
          <AppButton label="PUT (Reset)" color="primary" onClick={handleReset} />
          <AppButton label="DELETE (Wipe)" color="error" onClick={handleDelete} />
        </Box>
      </Box>

      {/* The Organism */}
      {/* We pass the API logic down into our Organism! */}
      <PipelineTerminal onStatusChange={handleStatusChange} />
    </Box>
  );
};