'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, ShieldCheck, Instagram, Youtube, ChevronRight } from 'lucide-react';

/** Symmetrical 5-petal golden lotus emblem used in brand lockup and copyright bar. */
function FooterLotusIcon({ className = 'w-6 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 26" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 2C22.8 8.2 22.8 14.5 20 19.5C17.2 14.5 17.2 8.2 20 2Z"
        fill="#F6D782"
        stroke="#B8821D"
        strokeWidth="0.7"
      />
      <path
        d="M18.2 19C12.2 14.6 9.5 8.8 11.4 5.2C14.8 7.5 17.2 12.6 18.2 19Z"
        fill="#E5B64C"
        stroke="#A57016"
        strokeWidth="0.7"
      />
      <path
        d="M21.8 19C27.8 14.6 30.5 8.8 28.6 5.2C25.2 7.5 22.8 12.6 21.8 19Z"
        fill="#E5B64C"
        stroke="#A57016"
        strokeWidth="0.7"
      />
      <path
        d="M16.5 20.5C9.4 19.4 4.2 15.2 3.2 10.8C8.4 11.5 13.4 14.8 16.5 20.5Z"
        fill="#CFA03B"
      />
      <path
        d="M23.5 20.5C30.6 19.4 35.8 15.2 36.8 10.8C31.6 11.5 26.6 14.8 23.5 20.5Z"
        fill="#CFA03B"
      />
      <path d="M12 22.2C16.8 23.8 23.2 23.8 28 22.2" stroke="#F1CD79" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Tapering vertical golden hairline with centered 4-point diamond starlight. */
function FooterVerticalDivider() {
  return (
    <div aria-hidden="true" className="relative flex items-center justify-center py-2">
      <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#DFB24D]/85 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
        <span
          className="w-4 h-4 rounded-full blur-[3px]"
          style={{
            background: 'radial-gradient(circle, rgba(255,244,196,0.9) 0%, rgba(223,178,77,0.35) 60%, transparent 100%)',
          }}
        />
        <svg viewBox="0 0 24 24" fill="none" className="absolute w-3.5 h-3.5 text-[#FFF4C4]">
          <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

/** Shared navigation link item with gold-ringed circular chevron icon. */
function FooterLinkItem({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link href={href} className="group inline-flex items-center gap-2.5">
        <span className="w-[18px] h-[18px] rounded-full border border-[#DFB24D] text-[#F4D17A] group-hover:bg-[#DFB24D] group-hover:text-[#3A012C] flex items-center justify-center shrink-0 transition-colors">
          <ChevronRight className="w-2.5 h-2.5 stroke-[2.8]" />
        </span>
        <span className="text-[13px] xl:text-[13.5px] text-[#F2EAF7] group-hover:text-[#FCE79D] transition-colors">
          {label}
        </span>
      </Link>
    </li>
  );
}

const SHOP_LINKS = [
  { name: 'All Collections', href: '/shop' },
  { name: "Children's Wear", href: '/shop?category=childrens-wear' },
  { name: 'Long Top', href: '/shop?category=long-top' },
  { name: 'Maxi', href: '/shop?category=maxi' },
  { name: 'Saree', href: '/shop?category=saree' },
  { name: 'Sudidar', href: '/shop?category=sudidar' },
];

const CUSTOMER_CARE_LINKS = [
  { name: 'Track Order', href: '/track-order' },
  { name: 'Shipping Policy', href: '/shipping' },
  { name: 'Return & Exchange', href: '/returns' },
  { name: 'FAQs', href: '/faq' },
  { name: 'Contact Us', href: '/contact' },
];

const ABOUT_LINKS = [
  { name: 'Our Story', href: '/about' },
  { name: 'Why Nalmara', href: '/about#why-nalmara' },
  { name: 'Blog', href: '/blog' },
  { name: 'Careers', href: '/contact#careers' },
];

export const Footer = () => {
  return (
    <footer className="hidden lg:block relative z-20 -mt-[56px] xl:-mt-[68px] w-full overflow-hidden text-[#F3ECF8]">
      {/* Top Sweeping 24K Gold Double-Crest Wave Cap */}
      <div className="relative w-full h-[56px] xl:h-[68px]">
        <svg
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="block w-full h-full"
        >
          <defs>
            <linearGradient id="footerTopWaveGold" x1="0" y1="40" x2="1440" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B87E1A" />
              <stop offset="18%" stopColor="#FFF4C4" />
              <stop offset="34%" stopColor="#DDA437" />
              <stop offset="50%" stopColor="#F4D17A" />
              <stop offset="68%" stopColor="#FFF4C4" />
              <stop offset="84%" stopColor="#DDA437" />
              <stop offset="100%" stopColor="#B87E1A" />
            </linearGradient>
          </defs>
          {/* Main Royal Plum Base Below Sweeping Wave */}
          <path
            d="M 0 68 C 110 18, 220 10, 340 22 C 460 34, 540 52, 660 44 C 780 36, 870 12, 995 16 C 1140 20, 1280 56, 1440 34 L 1440 84 L 0 84 Z"
            fill="#3D0231"
          />
          {/* Gleaming 24K Gold Double-Crest Upper Ribbon */}
          <path
            d="M 0 60 C 110 10, 220 2, 340 14 C 460 26, 540 44, 660 36 C 780 28, 870 4, 995 8 C 1140 12, 1280 48, 1440 26 L 1440 35 C 1280 57, 1140 21, 995 17 C 870 13, 780 37, 660 45 C 540 53, 460 35, 340 23 C 220 11, 110 19, 0 69 Z"
            fill="url(#footerTopWaveGold)"
          />
          {/* Subtle Inner Gold Trim Line */}
          <path
            d="M 0 73 C 112 24, 222 15, 340 27 C 460 39, 540 57, 660 49 C 780 41, 870 17, 995 21 C 1140 25, 1280 61, 1440 39"
            stroke="#DFB24D"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </svg>

        {/* Top-Left Golden Botanical Sprig */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_gold_filigree_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-2 -left-3 z-20 w-24 xl:w-28 h-auto object-contain scale-y-[-1] drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
        />

        {/* Top-Right Purple Blossom & Golden Leaves */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_purple_gold_filigree_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-3 -right-2 z-20 w-36 xl:w-44 h-auto object-contain scale-x-[-1] scale-y-[-1] drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
        />
      </div>

      {/* Main Imperial Plum Velvet Body */}
      <div
        className="relative -mt-[1px] overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #3D0231 0%, #520442 36%, #3A012E 78%, #2A0021 100%)',
        }}
      >
        {/* Subtle Central Royal-Plum Velvet Radial Ambient Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 72% at 52% 40%, rgba(160,26,132,0.22) 0%, rgba(74,4,58,0.08) 55%, transparent 100%)',
          }}
        />

        {/* Bottom-Left Glossy Magenta Silk Drape SVG */}
        <svg
          viewBox="0 0 320 160"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 left-0 z-[1] w-56 xl:w-72 h-auto opacity-90"
        >
          <defs>
            <linearGradient id="footerSilkDrape1" x1="0" y1="20" x2="280" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D142B3" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#9C1682" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#3A012E" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="footerSilkDrape2" x1="20" y1="60" x2="260" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B8259B" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#640551" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#2A0021" />
            </linearGradient>
          </defs>
          <path
            d="M -10 10 C 48 45, 118 98, 224 160 L -10 160 Z"
            fill="url(#footerSilkDrape1)"
          />
          <path
            d="M -10 38 C 68 70, 148 112, 260 160 L 145 160 C 90 120, 38 88, -10 66 Z"
            fill="url(#footerSilkDrape2)"
          />
          <path
            d="M -10 74 C 45 96, 102 126, 172 160 L -10 160 Z"
            fill="#640551"
            fillOpacity="0.82"
          />
          <path
            d="M 0 18 C 56 54, 126 104, 212 158"
            stroke="#E56ACE"
            strokeOpacity="0.45"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 0 58 C 62 92, 122 124, 186 158"
            stroke="#D142B3"
            strokeOpacity="0.4"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {/* Bottom-Right Golden Leaves Accent */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_gold_filigree_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-2 -right-2 z-[2] w-24 xl:w-28 h-auto object-contain scale-x-[-1] opacity-95"
        />

        {/* 5-Column Grid with Vertical Gold Sparkle Dividers */}
        <div className="relative z-10 max-w-[1360px] mx-auto px-6 xl:px-10 pt-5 pb-11">
          <div className="grid grid-cols-[1.42fr_auto_0.92fr_auto_1.08fr_auto_0.86fr_auto_1.18fr] gap-x-5 xl:gap-x-7 items-stretch">
            {/* Col 1: Brand Identity */}
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-3.5 group">
                <div className="w-[66px] h-[66px] rounded-full p-[2.5px] bg-gradient-to-br from-[#FFF1B8] via-[#DDA63A] to-[#9E6B12] shadow-[0_6px_18px_rgba(0,0,0,0.45)] shrink-0">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#2A0021]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/nalmara-logo.jpg"
                      alt="NALMARA FASHION"
                      className="w-full h-full object-cover scale-[1.35] rounded-full"
                    />
                  </div>
                </div>

                <div className="flex flex-col leading-none">
                  <span className="font-serif text-[25px] xl:text-[28px] font-semibold tracking-[0.12em] text-white uppercase leading-none">
                    NALMARA
                  </span>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="w-6 h-[1px] bg-gradient-to-r from-transparent to-[#EBC46B]" />
                    <span className="text-[10.5px] font-sans font-semibold tracking-[0.32em] text-[#EBC46B] uppercase">
                      FASHION
                    </span>
                    <span className="w-6 h-[1px] bg-gradient-to-l from-transparent to-[#EBC46B]" />
                  </div>
                </div>
              </Link>

              <p className="mt-4 text-[13px] xl:text-[13.5px] text-[#EDE3F4] leading-[1.6] max-w-[300px]">
                Curated silk sarees, timeless ethnic couture, and bespoke boutique stitching crafted with care in Thoothukudi.
              </p>

              {/* Centered Lotus Hairline Divider */}
              <div className="mt-4 max-w-[290px] flex items-center justify-center gap-2.5">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFB24D]/75 to-[#EBC46B]" />
                <span className="w-1 h-1 rounded-full bg-[#F1CD79] shrink-0" />
                <FooterLotusIcon className="w-7 h-4 shrink-0" />
                <span className="w-1 h-1 rounded-full bg-[#F1CD79] shrink-0" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#DFB24D]/75 to-[#EBC46B]" />
              </div>

              {/* Centered Italic Gold Tagline */}
              <p className="mt-2.5 max-w-[290px] text-center font-serif italic text-[16.5px] text-[#F1CD79]">
                Your Design, Our Craft
              </p>

              {/* Centered 3 Gold-Rimmed Social Circles */}
              <div className="mt-3.5 max-w-[290px] flex items-center justify-center gap-3.5">
                <a
                  href="https://www.instagram.com/nalmarafashion"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border-[1.5px] border-[#DFB24D] bg-[#2B0022]/85 hover:bg-gradient-to-b hover:from-[#FCE69B] hover:to-[#C89026] text-white hover:text-[#3A012C] flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-all"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com/@nalmarafashion"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 rounded-full border-[1.5px] border-[#DFB24D] bg-[#2B0022]/85 hover:bg-gradient-to-b hover:from-[#FCE69B] hover:to-[#C89026] text-white hover:text-[#3A012C] flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-all"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/nalmarafashion"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 rounded-full border-[1.5px] border-[#DFB24D] bg-[#2B0022]/85 hover:bg-gradient-to-b hover:from-[#FCE69B] hover:to-[#C89026] text-white hover:text-[#3A012C] flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-all"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                    <path d="M13.5 21V12.8H16.2L16.6 9.6H13.5V7.6C13.5 6.7 13.8 6 15.1 6H16.8V3.1C16.5 3.1 15.5 3 14.3 3C11.8 3 10.1 4.5 10.1 7.3V9.6H7.3V12.8H10.1V21H13.5Z" />
                  </svg>
                </a>
              </div>
            </div>

            <FooterVerticalDivider />

            {/* Col 2: SHOP */}
            <div className="pt-1">
              <div className="flex items-center gap-2 mb-4">
                <svg viewBox="0 0 24 28" fill="none" className="w-5 h-6 shrink-0" aria-hidden="true">
                  <path
                    d="M10.2 3H13.8V5.2C15.9 5.7 17.4 6.9 17.6 8.7C17.8 10.4 16.4 12.1 15.6 13.8C15.4 14.4 15.5 14.9 16 15.4C17.4 17 18.8 19.5 19.4 23C17.2 24 14.8 24.5 12 24.5C9.2 24.5 6.8 24 4.6 23C5.2 19.5 6.6 17 8 15.4C8.5 14.9 8.6 14.4 8.4 13.8C7.6 12.1 6.2 10.4 6.4 8.7C6.6 6.9 8.1 5.7 10.2 5.2V3Z"
                    fill="#F3CF7B"
                    stroke="#A67116"
                    strokeWidth="0.9"
                  />
                  <path d="M8 14.8H16" stroke="#4D043E" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                <span className="px-4 py-1 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#280420] text-[11.5px] xl:text-[12px] font-sans font-extrabold uppercase tracking-[0.06em] shadow-[0_3px_10px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.65)] whitespace-nowrap">
                  SHOP
                </span>
              </div>

              <ul className="space-y-2.5">
                {SHOP_LINKS.map((link) => (
                  <FooterLinkItem key={link.name} href={link.href} label={link.name} />
                ))}
              </ul>
            </div>

            <FooterVerticalDivider />

            {/* Col 3: CUSTOMER CARE */}
            <div className="pt-1">
              <div className="flex items-center gap-2 mb-4">
                <svg viewBox="0 0 28 24" fill="none" className="w-6 h-5 shrink-0" aria-hidden="true">
                  <path d="M7.5 3.5H20.5L25.5 9.5L14 21.5L2.5 9.5L7.5 3.5Z" fill="#F5D37E" stroke="#A67116" strokeWidth="1" />
                  <path
                    d="M3 9.5H25M7.5 3.5L10.5 9.5L14 21M20.5 3.5L17.5 9.5L14 21M10.5 9.5L14 3.5L17.5 9.5"
                    stroke="#4D043E"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="px-4 py-1 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#280420] text-[11.5px] xl:text-[12px] font-sans font-extrabold uppercase tracking-[0.06em] shadow-[0_3px_10px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.65)] whitespace-nowrap">
                  CUSTOMER CARE
                </span>
              </div>

              <ul className="space-y-2.5">
                {CUSTOMER_CARE_LINKS.map((link) => (
                  <FooterLinkItem key={link.name} href={link.href} label={link.name} />
                ))}
              </ul>
            </div>

            <FooterVerticalDivider />

            {/* Col 4: ABOUT US */}
            <div className="pt-1">
              <div className="flex items-center gap-2 mb-4">
                <svg viewBox="0 0 30 24" fill="none" className="w-6 h-5 shrink-0" aria-hidden="true">
                  <circle cx="15" cy="7.5" r="3" fill="#FCE69B" stroke="#A67116" strokeWidth="0.8" />
                  <path d="M9.5 19.5C9.5 15.8 11.8 13.5 15 13.5C18.2 13.5 20.5 15.8 20.5 19.5H9.5Z" fill="#F3CF7B" stroke="#A67116" strokeWidth="0.8" />
                  <circle cx="7.2" cy="9.5" r="2.3" fill="#E5B64C" stroke="#A67116" strokeWidth="0.7" />
                  <path d="M3 19.5C3.2 16.6 5 14.8 7.5 14.8C8.5 14.8 9.4 15.1 10.1 15.6" fill="#DDA437" stroke="#A67116" strokeWidth="0.7" />
                  <circle cx="22.8" cy="9.5" r="2.3" fill="#E5B64C" stroke="#A67116" strokeWidth="0.7" />
                  <path d="M27 19.5C26.8 16.6 25 14.8 22.5 14.8C21.5 14.8 20.6 15.1 19.9 15.6" fill="#DDA437" stroke="#A67116" strokeWidth="0.7" />
                </svg>
                <span className="px-4 py-1 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#280420] text-[11.5px] xl:text-[12px] font-sans font-extrabold uppercase tracking-[0.06em] shadow-[0_3px_10px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.65)] whitespace-nowrap">
                  ABOUT US
                </span>
              </div>

              <ul className="space-y-2.5">
                {ABOUT_LINKS.map((link) => (
                  <FooterLinkItem key={link.name} href={link.href} label={link.name} />
                ))}
              </ul>
            </div>

            <FooterVerticalDivider />

            {/* Col 5: CONTACT */}
            <div className="pt-1">
              <div className="flex items-center gap-2 mb-4">
                <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <circle cx="14" cy="14" r="12" fill="#4C043D" stroke="#F1CD79" strokeWidth="1.6" />
                  <path
                    d="M10.4 8.6C10.7 8.3 11.2 8.3 11.5 8.7L12.7 10.3C12.9 10.6 12.9 11.1 12.6 11.4L11.8 12.2C12.5 13.7 13.8 15 15.3 15.7L16.1 14.9C16.4 14.6 16.9 14.6 17.2 14.8L18.8 16C19.2 16.3 19.2 16.8 18.9 17.1L18.1 17.9C17.3 18.7 16 18.9 14.9 18.4C12.4 17.2 10.3 15.1 9.1 12.6C8.6 11.5 8.8 10.2 9.6 9.4L10.4 8.6Z"
                    fill="#F6D782"
                  />
                </svg>
                <span className="px-4 py-1 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#280420] text-[11.5px] xl:text-[12px] font-sans font-extrabold uppercase tracking-[0.06em] shadow-[0_3px_10px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.65)] whitespace-nowrap">
                  CONTACT
                </span>
              </div>

              <div className="space-y-3 text-[13px]">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#ECC46A] fill-[#ECC46A]/25 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-0.5 font-medium text-[#F6EFFB]">
                    <a href="tel:+916383163609" className="hover:text-[#FCE79D] transition-colors">
                      +91 63831 63609
                    </a>
                    <a href="tel:+917871207631" className="hover:text-[#FCE79D] transition-colors">
                      +91 78712 07631
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#ECC46A] shrink-0 mt-0.5" />
                  <span className="text-[12.5px] leading-[1.48] text-[#E8DDF1]">
                    Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, 628008
                  </span>
                </div>
              </div>

              {/* 2x2 Luxury Gold-Bordered Payment Badges Grid */}
              <div className="grid grid-cols-2 gap-2 pt-3 max-w-[205px]">
                {/* UPI Badge */}
                <div className="h-8 rounded-[6px] bg-[#280220]/90 border border-[#DFB24D]/85 shadow-[inset_0_1px_1px_rgba(255,240,184,0.2),0_3px_8px_rgba(0,0,0,0.3)] flex items-center justify-center gap-1 px-2">
                  <span className="italic font-extrabold text-[12px] tracking-wider text-white">UPI</span>
                  <svg viewBox="0 0 14 14" fill="none" className="w-3 h-3 shrink-0" aria-hidden="true">
                    <path d="M2 2L7.5 7L2 12V2Z" fill="#F47920" />
                    <path d="M6.5 2L12 7L6.5 12V2Z" fill="#0F9D58" />
                  </svg>
                </div>

                {/* VISA Badge */}
                <div className="h-8 rounded-[6px] bg-[#280220]/90 border border-[#DFB24D]/85 shadow-[inset_0_1px_1px_rgba(255,240,184,0.2),0_3px_8px_rgba(0,0,0,0.3)] flex items-center justify-center px-2">
                  <span className="italic font-extrabold text-[12.5px] tracking-[0.08em] text-white">VISA</span>
                </div>

                {/* Mastercard Badge */}
                <div
                  className="h-8 rounded-[6px] bg-[#280220]/90 border border-[#DFB24D]/85 shadow-[inset_0_1px_1px_rgba(255,240,184,0.2),0_3px_8px_rgba(0,0,0,0.3)] flex items-center justify-center px-2"
                  aria-label="Mastercard"
                >
                  <svg viewBox="0 0 36 22" fill="none" className="w-8 h-5" aria-hidden="true">
                    <circle cx="13" cy="11" r="8" fill="#EB001B" />
                    <circle cx="23" cy="11" r="8" fill="#F79E1B" fillOpacity="0.9" />
                  </svg>
                </div>

                {/* RuPay Badge */}
                <div className="h-8 rounded-[6px] bg-[#280220]/90 border border-[#DFB24D]/85 shadow-[inset_0_1px_1px_rgba(255,240,184,0.2),0_3px_8px_rgba(0,0,0,0.3)] flex items-center justify-center gap-0.5 px-2">
                  <span className="italic font-bold text-[11.5px] tracking-tight text-white">RuPay</span>
                  <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5 shrink-0" aria-hidden="true">
                    <path d="M1.5 1.5L6.5 6L1.5 10.5V1.5Z" fill="#F47920" />
                    <path d="M5.5 1.5L10.5 6L5.5 10.5V1.5Z" fill="#0F9D58" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Gleaming 24K Gold Horizontal Divider */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8801C] via-[#FFF0B5] to-[#B8801C]" />

      {/* Bottom Copyright Bar */}
      <div className="bg-[#28001F] py-4">
        <div className="max-w-[1360px] mx-auto px-6 xl:px-10 flex items-center justify-between gap-4 text-[12.5px] text-[#E2D6EC]">
          <p className="whitespace-nowrap">
            © 2026 <span className="font-bold text-[#F3CF7B]">NALMARA FASHION</span>. All rights reserved.
          </p>

          <div className="flex items-center justify-center gap-2.5 flex-1 max-w-[300px]">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFB24D]/75 to-[#EBC46B]" />
            <span className="w-1 h-1 rounded-full bg-[#F1CD79] shrink-0" />
            <FooterLotusIcon className="w-8 h-5 shrink-0" />
            <span className="w-1 h-1 rounded-full bg-[#F1CD79] shrink-0" />
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#DFB24D]/75 to-[#EBC46B]" />
          </div>

          <div className="flex items-center gap-3.5 whitespace-nowrap">
            <Link href="/privacy" className="hover:text-[#FCE79D] transition-colors">
              Privacy
            </Link>
            <span className="text-[#9E7BA5]">|</span>
            <Link href="/terms" className="hover:text-[#FCE79D] transition-colors">
              Terms
            </Link>
            <span className="text-[#9E7BA5]">|</span>
            <span className="inline-flex items-center gap-1.5 text-[#F4D27E] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#ECC46A]" />
              Shop with Confidence
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
