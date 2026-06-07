import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import MonthlySummary from './MonthlySummary';
import { HomeService } from '../../lib/services/HomeService';

describe('MonthlySummary', () => {
  const renderSummary = () =>
    render(<MonthlySummary categories={HomeService.getMonthlySummary()} />);

  it('renders the three categories with formatted amounts', () => {
    renderSummary();
    expect(screen.getByText('Suscripciones')).toBeInTheDocument();
    expect(screen.getByText('$55.80')).toBeInTheDocument();
    expect(screen.getByText('Transferencias')).toBeInTheDocument();
    expect(screen.getByText('$1,450.00')).toBeInTheDocument();
    expect(screen.getByText('Recargas')).toBeInTheDocument();
    expect(screen.getByText('$500.00')).toBeInTheDocument();
  });

  it('renders a progress bar per category with proportional width', () => {
    renderSummary();
    const bars = screen.getAllByRole('progressbar');
    expect(bars).toHaveLength(3);
    // La categoría de mayor importe (Transferencias) debe estar al 100%.
    const transferencias = screen.getByRole('progressbar', {
      name: 'Transferencias',
    });
    expect(transferencias).toHaveStyle({ width: '100%' });
  });
});
