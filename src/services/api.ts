import axios from 'axios';
import type { Dataset } from '../types/dataset';

const apiClient = axios.create({
  baseURL: 'http://localhost:3000/datasets',
  headers: { 'Content-Type': 'application/json' }
});

export const api = {
  getAll: () => apiClient.get<Dataset[]>('/'),
  getOne: (id: string) => apiClient.get<Dataset>(`/${id}`),
  create: (data: Partial<Dataset>) => apiClient.post<Dataset>('/', data),
  updateFull: (id: string, data: Dataset) => apiClient.put<Dataset>(`/${id}`, data),
  updatePartial: (id: string, data: Partial<Dataset>) => apiClient.patch<Dataset>(`/${id}`, data),
  delete: (id: string) => apiClient.delete(`/${id}`)
};