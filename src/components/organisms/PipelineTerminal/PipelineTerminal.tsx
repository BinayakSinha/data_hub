import { useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { AppButton } from '../../molecules/AppButton/AppButton';
import type { Dataset } from '../../../types/dataset';

// NEW: We define a prop so the parent page can pass down an API function
interface PipelineTerminalProps {
  onStatusChange: (newStatus: Dataset['status']) => void;
}

export const PipelineTerminal = ({ onStatusChange }: PipelineTerminalProps) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const runPipeline = () => {
    setIsRunning(true);
    setLogs(["[SYSTEM] Initializing Pipeline Protocol..."]);
    
    // NEW: Instantly update the backend database to "Processing"
    onStatusChange('Processing');

    new Promise<string>(resolve => setTimeout(() => resolve("[OK] Phase 1: Schema Validated"), 1000))
      .then(res1 => {
        setLogs(prev => [...prev, res1]);
        return new Promise<string>(resolve => setTimeout(() => resolve("[OK] Phase 2: Anomalies Removed"), 1000));
      })
      .then(res2 => {
        setLogs(prev => [...prev, res2]);
        return new Promise<string>(resolve => setTimeout(() => resolve("[OK] Phase 3: Tensor Matrix Generated"), 1000));
      })
      .then(res3 => {
        setLogs(prev => [...prev, res3, "[SUCCESS] Pipeline execution complete."]);
        setIsRunning(false);
        
        // NEW: The pipeline finished successfully! Update backend to "Cleaned"
        onStatusChange('Cleaned');
      });
  };

  return (
    <Box sx={{ mt: 4, p: 3, bgcolor: '#f8fafc', borderRadius: 2, border: '1px solid #e2e8f0' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Async Processing Pipeline</Typography>
        <AppButton 
          label={isRunning ? 'Processing...' : 'Run Routine'}
          color="secondary" 
          onClick={runPipeline} 
          disabled={isRunning}
        />
      </Box>

      <Paper elevation={0} sx={{ bgcolor: '#0f172a', color: '#10b981', p: 2, minHeight: '150px', fontFamily: 'monospace' }}>
        {logs.length === 0 ? (
          <span style={{ opacity: 0.5 }}>System idle. Awaiting command...</span>
        ) : (
          logs.map((log, i) => <Box key={i} sx={{ mb: 1 }}>{`> ${log}`}</Box>)
        )}
      </Paper>
    </Box>
  );
};