/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import type { Dataset } from '../types/dataset';
import { api } from '../services/api';

// 1. Define what our global store looks like
interface DatasetContextType {
  datasets: Dataset[];
  loading: boolean;
  setDatasets: Dispatch<SetStateAction<Dataset[]>>;
}

// 2. Create the actual Context object
export const DatasetContext = createContext<DatasetContextType | undefined>(undefined);

// 3. Create the Provider Component
export const DatasetProvider = ({ children }: { children: ReactNode }) => {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);

  // We move the API fetch logic here! Now it only runs ONCE when the app loads.
  useEffect(() => {
    api.getAll()
      .then(res => {
        setDatasets(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Global fetch error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <DatasetContext.Provider value={{ datasets, loading, setDatasets }}>
      {children}
    </DatasetContext.Provider>
  );
};