import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const LotusIcon = ({ className = 'w-5 h-5 text-[#D6B676]' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M12 3C10.5 7 9.5 11.5 12 16C14.5 11.5 13.5 7 12 3Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 16C8.5 14.5 6 11 7 7.5C9 8.5 10.8 11.5 12 16Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 16C15.5 14.5 18 11 17 7.5C15 8.5 13.2 11.5 12 16Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M5 18.5C8 20 16 20 19 18.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

interface NalmaraEmblemProps {
  className?: string;
  sizePx?: number;
}

export const NalmaraEmblem = ({ className = 'w-11 h-11', sizePx = 56 }: NalmaraEmblemProps) => (
  <div
    className={`relative rounded-full overflow-hidden border border-[#D6B676]/70 bg-[#4D013A] shadow-sm shrink-0 select-none ${className}`}
  >
    <Image
      src="/images/nalmara-logo.jpg"
      alt="NALMARA FASHION Official Logo"
      width={sizePx}
      height={sizePx}
      unoptimized
      className="w-full h-full object-cover object-center scale-[1.34] select-none"
    />
  </div>
);

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  theme?: 'dark' | 'light' | 'maroon';
  className?: string;
  showTagline?: boolean;
}

export const BrandLogo = ({
  size = 'md',
  theme = 'light',
  className = '',
  showTagline = false,
}: BrandLogoProps) => {
  const isDark = theme === 'dark';
  const textColor = isDark ? 'text-white' : 'text-[#720156]';
  const subColor = isDark ? 'text-[#EFE1BD]' : 'text-[#9E7E43]';

  const sizeConfigs = {
    sm: {
      emblem: 'w-9 h-9',
      px: 44,
      mainText: 'text-base tracking-[0.12em]',
      subText: 'text-[8px] tracking-[0.28em]',
      gap: 'gap-2.5',
    },
    md: {
      emblem: 'w-10 h-10 sm:w-11 sm:h-11',
      px: 56,
      mainText: 'text-lg sm:text-xl tracking-[0.14em]',
      subText: 'text-[8.5px] sm:text-[9px] tracking-[0.3em]',
      gap: 'gap-2.5 sm:gap-3',
    },
    lg: {
      emblem: 'w-12 h-12 sm:w-14 sm:h-14',
      px: 72,
      mainText: 'text-xl sm:text-2xl tracking-[0.16em]',
      subText: 'text-[9.5px] sm:text-[10px] tracking-[0.32em]',
      gap: 'gap-3',
    },
  };

  const cfg = sizeConfigs[size];

  return (
    <Link
      href="/"
      className={`inline-flex items-center select-none group focus:outline-none ${cfg.gap} ${className}`}
      aria-label="NALMARA FASHION Home"
    >
      <NalmaraEmblem
        className={`${cfg.emblem} transition-transform duration-300 group-hover:scale-105`}
        sizePx={cfg.px}
      />
      <div className="flex flex-col items-start text-left">
        <span className={`font-serif font-semibold uppercase leading-none ${textColor} ${cfg.mainText}`}>
          NALMARA
        </span>
        <span className={`font-sans font-semibold uppercase leading-none mt-1 ${subColor} ${cfg.subText}`}>
          FASHION
        </span>
        {showTagline && (
          <span
            className={`hidden lg:inline-block text-[10px] font-sans mt-1 tracking-wide ${
              isDark ? 'text-[#EFE1BD]/80' : 'text-[#6A5A78]'
            }`}
          >
            Timeless Elegance • Handcrafted Couture
          </span>
        )}
      </div>
    </Link>
  );
};
