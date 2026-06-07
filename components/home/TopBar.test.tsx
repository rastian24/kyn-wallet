import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import TopBar from './TopBar';

describe('TopBar', () => {
  it('renders the "Inicio" title and a personalized greeting', () => {
    render(<TopBar userName="Diego" />);
    expect(screen.getByRole('heading', { name: 'Inicio' })).toBeInTheDocument();
    expect(
      screen.getByText('Bienvenido de nuevo, Diego'),
    ).toBeInTheDocument();
  });

  it('shows a notifications affordance that is not a navigation link', () => {
    render(<TopBar userName="Diego" />);
    const bell = screen.getByLabelText('Notificaciones');
    expect(bell).toBeInTheDocument();
    expect(bell.closest('a')).toBeNull();
  });
});
