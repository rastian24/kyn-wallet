import React from 'react';
import { MonthlySummaryCategory } from '../../lib/types/Home';
import { formatCurrency } from '../../lib/utils/Format';

interface MonthlySummaryProps {
  categories: MonthlySummaryCategory[];
}

const MonthlySummary: React.FC<MonthlySummaryProps> = ({ categories }) => {
  return (
    <section className="bg-white rounded-lg border border-neutral-300 p-5">
      <h2 className="font-semibold text-neutral-900 mb-4">Resumen del mes</h2>

      <ul className="space-y-4">
        {categories.map((category) => (
          <li key={category.CategoryName}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-neutral-900">
                {category.CategoryName}
              </span>
              <span className="text-sm font-semibold text-neutral-900">
                {formatCurrency(category.Amount)}
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-neutral-300/50">
              <div
                role="progressbar"
                aria-label={category.CategoryName}
                aria-valuenow={Math.round(category.Proportion * 100)}
                className="h-2 rounded-full bg-brand-primary"
                style={{ width: `${category.Proportion * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MonthlySummary;
