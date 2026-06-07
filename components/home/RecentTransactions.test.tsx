import { render, screen, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import RecentTransactions from './RecentTransactions';
import { HomeService } from '../../lib/services/HomeService';

describe('RecentTransactions', () => {
  const renderList = () =>
    render(
      <RecentTransactions transactions={HomeService.getRecentTransactions()} />,
    );

  it('renders all transactions most-recent first', () => {
    renderList();
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(5);
    expect(within(items[0]).getByText('María González')).toBeInTheDocument();
    expect(within(items[4]).getByText('Carlos Méndez')).toBeInTheDocument();
  });

  it('shows income with + and expense with - signs', () => {
    renderList();
    expect(screen.getByText('+$250.00')).toBeInTheDocument();
    expect(screen.getByText('-$35.90')).toBeInTheDocument();
  });

  it('shows an inert "ver todo" affordance (not a link)', () => {
    renderList();
    const verTodo = screen.getByText('ver todo →');
    expect(verTodo).toBeInTheDocument();
    expect(verTodo.closest('a')).toBeNull();
  });
});
