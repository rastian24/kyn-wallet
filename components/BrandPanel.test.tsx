import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import BrandPanel from './BrandPanel';

describe('BrandPanel', () => {
  it('still renders the Kyn Card mockup after the KynCard refactor', () => {
    render(<BrandPanel />);
    expect(screen.getByText('KynWallet')).toBeInTheDocument();
    expect(screen.getByText('Kyn Card')).toBeInTheDocument();
    expect(screen.getByText('STEVEN LUNA')).toBeInTheDocument();
    expect(screen.getByText('12/29')).toBeInTheDocument();
  });

  it('renders custom title lines when provided', () => {
    render(<BrandPanel titleLines={['Comienza tu', 'camino financiero.']} />);
    expect(screen.getByText('Comienza tu')).toBeInTheDocument();
    expect(screen.getByText('camino financiero.')).toBeInTheDocument();
  });
});
