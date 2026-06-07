import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  formatSignedAmount,
  getDisplayName,
  getInitial,
  maskCardNumber,
} from './Format';

describe('formatCurrency', () => {
  it('formats an amount as MXN currency', () => {
    expect(formatCurrency(1922.9)).toBe('$1,922.90');
    expect(formatCurrency(4250)).toBe('$4,250.00');
  });
});

describe('formatSignedAmount', () => {
  it('prefixes + for income and - for expense', () => {
    expect(formatSignedAmount(250, 'Income')).toBe('+$250.00');
    expect(formatSignedAmount(35.9, 'Expense')).toBe('-$35.90');
  });

  it('uses the absolute value regardless of input sign', () => {
    expect(formatSignedAmount(-19.9, 'Expense')).toBe('-$19.90');
  });
});

describe('getDisplayName', () => {
  it('returns FullName when present', () => {
    expect(
      getDisplayName({ Email: 'x@y.com', Password: 'p', FullName: 'Diego Martínez' }),
    ).toBe('Diego Martínez');
  });

  it('derives a name from the email local-part when FullName is absent', () => {
    expect(getDisplayName({ Email: 'diego@kynwallet.mx', Password: 'p' })).toBe(
      'Diego',
    );
    expect(getDisplayName({ Email: 'juan.perez@x.com', Password: 'p' })).toBe(
      'Juan',
    );
  });

  it('returns empty string for null user', () => {
    expect(getDisplayName(null)).toBe('');
  });
});

describe('getInitial', () => {
  it('returns the uppercase first letter', () => {
    expect(getInitial('Diego')).toBe('D');
  });

  it('returns ? for empty name', () => {
    expect(getInitial('')).toBe('?');
  });
});

describe('maskCardNumber', () => {
  it('masks all but the last 4 digits', () => {
    expect(maskCardNumber('5294110011224827')).toBe('5294 •••• •••• 4827');
  });

  it('returns short inputs unchanged', () => {
    expect(maskCardNumber('1234')).toBe('1234');
  });
});
