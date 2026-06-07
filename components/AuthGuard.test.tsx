import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import React from 'react';
import AuthGuard from './AuthGuard';
import { AuthService } from '../lib/services/AuthService';

const mockReplace = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: mockReplace,
    push: vi.fn(),
  }),
}));

describe('AuthGuard', () => {
  beforeEach(() => {
    mockReplace.mockClear();
  });

  it('renders children when authenticated', async () => {
    vi.spyOn(AuthService, 'isAuthenticated').mockReturnValue(true);

    render(
      <AuthGuard>
        <div>Contenido protegido</div>
      </AuthGuard>,
    );

    await waitFor(() => {
      expect(screen.getByText('Contenido protegido')).toBeInTheDocument();
    });
    expect(mockReplace).not.toHaveBeenCalled();
  });

  it('redirects to / and hides children when not authenticated', async () => {
    vi.spyOn(AuthService, 'isAuthenticated').mockReturnValue(false);

    render(
      <AuthGuard>
        <div>Contenido protegido</div>
      </AuthGuard>,
    );

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith('/');
    });
    expect(screen.queryByText('Contenido protegido')).not.toBeInTheDocument();
  });

  it('respects a custom redirectTo', async () => {
    vi.spyOn(AuthService, 'isAuthenticated').mockReturnValue(false);

    render(
      <AuthGuard redirectTo="/login">
        <div>Secret</div>
      </AuthGuard>,
    );

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith('/login');
    });
  });
});
