import React from 'react';
import Link from 'next/link';
import { NavigationItem } from '../../lib/types/Home';
import { getInitial } from '../../lib/utils/Format';

interface SidebarProps {
  items: NavigationItem[];
  userName: string;
  userEmail: string;
}

const Sidebar: React.FC<SidebarProps> = ({ items, userName, userEmail }) => {
  return (
    <aside className="hidden lg:flex flex-col w-[260px] shrink-0 min-h-screen px-6 py-8 bg-gradient-to-br from-brand-gradientStart to-brand-gradientEnd text-white">
      {/* Logo */}
      <div className="flex gap-3 items-center mb-12">
        <div className="h-[36px] w-[16px] bg-white rounded-full relative">
          <div className="w-3 h-3 bg-brand-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <span className="font-bold text-[22px]">KynWallet</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <Link
            key={item.Key}
            href={item.Href}
            aria-current={item.IsActive ? 'page' : undefined}
            className={`px-4 py-3 rounded-lg text-[15px] transition-colors ${
              item.IsActive
                ? 'bg-white/20 font-semibold'
                : 'text-white/85 hover:bg-white/10'
            }`}
          >
            {item.Label}
          </Link>
        ))}
      </nav>

      {/* Profile block */}
      <div className="mt-auto flex items-center gap-3 bg-white/15 rounded-lg px-4 py-3">
        <div className="h-9 w-9 rounded-full bg-white/30 flex items-center justify-center font-semibold">
          {getInitial(userName)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold truncate">{userName}</p>
          <p className="text-xs text-white/80 truncate">{userEmail}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
