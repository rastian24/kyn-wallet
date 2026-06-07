export type TransactionType = 'Income' | 'Expense';

export type NavigationKey =
  | 'Inicio'
  | 'Historial'
  | 'Tarjetas'
  | 'Pagos'
  | 'Perfil';

export type KynCardVariant = 'translucent' | 'solid';

export interface AccountSummary {
  AvailableBalance: number;
  Currency: string;
  AccountLabel: string;
  MonthlyIncome: number;
  MonthlyExpenses: number;
  IncomeChangePercent: number;
  ExpenseChangePercent: number;
  TransactionsCount: number;
  Period: string;
}

export interface Transaction {
  Id: string;
  Name: string;
  Category: string;
  DateTimeLabel: string;
  Amount: number;
  Type: TransactionType;
  SortOrder: number;
}

export interface Card {
  Brand: string;
  MaskedNumber: string;
  Holder: string;
  ExpiryDate: string;
}

export interface MonthlySummaryCategory {
  CategoryName: string;
  Amount: number;
  /** Valor 0–1 relativo al mayor importe; alimenta el ancho de la barra. */
  Proportion: number;
}

export interface NavigationItem {
  Key: NavigationKey;
  Label: string;
  Href: string;
  IsActive: boolean;
}
