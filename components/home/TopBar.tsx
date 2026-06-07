import React from 'react';
import { getInitial } from '../../lib/utils/Format';

interface TopBarProps {
  userName: string;
}

const TopBar: React.FC<TopBarProps> = ({ userName }) => {
  return (
    <header className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Inicio</h1>
        <p className="text-neutral-500 mt-1">
          Bienvenido de nuevo, {userName}
        </p>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications (inerte) */}
        <span
          role="img"
          aria-label="Notificaciones"
          className="h-10 w-10 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-500"
        >
          🔔
        </span>
        {/* Avatar */}
        <div className="h-10 w-10 rounded-full bg-neutral-300/40 flex items-center justify-center font-semibold text-neutral-900">
          {getInitial(userName)}
        </div>
      </div>
    </header>
  );
};

export default TopBar;
