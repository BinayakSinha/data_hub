export interface Dataset {
  id: string;
  name: string;
  status: 'Raw' | 'Processing' | 'Cleaned' | 'Archived';
  rows: number;
  lastUpdated: string;
}