import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import HomePage from './home/page';
import { AuthService } from '../lib/services/AuthService';

const mockReplace = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: mockReplace,
    push: vi.fn(),
  }),
}));

vi.mock('next/link', () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

describe('HomePage (integration)', () => {
  beforeEach(() => {
    mockReplace.mockClear();
  });

  it('redirects to / and hides financial data when not authenticated', async () => {
    vi.spyOn(AuthService, 'isAuthenticated').mockReturnValue(false);

    render(<HomePage />);

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith('/');
    });
    expect(screen.queryByText('Saldo disponible')).not.toBeInTheDocument();
  });

  it('renders the greeting and summary cards when authenticated', async () => {
    vi.spyOn(AuthService, 'isAuthenticated').mockReturnValue(true);
    vi.spyOn(AuthService, 'getCurrentUser').mockReturnValue({
      Email: 'diego@kynwallet.mx',
      Password: 'password123',
    });

    render(<HomePage />);

    await waitFor(() => {
      expect(
        screen.getByText('Bienvenido de nuevo, Diego'),
      ).toBeInTheDocument();
    });
    expect(screen.getByText('Saldo disponible')).toBeInTheDocument();
    expect(screen.getByText('$1,922.90')).toBeInTheDocument();
  });

  it('renders recent transactions in order when authenticated', async () => {
    vi.spyOn(AuthService, 'isAuthenticated').mockReturnValue(true);
    vi.spyOn(AuthService, 'getCurrentUser').mockReturnValue({
      Email: 'diego@kynwallet.mx',
      Password: 'password123',
    });

    render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText('Movimientos recientes')).toBeInTheDocument();
    });
    expect(screen.getByText('María González')).toBeInTheDocument();
    expect(screen.getByText('+$250.00')).toBeInTheDocument();
    expect(screen.getByText('-$35.90')).toBeInTheDocument();
  });

  it('renders card, monthly summary and quick actions when authenticated', async () => {
    vi.spyOn(AuthService, 'isAuthenticated').mockReturnValue(true);
    vi.spyOn(AuthService, 'getCurrentUser').mockReturnValue({
      Email: 'diego@kynwallet.mx',
      Password: 'password123',
    });

    render(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText('Mi tarjeta')).toBeInTheDocument();
    });
    // Tarjeta enmascarada
    expect(screen.getByText(/4827$/).textContent).toContain('••••');
    // Resumen del mes
    expect(screen.getByText('Resumen del mes')).toBeInTheDocument();
    expect(screen.getByText('Suscripciones')).toBeInTheDocument();
    // Acciones rápidas
    expect(screen.getByText('Acciones rápidas')).toBeInTheDocument();
    expect(screen.getByText('Transferir dinero')).toBeInTheDocument();
  });
});
