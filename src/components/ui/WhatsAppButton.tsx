'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

export const WhatsAppButton: React.FC = () => {
  const pathname = usePathname();
  const isStitchingPage = pathname?.startsWith('/stitching-services');
  const phoneNumber = isStitchingPage ? '916383163609' : '917871207631';
  const message = encodeURIComponent(
    isStitchingPage
      ? 'Hi Nalmara Fashion Stitching Studio! I would like to enquire about custom tailoring & blouse stitching.'
      : 'Hi Nalmara Fashion team! I would like to inquire about sarees, express shipping, sizing, and orders.'
  );

  return (
    <aside
      aria-label="WhatsApp Support"
      className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex items-center group pointer-events-auto"
    >
      {/* Royal Plum & 24K Gold Tooltip Prompt */}
      <span className="hidden sm:inline-block mr-3.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] text-[#FCE8A8] text-xs font-semibold shadow-[0_8px_22px_rgba(74,2,56,0.35)] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap border border-[#E7C065]">
        Chat with Stylist on WhatsApp ✨
      </span>

      {/* Animated Floating Container + Staggered Sonar Rings */}
      <div className="relative flex items-center justify-center animate-whatsapp-float">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/65 animate-whatsapp-pulse pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-whatsapp-pulse pointer-events-none"
          style={{ animationDelay: '1.1s' }}
        />

        <a
          href={`https://wa.me/${phoneNumber}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#2EE373] via-[#25D366] to-[#128C43] hover:brightness-105 text-white border-[1.5px] border-[#FCE79D]/85 shadow-[0_10px_28px_rgba(37,211,102,0.45),0_4px_12px_rgba(74,2,56,0.2)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.6)] transition-all duration-300 flex items-center justify-center hover:scale-110 active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          {/* Live Online Pulse Dot */}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FCE79D] opacity-80" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#F6D782] border-[1.5px] border-[#128C43]" />
          </span>

          {/* Official Animated WhatsApp SVG Icon */}
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-7 h-7 animate-whatsapp-ring drop-shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16 3C8.82 3 3 8.82 3 16C3 18.67 3.81 21.15 5.19 23.22L3.56 29L9.5 27.4C11.44 28.43 13.66 29 16 29C23.18 29 29 23.18 29 16C29 8.82 23.18 3 16 3ZM16 26.6C13.94 26.6 11.96 26.01 10.26 24.94L9.85 24.69L6.42 25.61L7.36 22.27L7.08 21.84C5.93 20.09 5.33 18.08 5.33 16C5.33 10.12 10.12 5.33 16 5.33C21.88 5.33 26.67 10.12 26.67 16C26.67 21.88 21.88 26.67 16 26.67V26.6Z"
              fill="currentColor"
            />
            <path
              d="M21.92 18.97C21.6 18.81 20.02 18.03 19.73 17.93C19.44 17.82 19.22 17.77 19.01 18.09C18.8 18.41 18.18 19.13 17.99 19.34C17.81 19.56 17.62 19.58 17.3 19.42C16.98 19.26 15.95 18.92 14.72 17.83C13.77 16.98 13.12 15.93 12.94 15.61C12.75 15.29 12.92 15.11 13.08 14.95C13.23 14.81 13.4 14.58 13.56 14.39C13.72 14.2 13.78 14.07 13.88 13.86C13.99 13.64 13.94 13.46 13.86 13.3C13.78 13.14 13.14 11.56 12.87 10.92C12.61 10.3 12.34 10.38 12.14 10.37C11.95 10.36 11.74 10.36 11.53 10.36C11.31 10.36 10.97 10.44 10.68 10.76C10.38 11.08 9.56 11.86 9.56 13.43C9.56 15.01 10.7 16.53 10.86 16.75C11.02 16.96 13.11 20.19 16.32 21.57C17.08 21.9 17.68 22.1 18.14 22.25C18.91 22.49 19.6 22.46 20.16 22.38C20.78 22.28 22.06 21.6 22.32 20.85C22.59 20.1 22.59 19.46 22.51 19.33C22.43 19.2 22.22 19.12 21.92 18.97Z"
              fill="currentColor"
            />
          </svg>
        </a>
      </div>
    </aside>
  );
};
