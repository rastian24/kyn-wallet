import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import Sidebar from './Sidebar';
import { HomeNavigation } from '../../lib/constants/HomeNavigation';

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

describe('Sidebar', () => {
  const renderSidebar = () =>
    render(
      <Sidebar
        items={HomeNavigation}
        userName="Diego"
        userEmail="diego@kynwallet.mx"
      />,
    );

  it('renders the five navigation items', () => {
    renderSidebar();
    ['Inicio', 'Historial', 'Tarjetas', 'Pagos', 'Perfil'].forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it('marks Inicio as the active item', () => {
    renderSidebar();
    expect(screen.getByText('Inicio').closest('a')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('links the not-yet-built sections to /construction', () => {
    renderSidebar();
    ['Historial', 'Tarjetas', 'Pagos', 'Perfil'].forEach((label) => {
      expect(screen.getByText(label).closest('a')).toHaveAttribute(
        'href',
        '/construction',
      );
    });
  });

  it('shows the session user name and email', () => {
    renderSidebar();
    expect(screen.getByText('Diego')).toBeInTheDocument();
    expect(screen.getByText('diego@kynwallet.mx')).toBeInTheDocument();
  });
});
