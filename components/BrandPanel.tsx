import React from 'react';
import KynCard from './ui/KynCard';
import { HomeService } from '../lib/services/HomeService';

interface BrandPanelProps {
  /** Líneas del título principal. Default = título del Login. */
  titleLines?: string[];
  /** Subtítulo descriptivo. Default = subtítulo del Login. */
  subtitle?: string;
}

const DEFAULT_TITLE_LINES = ['Tu dinero,', 'sin fronteras.'];
const DEFAULT_SUBTITLE =
  'Envía, recibe y paga en segundos. Una billetera pensada para tu día a día.';

const BrandPanel: React.FC<BrandPanelProps> = ({
  titleLines = DEFAULT_TITLE_LINES,
  subtitle = DEFAULT_SUBTITLE,
}) => {
  return (
    <div 
      className="hidden lg:flex flex-col items-start justify-between w-1/2 px-[56px] py-[64px] relative bg-gradient-to-br from-brand-gradientStart to-brand-gradientEnd"
    >
      {/* Logo */}
      <div className="flex gap-[12px] items-center relative shrink-0">
        <div className="h-[44px] relative shrink-0 w-[20px] bg-white rounded-full flex flex-col justify-between p-[2px]">
           <div className="w-full aspect-square bg-brand-primary rounded-full opacity-0" />
           <div className="w-full aspect-square bg-brand-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <p className="font-bold leading-[normal] not-italic relative shrink-0 text-[26px] text-white whitespace-nowrap">
          KynWallet
        </p>
      </div>

      {/* Headline */}
      <div className="flex flex-col gap-[18px] items-start not-italic relative shrink-0 w-full mb-auto mt-[238px]">
        <div className="font-bold leading-[1.08] relative shrink-0 text-[44px] text-white w-full">
          {titleLines.map((line, index) => (
            <p key={index} className={index < titleLines.length - 1 ? 'mb-0' : undefined}>
              {line}
            </p>
          ))}
        </div>
        <p className="font-normal leading-[1.5] relative shrink-0 text-[17px] text-white/85 w-full">
          {subtitle}
        </p>
      </div>

      {/* Card Mockup */}
      <KynCard
        card={HomeService.getCard()}
        variant="translucent"
        className="h-[210px] w-[360px] mt-[238px] shrink-0"
      />
    </div>
  );
};

export default BrandPanel;
