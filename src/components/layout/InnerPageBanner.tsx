'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface InnerPageBannerProps {
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  badge?: string;
  image?: string;
  breadcrumb?: BreadcrumbItem[];
  children?: React.ReactNode;
  className?: string;
  imagePosition?: string;
}

function toTitleCase(str: string): string {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function InnerPageBanner({
  title,
  titleHighlight,
  subtitle,
  badge,
  image,
  breadcrumb = [],
  children,
  className = '',
  imagePosition = 'object-center',
}: InnerPageBannerProps) {
  return (
    <section
      className={`relative w-full overflow-hidden text-white isolate ${className}`}
      style={{
        background:
          'linear-gradient(135deg, #3D0231 0%, #580142 52%, #2B0021 100%)',
      }}
    >
      {/* Subtle Optional Background Photo with Deep Royal Plum Veil */}
      {image && (
        <div className="absolute inset-0 z-0 opacity-20">
          <Image
            src={image}
            alt={title}
            fill
            priority
            unoptimized
            className={`object-cover ${imagePosition}`}
          />
        </div>
      )}

      {/* Royal Plum Velvet + Warm 24K Gold Ambient Radial Glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 65% at 50% 10%, rgba(235, 188, 92, 0.22) 0%, rgba(92, 5, 71, 0.86) 54%, rgba(43, 0, 33, 0.96) 100%)',
        }}
      />

      {/* Top-Left Corner-Pinned Golden Botanical Filigree */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute top-0 left-0 z-[2] w-32 lg:w-40 origin-top-left animate-royal-corner opacity-90"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_gold_filigree_bl.png"
          alt=""
          className="w-full h-auto object-contain scale-y-[-1] drop-shadow-[0_6px_14px_rgba(0,0,0,0.3)]"
        />
      </div>

      {/* Top-Right Corner-Pinned Purple Blossom & Gold Filigree */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute top-0 right-0 z-[2] w-36 lg:w-44 origin-top-right animate-royal-corner-slow opacity-95"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_purple_gold_filigree_bl.png"
          alt=""
          className="w-full h-auto object-contain scale-x-[-1] scale-y-[-1] drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* Twinkling 4-Point 24K Gold Stars */}
      <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 z-[1]">
        <svg viewBox="0 0 24 24" fill="none" className="absolute top-8 left-[18%] w-3.5 h-3.5 text-[#FCE8A8] animate-atelier-twinkle">
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="absolute top-10 right-[20%] w-3 h-3 text-[#FFE8A3] animate-atelier-twinkle"
          style={{ animationDelay: '1.1s' }}
        >
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="absolute bottom-8 left-[28%] w-2.5 h-2.5 text-[#F6D782] animate-atelier-twinkle"
          style={{ animationDelay: '2s' }}
        >
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
        </svg>
      </div>

      {/* Central Royal Editorial Header Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-16 text-center flex flex-col items-center space-y-1.5 sm:space-y-3 animate-royal-fade-up">
        {breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center flex-wrap gap-1.5 sm:gap-2 text-[10.5px] sm:text-xs font-sans text-[#E7D8F2]"
          >
            <Link href="/" className="hover:text-[#FCE8A8] transition-colors">
              Home
            </Link>
            {breadcrumb.map((b, idx) => (
              <React.Fragment key={idx}>
                <span className="text-[#DFBE76]/70">/</span>
                {b.href ? (
                  <Link href={b.href} className="hover:text-[#FCE8A8] transition-colors">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-[#FCE8A8] font-medium">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {/* Miniature 24K Gold Crown Flanked by Gold Hairlines */}
        <div className="hidden sm:flex items-center justify-center gap-3 w-full max-w-[220px] pt-1">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E5BE67] to-[#D4A03C]" />
          <svg viewBox="0 0 60 34" fill="none" className="w-7 sm:w-8 h-auto shrink-0 animate-royal-halo" aria-hidden="true">
            <defs>
              <linearGradient id="innerBannerCrownGold" x1="30" y1="3" x2="30" y2="31" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF4C4" />
                <stop offset="50%" stopColor="#E6B84C" />
                <stop offset="100%" stopColor="#B57E1A" />
              </linearGradient>
            </defs>
            <path
              d="M11 26L6.5 11.5L18.5 18.5L24 8.5L30 17L36 8.5L41.5 18.5L53.5 11.5L49 26H11Z"
              fill="url(#innerBannerCrownGold)"
            />
            <rect x="11.5" y="27.5" width="37" height="3.2" rx="1.6" fill="url(#innerBannerCrownGold)" />
            <circle cx="30" cy="5.5" r="2.2" fill="#FFF4C4" />
          </svg>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E5BE67] to-[#D4A03C]" />
        </div>

        {badge && (
          <span className="inline-flex items-center px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full bg-white/10 backdrop-blur-sm border border-[#DFBE76]/75 text-[#FCE8A8] text-[9px] sm:text-[11px] font-sans font-bold tracking-[0.14em] sm:tracking-[0.2em] uppercase shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
            {badge}
          </span>
        )}

        <h1 className="font-serif font-bold text-[22px] sm:text-4xl md:text-5xl tracking-[-0.015em] leading-[1.15] sm:leading-[1.12] text-white">
          <span>{toTitleCase(title)}</span>
          {titleHighlight && (
            <>
              {' '}
              <span className="italic font-semibold text-[#F6D782]">
                {toTitleCase(titleHighlight)}
              </span>
            </>
          )}
        </h1>

        {/* Triple-Diamond Gold Divider */}
        <div className="hidden sm:flex items-center justify-center gap-2 w-full max-w-[230px]">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#E5BE67]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#E5BE67]" />
          <span className="w-2 h-2 rotate-45 bg-[#FFF0B8]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#E5BE67]" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#E5BE67]" />
        </div>

        {subtitle && (
          <p className="font-serif italic text-xs sm:text-base md:text-[17px] text-[#EFE1BD] max-w-2xl mx-auto leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
            {subtitle}
          </p>
        )}

        {children && <div className="w-full pt-1 sm:pt-2">{children}</div>}
      </div>

      {/* Bottom Full-Width Gleaming 24K Gold Border Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8801C] via-[#FFF0B5] to-[#B8801C]" />
    </section>
  );
}
