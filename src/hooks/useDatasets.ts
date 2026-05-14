import { useContext } from 'react';
import { DatasetContext } from '../context/DatasetContext';

export const useDatasets = () => {
  const context = useContext(DatasetContext);
  
  // A safety check in case we try to use the hook outside the Provider
  if (context === undefined) {
    throw new Error('useDatasets must be used within a DatasetProvider');
  }
  
  return context;
};