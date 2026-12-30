'use client';

import React, { useState } from 'react';
import {
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Gem,
  Heart,
  Loader2,
  Lock,
} from 'lucide-react';

/** Symmetrical 5-petal golden lotus emblem used on card crest & center divider. */
function RoyalLotusGold({ className = 'w-9 h-6' }: { className?: string }) {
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
      <path
        d="M12 22.2C16.8 23.8 23.2 23.8 28 22.2"
        stroke="#D4A646"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Boutique couture mannequin dress emblem flanked by golden scroll filigree. */
function CoutureDressEmblem() {
  return (
    <div className="relative flex items-center justify-center">
      <svg
        viewBox="0 0 110 86"
        fill="none"
        className="w-24 h-20 drop-shadow-[0_6px_14px_rgba(74,2,56,0.16)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="authDressPlum" x1="55" y1="8" x2="55" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#850E68" />
            <stop offset="55%" stopColor="#560442" />
            <stop offset="100%" stopColor="#38012A" />
          </linearGradient>
        </defs>
        {/* Left & Right Golden Filigree Swirls */}
        <path
          d="M36 62C22 62 18 52 24 45C29 40 36 45 33 50C31 53 26 52 26 48"
          stroke="#C79836"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M74 62C88 62 92 52 86 45C81 40 74 45 77 50C79 53 84 52 84 48"
          stroke="#C79836"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Mannequin Stand & Neck */}
        <path d="M51 11H59V17L55 21L51 17V11Z" fill="#560442" />
        <circle cx="55" cy="9" r="2.5" fill="#D8A742" />
        {/* Bodice */}
        <path
          d="M42 23C46 21 64 21 68 23L62 40H48L42 23Z"
          fill="url(#authDressPlum)"
        />
        {/* Golden Sash Waist */}
        <rect x="47" y="38.5" width="16" height="3.2" rx="1.5" fill="#E7C065" />
        {/* Flared Couture Gown Skirt */}
        <path
          d="M47 41.5H63C70 54 75 68 78 76C64 79 46 79 32 76C35 68 40 54 47 41.5Z"
          fill="url(#authDressPlum)"
        />
        {/* Subtle Gold Pleat Highlights */}
        <path d="M55 43V77" stroke="#E7C065" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M50 43L42 76" stroke="#E7C065" strokeOpacity="0.38" strokeWidth="1" />
        <path d="M60 43L68 76" stroke="#E7C065" strokeOpacity="0.38" strokeWidth="1" />
      </svg>
    </div>
  );
}

interface RoyalAuthLayoutProps {
  cardTitle: string;
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  children: React.ReactNode;
}

export function RoyalAuthLayout({
  cardTitle,
  headlineTop,
  headlineAccent,
  subtitle,
  children,
}: RoyalAuthLayoutProps) {
  return (
    <div
      className="relative min-h-[calc(100vh-80px)] w-full overflow-x-clip flex items-center py-8 lg:py-16 pb-24 lg:pb-36 text-[#2B1726]"
      style={{
        background:
          'radial-gradient(ellipse 85% 75% at 52% 45%, #FFFDF8 0%, #FAF0D7 56%, #F3E0B8 100%)',
      }}
    >
      {/* Ambient Warm Golden Boutique Bokeh Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        <span
          className="absolute -top-12 right-[18%] w-80 h-80 rounded-full blur-3xl opacity-70 animate-atelier-orb"
          style={{
            background:
              'radial-gradient(circle, rgba(255,250,234,0.95) 0%, rgba(235,198,120,0.28) 55%, transparent 100%)',
          }}
        />
        <span
          className="absolute bottom-24 left-[36%] w-72 h-72 rounded-full blur-3xl opacity-60 animate-atelier-orb"
          style={{
            background:
              'radial-gradient(circle, rgba(246,215,130,0.34) 0%, rgba(122,13,94,0.08) 62%, transparent 100%)',
            animationDelay: '2.5s',
          }}
        />
      </div>

      {/* Subtle Twinkling 4-Point 24K Gold Stars */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-[2]"
      >
        <svg viewBox="0 0 24 24" fill="none" className="absolute top-12 left-[42%] w-3.5 h-3.5 text-[#DFAF48] animate-atelier-twinkle">
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="absolute top-28 right-[10%] w-3 h-3 text-[#C8942D] animate-atelier-twinkle"
          style={{ animationDelay: '1.2s' }}
        >
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="hidden lg:block absolute bottom-36 left-[58%] w-2.5 h-2.5 text-[#DFAF48] animate-atelier-twinkle"
          style={{ animationDelay: '2.1s' }}
        >
          <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
        </svg>
      </div>

      {/* Left Desktop Warm-Lit Royal Purple Saree Portrait with Seamless Feather Blend */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute inset-y-0 left-0 w-[34%] xl:w-[35%] z-[1] overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/hd/auth_royal_saree_model.jpg"
          alt=""
          className="w-full h-full object-cover object-[center_14%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(250,240,215,0) 0%, rgba(250,240,215,0.08) 56%, rgba(250,240,215,0.82) 84%, #FAF0D7 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(243,224,184,0.92) 100%)',
          }}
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
          className="w-full h-auto object-contain scale-x-[-1] scale-y-[-1] drop-shadow-[0_6px_14px_rgba(74,13,63,0.18)]"
        />
      </div>

      {/* Main 3-Zone Editorial Container */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[27%_31%_42%] items-center gap-8 lg:gap-4 xl:gap-6">
          {/* Zone 1: Portrait Breathing Column on Desktop */}
          <div className="hidden lg:block" />

          {/* Zone 2: Brand Lockup & Welcome Editorial (Desktop Only) */}
          <div className="hidden lg:flex text-center flex-col items-center space-y-3.5 animate-royal-fade-up px-2">
            {/* Mobile / Tablet Gold-Rimmed Boutique Portrait Medallion */}
            <div className="lg:hidden w-20 h-20 rounded-full p-[2.5px] bg-gradient-to-br from-[#FCE79D] via-[#D8A33A] to-[#B07A18] shadow-[0_8px_20px_rgba(128,88,32,0.24)] mb-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#FAF0D7]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/nalmara/hd/auth_royal_saree_model.jpg"
                  alt="Nalmara Fashion Silk Saree"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="hidden lg:block">
              <CoutureDressEmblem />
            </div>

            <div className="space-y-1">
              <h2 className="font-serif text-4xl sm:text-[46px] xl:text-[52px] font-bold tracking-[-0.02em] leading-none text-[#4A0D3F]">
                Nalmara
                <sup className="text-[12px] font-sans font-bold tracking-normal ml-0.5 align-super">
                  ™
                </sup>
              </h2>
              <div className="flex items-center justify-center gap-3 pt-1">
                <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#B68938]" />
                <span className="text-[12px] font-sans font-semibold tracking-[0.34em] text-[#5B2E48] uppercase">
                  FASHION
                </span>
                <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#B68938]" />
              </div>
            </div>

            <div className="pt-1.5 space-y-1">
              <h1 className="font-serif italic text-[28px] sm:text-[34px] xl:text-[38px] leading-[1.12] text-[#4A0D3F] font-semibold">
                <span className="block">{headlineTop}</span>
                <span className="block text-[#5E0E4F]">{headlineAccent}</span>
              </h1>
              <p className="font-sans text-xs sm:text-[13.5px] font-medium text-[#3A1E30] max-w-[280px] mx-auto leading-relaxed pt-1">
                {subtitle}
              </p>
            </div>

            {/* Golden Lotus Divider */}
            <div className="flex items-center justify-center gap-2.5 w-full max-w-[220px] py-0.5">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#CFA042]" />
              <RoyalLotusGold className="w-7 h-5 shrink-0" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#CFA042]" />
            </div>

            {/* 3 Minimalist Feature Pillars */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-0.5 w-full max-w-[300px]">
              <div className="flex flex-col items-center gap-1.5 text-center">
                <span className="w-9 h-9 rounded-full bg-white/85 border border-[#DFBE76] flex items-center justify-center text-[#4A0D3F] shadow-2xs">
                  <Gem className="w-4 h-4 stroke-[1.75]" />
                </span>
                <span className="text-[11px] font-sans font-semibold text-[#3A1E30] leading-tight">
                  Exclusive Offers
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center">
                <span className="w-9 h-9 rounded-full bg-white/85 border border-[#DFBE76] flex items-center justify-center text-[#4A0D3F] shadow-2xs">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <path d="M12 6a2 2 0 1 1 2 2c0 1-2 1.5-2 2.5" />
                    <path d="M3 16l9-5.5L21 16a1.5 1.5 0 0 1-.8 2.8H3.8A1.5 1.5 0 0 1 3 16Z" />
                  </svg>
                </span>
                <span className="text-[11px] font-sans font-semibold text-[#3A1E30] leading-tight">
                  Latest Trends
                </span>
              </div>

              <div className="flex flex-col items-center gap-1.5 text-center">
                <span className="w-9 h-9 rounded-full bg-white/85 border border-[#DFBE76] flex items-center justify-center text-[#4A0D3F] shadow-2xs">
                  <Heart className="w-4 h-4 stroke-[1.75]" />
                </span>
                <span className="text-[11px] font-sans font-semibold text-[#3A1E30] leading-tight">
                  Fashion Inspiration
                </span>
              </div>
            </div>
          </div>

          {/* Zone 3: Museum-Grade Gold-Bordered Royal Auth Card */}
          <div className="w-full max-w-[500px] mx-auto lg:ml-auto">
            <div className="relative bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF8] to-[#FDF5E6] rounded-[28px] border-[1.8px] border-[#DFB968] shadow-[0_28px_68px_-14px_rgba(98,14,72,0.22),0_10px_28px_-10px_rgba(184,128,28,0.18)] px-5 sm:px-8 pt-0 pb-6">
              {/* Delicate Inner 24K Gold Hairline Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[7px] rounded-[22px] border border-[#E7C065]/30"
              />

              {/* Top Floating Golden Lotus Medallion Perched on Border */}
              <div
                aria-hidden="true"
                className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-b from-[#FFFDF8] to-[#F9EED7] border border-[#E2BF71] px-3 py-0.5 rounded-full flex items-center justify-center shadow-xs z-20"
              >
                <RoyalLotusGold className="w-7 h-4.5" />
              </div>

              {/* Hung Royal Plum Ribbon Title Tab */}
              <div className="relative mx-auto w-[78%] sm:w-[70%] rounded-b-[22px] bg-gradient-to-b from-[#7B0A60] via-[#580344] to-[#3B012D] border-x border-b border-[#E7C065]/75 px-5 pt-4.5 pt-4 pb-2.5 text-center shadow-[0_12px_24px_rgba(74,2,56,0.28)]">
                <div className="flex items-center justify-center gap-2">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#F6D782]/85 shrink-0" />
                  <h2 className="font-serif italic text-xl sm:text-[23px] font-semibold text-white tracking-wide">
                    {cardTitle}
                  </h2>
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#F6D782]/85 shrink-0" />
                </div>
              </div>

              {/* Card Body */}
              <div className="relative z-10 pt-5 space-y-4">
                {children}

                {/* Subtle Authenticity & SSL Note */}
                <div className="pt-2 flex items-center justify-center gap-1.5 text-[10.5px] font-medium text-[#7A556E]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C8942D]" />
                  <span>256-Bit SSL Encrypted • Thoothukudi Boutique</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AuthFieldProps {
  icon: React.ReactNode;
  label: string;
  id?: string;
  name?: string;
  autoComplete?: string;
  required?: boolean;
  optionalTag?: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  minLength?: number;
}

export function AuthField({
  icon,
  label,
  id,
  name,
  autoComplete,
  required,
  optionalTag,
  type = 'text',
  value,
  onChange,
  placeholder,
  minLength,
}: AuthFieldProps) {
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const fieldId = id || `auth-${slug}`;
  const fieldName = name || slug;
  const inferredAutoComplete =
    autoComplete ||
    (type === 'email'
      ? 'email'
      : type === 'tel'
        ? 'tel'
        : slug.includes('first')
          ? 'given-name'
          : slug.includes('last')
            ? 'family-name'
            : undefined);

  return (
    <div className="space-y-1.5">
      <label htmlFor={fieldId} className="block text-[11.5px] font-bold text-[#4A0D3F] pl-1">
        {label}
        {required && <span className="text-rose-600 ml-0.5">*</span>}
        {optionalTag && (
          <span className="text-[#7A556E] font-semibold ml-1">{optionalTag}</span>
        )}
      </label>

      <div className="flex items-center rounded-full border border-[#E5D5BA] bg-[#FFFDF9] pl-1.5 pr-4 py-1 focus-within:border-[#720156] focus-within:ring-[3px] focus-within:ring-[#DFB968]/35 focus-within:bg-white transition-all shadow-2xs">
        <span className="w-7 h-7 rounded-full bg-[#FAF0DC] border border-[#E7C988]/70 text-[#5E0E4F] flex items-center justify-center shrink-0 mr-2.5">
          {icon}
        </span>
        <input
          id={fieldId}
          name={fieldName}
          autoComplete={inferredAutoComplete}
          type={type}
          required={required}
          minLength={minLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent py-1.5 text-sm text-[#2B1726] placeholder:text-[#98898E] focus:outline-none"
        />
      </div>
    </div>
  );
}

interface AuthPasswordFieldProps {
  label: string;
  id?: string;
  name?: string;
  autoComplete?: string;
  required?: boolean;
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  minLength?: number;
  rightLabelSlot?: React.ReactNode;
}

export function AuthPasswordField({
  label,
  id,
  name,
  autoComplete,
  required = true,
  value,
  onChange,
  placeholder,
  minLength = 6,
  rightLabelSlot,
}: AuthPasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const fieldId = id || `auth-${slug}`;
  const fieldName = name || slug;
  const inferredAutoComplete =
    autoComplete ||
    (slug.includes('new') || slug.includes('confirm') ? 'new-password' : 'current-password');

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 px-1">
        <label htmlFor={fieldId} className="text-[11.5px] font-bold text-[#4A0D3F]">
          {label}
          {required && <span className="text-rose-600 ml-0.5">*</span>}
        </label>
        {rightLabelSlot}
      </div>

      <div className="flex items-center rounded-full border border-[#E5D5BA] bg-[#FFFDF9] pl-1.5 pr-3 py-1 focus-within:border-[#720156] focus-within:ring-[3px] focus-within:ring-[#DFB968]/35 focus-within:bg-white transition-all shadow-2xs">
        <span className="w-7 h-7 rounded-full bg-[#FAF0DC] border border-[#E7C988]/70 text-[#5E0E4F] flex items-center justify-center shrink-0 mr-2.5">
          <Lock className="w-3.5 h-3.5" />
        </span>
        <input
          id={fieldId}
          name={fieldName}
          autoComplete={inferredAutoComplete}
          type={visible ? 'text' : 'password'}
          required={required}
          minLength={minLength}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent py-1.5 text-sm text-[#2B1726] placeholder:text-[#98898E] focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="text-[#6B4A60] hover:text-[#4A0D3F] p-1.5 cursor-pointer shrink-0 transition-colors"
        >
          {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export function PasswordStrengthMeter({ password }: { password: string }) {
  const computeScore = (pwd: string): number => {
    if (!pwd) return 0;
    let score = 0;
    if (pwd.length >= 6) score += 2;
    if (pwd.length >= 8) score += 2;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[a-z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;
    return Math.min(8, score);
  };

  const score = computeScore(password);
  const label =
    score === 0
      ? 'Minimum 6 chars'
      : score <= 3
      ? 'Weak'
      : score <= 5
      ? 'Fair'
      : score <= 7
      ? 'Good'
      : 'Strong';

  const activeColor =
    score <= 3
      ? 'bg-rose-500'
      : score <= 5
      ? 'bg-amber-500'
      : 'bg-[#1D9A43]';

  return (
    <div className="flex items-center justify-between gap-3 pt-0.5 px-1">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#3A1E30] shrink-0">
        <ShieldCheck
          className={`w-3.5 h-3.5 ${
            score >= 6 ? 'text-[#1D9A43]' : score >= 4 ? 'text-amber-600' : 'text-[#7A556E]'
          }`}
        />
        <span>
          Password strength:{' '}
          <strong className={score >= 6 ? 'text-[#1D9A43]' : 'text-[#4A0D3F]'}>
            {label}
          </strong>
        </span>
      </div>

      <div className="flex items-center gap-1 flex-1 max-w-[190px]">
        {Array.from({ length: 8 }).map((_, idx) => (
          <span
            key={idx}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              idx < score ? activeColor : 'bg-[#E6DFD6]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

interface AuthSubmitButtonProps {
  icon: React.ReactNode;
  label: string;
  loadingLabel: string;
  isLoading: boolean;
}

export function AuthSubmitButton({
  icon,
  label,
  loadingLabel,
  isLoading,
}: AuthSubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="group/btn royal-btn-shine relative w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#4E023B] via-[#8B0D6D] to-[#9E0E7A] hover:brightness-110 text-white border border-[#E7C065]/75 shadow-[0_12px_26px_-4px_rgba(114,1,86,0.45),inset_0_1px_1px_rgba(255,255,255,0.22)] flex items-center justify-center gap-2 text-sm font-bold tracking-wide transition-all disabled:opacity-60 cursor-pointer active:scale-[0.99]"
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-[#FCE8A8]" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <>
          <span className="text-[#FCE8A8]">{icon}</span>
          <span>{label}</span>
          <span className="absolute right-2.5 w-7 h-7 rounded-full border border-white/55 bg-white/10 flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </>
      )}
    </button>
  );
}
