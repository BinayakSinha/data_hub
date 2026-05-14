import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { DatasetCard } from './DatasetCard';

const mockDataset = {
  id: 'abc-123',
  name: 'Financial Q1',
  status: 'Cleaned' as const,
  rows: 5000,
  lastUpdated: '2026-05-14'
};

describe('DatasetCard Molecule', () => {
  it('renders dataset name and formats rows correctly', () => {
    render(
      <MemoryRouter>
        <DatasetCard dataset={mockDataset} />
      </MemoryRouter>
    );

    expect(screen.getByText('Financial Q1')).toBeInTheDocument();
    expect(screen.getByText(/ID: abc-123/i)).toBeInTheDocument();
    // 5000 should be formatted to 5,000
    expect(screen.getByText(/5,000/i)).toBeInTheDocument(); 
  });
});