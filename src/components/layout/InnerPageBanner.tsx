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
      className={`relative w-full overflow-hidden bg-[#720156] text-white border-b border-[#D6B676]/30 isolate ${className}`}
    >
      {/* Subtle Optional Background Photo with Clean #720156 Purple Veil */}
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

      {/* Clean Subtle Ambient #720156 Purple & Soft Gold Lighting */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(214, 182, 118, 0.16) 0%, rgba(114, 1, 86, 0.88) 55%, rgba(77, 1, 58, 0.98) 100%)',
        }}
      />

      {/* Central Editorial Header Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center flex flex-col items-center space-y-3.5">
        {breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center flex-wrap gap-2 text-xs font-sans text-[#D8CCE2]"
          >
            <Link href="/" className="hover:text-[#EFE1BD] transition-colors">
              Home
            </Link>
            {breadcrumb.map((b, idx) => (
              <React.Fragment key={idx}>
                <span className="text-[#D6B676]/60">/</span>
                {b.href ? (
                  <Link href={b.href} className="hover:text-[#EFE1BD] transition-colors">
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-[#EFE1BD] font-medium">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {badge && (
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/8 border border-[#D6B676]/35 text-[#EFE1BD] text-[11px] font-sans font-medium tracking-[0.18em] uppercase">
            {badge}
          </span>
        )}

        <h1 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.15] text-white">
          <span>{toTitleCase(title)}</span>
          {titleHighlight && (
            <>
              {' '}
              <span className="italic font-normal text-[#EFE1BD]">
                {toTitleCase(titleHighlight)}
              </span>
            </>
          )}
        </h1>

        {subtitle && (
          <p className="text-sm sm:text-base font-sans text-[#DED3E8] max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}

        {children && <div className="w-full pt-2">{children}</div>}
      </div>
    </section>
  );
}
