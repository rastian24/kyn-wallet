import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import SummaryCards from './SummaryCards';
import { HomeService } from '../../lib/services/HomeService';

describe('SummaryCards', () => {
  const renderCards = () =>
    render(<SummaryCards summary={HomeService.getAccountSummary()} />);

  it('renders the four summary card titles', () => {
    renderCards();
    expect(screen.getByText('Saldo disponible')).toBeInTheDocument();
    expect(screen.getByText('Ingresos del mes')).toBeInTheDocument();
    expect(screen.getByText('Gastos del mes')).toBeInTheDocument();
    expect(screen.getByText('Movimientos')).toBeInTheDocument();
  });

  it('formats the balance and shows the account label', () => {
    renderCards();
    expect(screen.getByText('$1,922.90')).toBeInTheDocument();
    expect(screen.getByText('MXN — cuenta principal')).toBeInTheDocument();
  });

  it('shows income with + and expenses with - signs', () => {
    renderCards();
    expect(screen.getByText('+$4,250.00')).toBeInTheDocument();
    expect(screen.getByText('-$1,840.50')).toBeInTheDocument();
  });

  it('shows the transactions count and period', () => {
    renderCards();
    expect(screen.getByText('24')).toBeInTheDocument();
    expect(screen.getByText('Este mes')).toBeInTheDocument();
  });
});
