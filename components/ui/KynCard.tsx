import React from 'react';
import { Card, KynCardVariant } from '../../lib/types/Home';

interface KynCardProps {
  card: Card;
  variant?: KynCardVariant;
  className?: string;
}

const VARIANT_STYLES: Record<KynCardVariant, string> = {
  translucent: 'bg-white/16 border border-white/35',
  solid: 'bg-gradient-to-br from-brand-gradientStart to-brand-gradientEnd',
};

/**
 * Mockup de tarjeta reutilizable. `translucent` para el panel de marca (sobre
 * el degradado); `solid` para la sección "Mi tarjeta" del Home (la tarjeta es
 * el degradado). El número siempre llega enmascarado desde el dato `Card`.
 */
const KynCard: React.FC<KynCardProps> = ({
  card,
  variant = 'solid',
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col justify-between px-[26px] py-[24px] rounded-[22px] text-white ${VARIANT_STYLES[variant]} ${className}`}
    >
      <div className="flex items-center justify-between w-full">
        <p className="font-semibold text-[15px] whitespace-nowrap">
          {card.Brand}
        </p>
        <div className="bg-[#ffd980e6] h-[28px] w-[38px] rounded-[6px]" />
      </div>

      <p className="font-medium text-[20px] tracking-[1px] whitespace-pre">
        {card.MaskedNumber}
      </p>

      <div className="flex items-center justify-between w-full text-[13px] font-medium text-white/90 whitespace-nowrap">
        <p>{card.Holder}</p>
        <p>{card.ExpiryDate}</p>
      </div>
    </div>
  );
};

export default KynCard;
