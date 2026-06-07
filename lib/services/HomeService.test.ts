import { describe, it, expect } from 'vitest';
import { HomeService } from './HomeService';

describe('HomeService', () => {
  it('returns the expected account summary values', () => {
    const summary = HomeService.getAccountSummary();
    expect(summary.AvailableBalance).toBe(1922.9);
    expect(summary.Currency).toBe('MXN');
    expect(summary.MonthlyIncome).toBe(4250.0);
    expect(summary.MonthlyExpenses).toBe(1840.5);
    expect(summary.TransactionsCount).toBe(24);
    expect(summary.Period).toBe('Este mes');
  });

  it('returns 5 recent transactions with unique ids', () => {
    const txs = HomeService.getRecentTransactions();
    expect(txs).toHaveLength(5);
    const ids = new Set(txs.map((t) => t.Id));
    expect(ids.size).toBe(5);
  });

  it('orders transactions from most recent to oldest', () => {
    const txs = HomeService.getRecentTransactions();
    const orders = txs.map((t) => t.SortOrder);
    const sorted = [...orders].sort((a, b) => b - a);
    expect(orders).toEqual(sorted);
    expect(txs[0].Name).toBe('María González');
    expect(txs[txs.length - 1].Name).toBe('Carlos Méndez');
  });

  it('exposes only valid transaction types and non-negative amounts', () => {
    const txs = HomeService.getRecentTransactions();
    for (const t of txs) {
      expect(['Income', 'Expense']).toContain(t.Type);
      expect(t.Amount).toBeGreaterThanOrEqual(0);
    }
  });

  it('returns a masked card number ending in 4827', () => {
    const card = HomeService.getCard();
    expect(card.MaskedNumber).toContain('••••');
    expect(card.MaskedNumber.trim().endsWith('4827')).toBe(true);
    expect(card.Holder).toBe('STEVEN LUNA');
    expect(card.ExpiryDate).toBe('12/29');
  });

  it('returns monthly categories with proportions in [0,1]', () => {
    const categories = HomeService.getMonthlySummary();
    expect(categories).toHaveLength(3);
    for (const c of categories) {
      expect(c.Proportion).toBeGreaterThanOrEqual(0);
      expect(c.Proportion).toBeLessThanOrEqual(1);
    }
    const max = categories.reduce((a, b) => (b.Amount > a.Amount ? b : a));
    expect(max.Proportion).toBe(1);
  });
});
