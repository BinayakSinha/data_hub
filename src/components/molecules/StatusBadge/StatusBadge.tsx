import { Chip } from '@mui/material';
import type { Dataset } from '../../../types/dataset';

// We reuse the status type we defined earlier!
interface StatusBadgeProps {
  status: Dataset['status'];
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  // Determine color based on status
  const getColor = () => {
    switch (status) {
      case 'Cleaned': return 'success';
      case 'Processing': return 'primary';
      case 'Archived': return 'error';
      case 'Raw': 
      default: return 'default';
    }
  };

  return (
    <Chip 
      label={status.toUpperCase()} 
      color={getColor()} 
      size="small" 
      sx={{ fontWeight: 'bold', letterSpacing: '0.05em' }} 
    />
  );
};