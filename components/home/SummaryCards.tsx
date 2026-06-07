import React from 'react';
import { AccountSummary } from '../../lib/types/Home';
import { formatCurrency, formatSignedAmount } from '../../lib/utils/Format';

interface SummaryCardsProps {
  summary: AccountSummary;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ summary }) => {
  return (
    <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {/* Saldo disponible (destacado) */}
      <div className="bg-white rounded-lg border-2 border-brand-primary p-5">
        <p className="text-xs text-neutral-500 mb-2">Saldo disponible</p>
        <p className="text-2xl font-bold text-brand-primary">
          {formatCurrency(summary.AvailableBalance)}
        </p>
        <p className="text-xs text-neutral-500 mt-2">
          {summary.Currency} — {summary.AccountLabel}
        </p>
      </div>

      {/* Ingresos del mes */}
      <div className="bg-white rounded-lg border border-neutral-300 p-5">
        <p className="text-xs text-neutral-500 mb-2">Ingresos del mes</p>
        <p className="text-2xl font-bold text-neutral-900">
          {formatSignedAmount(summary.MonthlyIncome, 'Income')}
        </p>
        <p className="text-xs text-neutral-500 mt-2">
          vs mes anterior ↑{summary.IncomeChangePercent}%
        </p>
      </div>

      {/* Gastos del mes */}
      <div className="bg-white rounded-lg border border-neutral-300 p-5">
        <p className="text-xs text-neutral-500 mb-2">Gastos del mes</p>
        <p className="text-2xl font-bold text-neutral-900">
          {formatSignedAmount(summary.MonthlyExpenses, 'Expense')}
        </p>
        <p className="text-xs text-neutral-500 mt-2">
          vs mes anterior ↑{summary.ExpenseChangePercent}%
        </p>
      </div>

      {/* Movimientos */}
      <div className="bg-white rounded-lg border border-neutral-300 p-5">
        <p className="text-xs text-neutral-500 mb-2">Movimientos</p>
        <p className="text-2xl font-bold text-neutral-900">
          {summary.TransactionsCount}
        </p>
        <p className="text-xs text-neutral-500 mt-2">{summary.Period}</p>
      </div>
    </section>
  );
};

export default SummaryCards;
