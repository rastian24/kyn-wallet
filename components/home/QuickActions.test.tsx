import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import QuickActions from './QuickActions';

describe('QuickActions', () => {
  it('renders the four quick actions with titles and descriptions', () => {
    render(<QuickActions />);
    expect(screen.getByText('Enviar')).toBeInTheDocument();
    expect(screen.getByText('Transferir dinero')).toBeInTheDocument();
    expect(screen.getByText('Recibir')).toBeInTheDocument();
    expect(screen.getByText('Compartir QR')).toBeInTheDocument();
    expect(screen.getByText('Recargar')).toBeInTheDocument();
    expect(screen.getByText('Añadir saldo')).toBeInTheDocument();
    expect(screen.getByText('Pagar')).toBeInTheDocument();
    expect(screen.getByText('Servicios y más')).toBeInTheDocument();
  });

  it('renders inert actions (no navigation links or buttons)', () => {
    const { container } = render(<QuickActions />);
    expect(container.querySelectorAll('a')).toHaveLength(0);
    expect(container.querySelectorAll('button')).toHaveLength(0);
  });
});
