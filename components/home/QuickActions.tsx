import React from 'react';

interface QuickAction {
  Label: string;
  Description: string;
  Icon: string;
}

const ACTIONS: QuickAction[] = [
  { Label: 'Enviar', Description: 'Transferir dinero', Icon: '➦' },
  { Label: 'Recibir', Description: 'Compartir QR', Icon: '⤵' },
  { Label: 'Recargar', Description: 'Añadir saldo', Icon: '＋' },
  { Label: 'Pagar', Description: 'Servicios y más', Icon: '🧾' },
];

/**
 * Acciones rápidas del Home. En esta versión son inertes (solo visuales).
 */
const QuickActions: React.FC = () => {
  return (
    <section>
      <h2 className="font-semibold text-neutral-900 mb-3">Acciones rápidas</h2>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {ACTIONS.map((action) => (
          <div
            key={action.Label}
            className="bg-white rounded-lg border border-neutral-300 p-4 flex items-center gap-3 cursor-default"
          >
            <span
              aria-hidden="true"
              className="h-10 w-10 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center text-lg shrink-0"
            >
              {action.Icon}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-neutral-900">
                {action.Label}
              </p>
              <p className="text-xs text-neutral-500 truncate">
                {action.Description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuickActions;
