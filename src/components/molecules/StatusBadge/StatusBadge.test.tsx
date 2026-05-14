import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StatusBadge } from './StatusBadge';

describe('StatusBadge Atom', () => {
  it('renders the text in uppercase', () => {
    render(<StatusBadge status="Processing" />);
    // Testing Library acts like a user looking at the screen
    expect(screen.getByText('PROCESSING')).toBeInTheDocument();
  });

  it('renders correctly with Raw status', () => {
    render(<StatusBadge status="Raw" />);
    expect(screen.getByText('RAW')).toBeInTheDocument();
  });
});