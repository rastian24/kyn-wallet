import React from 'react';
import { Transaction } from '../../lib/types/Home';
import { formatSignedAmount } from '../../lib/utils/Format';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

const RecentTransactions: React.FC<RecentTransactionsProps> = ({
  transactions,
}) => {
  return (
    <section className="bg-white rounded-lg border border-neutral-300 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-neutral-900">Movimientos recientes</h2>
        {/* "ver todo" inerte (sin navegación) */}
        <span className="text-sm text-brand-primary font-medium cursor-default">
          ver todo →
        </span>
      </div>

      <ul className="divide-y divide-neutral-300/60">
        {transactions.map((tx) => (
          <li key={tx.Id} className="flex items-center justify-between py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-neutral-900 truncate">
                {tx.Name}
              </p>
              <p className="text-xs text-neutral-500 truncate">
                {tx.Category} · {tx.DateTimeLabel}
              </p>
            </div>
            <span
              className={`text-sm font-semibold shrink-0 ${
                tx.Type === 'Income' ? 'text-green-600' : 'text-neutral-900'
              }`}
            >
              {formatSignedAmount(tx.Amount, tx.Type)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RecentTransactions;
