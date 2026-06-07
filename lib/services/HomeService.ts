import {
  AccountSummary,
  Card,
  MonthlySummaryCategory,
  Transaction,
} from '../types/Home';

export interface IHomeService {
  getAccountSummary(): AccountSummary;
  getRecentTransactions(): Transaction[];
  getCard(): Card;
  getMonthlySummary(): MonthlySummaryCategory[];
}

const accountSummary: AccountSummary = {
  AvailableBalance: 1922.9,
  Currency: 'MXN',
  AccountLabel: 'cuenta principal',
  MonthlyIncome: 4250.0,
  MonthlyExpenses: 1840.5,
  IncomeChangePercent: 12,
  ExpenseChangePercent: 5,
  TransactionsCount: 24,
  Period: 'Este mes',
};

const recentTransactions: Transaction[] = [
  {
    Id: 'tx-001',
    Name: 'María González',
    Category: 'Transferencia',
    DateTimeLabel: 'Hoy 14:23',
    Amount: 250.0,
    Type: 'Income',
    SortOrder: 5,
  },
  {
    Id: 'tx-002',
    Name: 'Netflix',
    Category: 'Suscripción',
    DateTimeLabel: 'Hoy 09:15',
    Amount: 35.9,
    Type: 'Expense',
    SortOrder: 4,
  },
  {
    Id: 'tx-003',
    Name: 'Recarga BBVA',
    Category: 'Depósito',
    DateTimeLabel: 'Ayer 18:42',
    Amount: 500.0,
    Type: 'Income',
    SortOrder: 3,
  },
  {
    Id: 'tx-004',
    Name: 'Spotify',
    Category: 'Suscripción',
    DateTimeLabel: 'Ayer 08:00',
    Amount: 19.9,
    Type: 'Expense',
    SortOrder: 2,
  },
  {
    Id: 'tx-005',
    Name: 'Carlos Méndez',
    Category: 'Transferencia',
    DateTimeLabel: '29 May',
    Amount: 1200.0,
    Type: 'Income',
    SortOrder: 1,
  },
];

const card: Card = {
  Brand: 'Kyn Card',
  MaskedNumber: '5294 •••• •••• 4827',
  Holder: 'STEVEN LUNA',
  ExpiryDate: '12/29',
};

const monthlyCategories: Array<{ CategoryName: string; Amount: number }> = [
  { CategoryName: 'Suscripciones', Amount: 55.8 },
  { CategoryName: 'Transferencias', Amount: 1450.0 },
  { CategoryName: 'Recargas', Amount: 500.0 },
];

/**
 * Fuente de datos del Home. En esta versión devuelve datos mock fijos,
 * deterministas y alineados con el diseño de referencia.
 */
export const HomeService: IHomeService = {
  getAccountSummary(): AccountSummary {
    return { ...accountSummary };
  },

  getRecentTransactions(): Transaction[] {
    return [...recentTransactions].sort((a, b) => b.SortOrder - a.SortOrder);
  },

  getCard(): Card {
    return { ...card };
  },

  getMonthlySummary(): MonthlySummaryCategory[] {
    const maxAmount = Math.max(...monthlyCategories.map((c) => c.Amount));
    return monthlyCategories.map((c) => ({
      CategoryName: c.CategoryName,
      Amount: c.Amount,
      Proportion: maxAmount > 0 ? c.Amount / maxAmount : 0,
    }));
  },
};
