'use client';

import React from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import SummaryCards from './SummaryCards';
import QuickActions from './QuickActions';
import RecentTransactions from './RecentTransactions';
import MonthlySummary from './MonthlySummary';
import KynCard from '../ui/KynCard';
import { HomeNavigation } from '../../lib/constants/HomeNavigation';
import { AuthService } from '../../lib/services/AuthService';
import { HomeService } from '../../lib/services/HomeService';
import { getDisplayName } from '../../lib/utils/Format';

const HomeDashboard: React.FC = () => {
  const currentUser = AuthService.getCurrentUser();
  const userName = getDisplayName(currentUser);
  const userEmail = currentUser?.Email ?? '';

  const summary = HomeService.getAccountSummary();
  const transactions = HomeService.getRecentTransactions();
  const card = HomeService.getCard();
  const monthlyCategories = HomeService.getMonthlySummary();

  return (
    <main className="min-h-screen flex bg-neutral-50">
      <Sidebar items={HomeNavigation} userName={userName} userEmail={userEmail} />

      <div className="flex-1 px-8 py-8 overflow-x-hidden">
        <TopBar userName={userName} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Columna principal */}
          <div className="xl:col-span-2 space-y-6">
            <SummaryCards summary={summary} />
            <QuickActions />
            <RecentTransactions transactions={transactions} />
          </div>

          {/* Columna derecha */}
          <div className="space-y-6">
            <section>
              <h2 className="font-semibold text-neutral-900 mb-3">Mi tarjeta</h2>
              <KynCard card={card} variant="solid" className="h-[200px]" />
            </section>
            <MonthlySummary categories={monthlyCategories} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomeDashboard;
