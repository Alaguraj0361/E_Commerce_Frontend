'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  Gem,
  CheckCircle2,
  MessageCircle,
  Scissors,
  Truck,
  Award,
  MapPin,
  Clock,
} from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { NalmaraEmblem } from '@/components/ui/BrandLogo';

const ABOUT_METRICS = [
  {
    value: '500+',
    label: 'Happy Tamil Nadu Families',
    sub: 'Repeat Bridal & Festive Patrons',
    Icon: Sparkles,
  },
  {
    value: '15+',
    label: 'Bespoke Stitching Services',
    sub: 'Blouses, Gowns & Kids Couture',
    Icon: Scissors,
  },
  {
    value: '2–5 Days',
    label: 'Express Gift-Box Dispatch',
    sub: 'Tracked Insured Delivery',
    Icon: Truck,
  },
  {
    value: '5.0 ★',
    label: 'Verified Boutique Rating',
    sub: 'Loved for Fit & Fabric Purity',
    Icon: Award,
  },
];

const CRAFT_JOURNEY_STEPS = [
  {
    step: '01',
    tag: 'Loom Selection',
    title: 'Direct Weaver Partnerships',
    description:
      'We partner directly with heritage weaving families across Tamil Nadu to hand-select authentic saree collections without middlemen.',
    highlight: 'Honest Weaver-Direct Pricing',
  },
  {
    step: '02',
    tag: 'Quality Assurance',
    title: '5-Point Hand Inspection',
    description:
      'Every saree and fabric undergoes a careful daylight inspection for zari alignment, weave density, color fastness, and full 6.3m length.',
    highlight: 'Zero Defect Guarantee',
  },
  {
    step: '03',
    tag: 'Bespoke Tailoring',
    title: 'Master Aari & Fit Atelier',
    description:
      'Our in-house Thoothukudi studio crafts custom bridal Aari blouses, princess-cut saree blouses, kids pattu pavadai, and lehengas to your measurements.',
    highlight: 'Pure Mulmul Cotton Lining',
  },
  {
    step: '04',
    tag: 'Careful Dispatch',
    title: 'Signature Gift Box Delivery',
    description:
      'Folded in protective butter paper inside our signature gift box and dispatched with tracking across Tamil Nadu in 2–5 business days.',
    highlight: '2–5 Days Express Shipping',
  },
];

const SIGNATURE_ATELIER_PILLARS = [
  {
    title: 'Signature Saree Collections',
    subtitle: 'Rich Zari Borders, Soft Silks & Festive Drapes',
    image: '/images/nalmara/hd/signature_saree_collections_hd.jpg',
    href: '/shop',
    cta: 'Explore Sarees',
    tag: 'Ready to Wear',
  },
  {
    title: 'Bridal Aari & Blouse Stitching',
    subtitle: 'Hand Zardozi, Cutwork & Princess Fit',
    image: '/images/nalmara/hd/stitching_blouse_hd.jpg',
    href: '/stitching-services/bridal-designer-blouses',
    cta: 'Book Bridal Blouse',
    tag: 'Bespoke Atelier',
  },
  {
    title: 'Pattu Pavadai & Kids Couture',
    subtitle: 'Traditional Box-Pleat Pavadai & Birthday Gowns',
    image: '/images/nalmara/hd/cat_kidswear_hd.jpg',
    href: '/stitching-services/pavadai-sattai-pattu-pavadai',
    cta: 'Customize Kids Wear',
    tag: 'Kids Heritage',
  },
  {
    title: 'Lehenga Choli & Half Sarees',
    subtitle: '16-Kali Bridal Flare & Pre-Pleated Dhavani Sets',
    image: '/images/nalmara/hd/cat_lehengas_hd.jpg',
    href: '/stitching-services/lehenga-choli-half-saree',
    cta: 'Customize Lehenga',
    tag: 'Festive Couture',
  },
];

function CrownSectionHeader({
  eyebrow,
  titleLead,
  titleAccent,
  subtitle,
}: {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-5 sm:mb-12">
      <div className="hidden sm:flex items-center justify-center gap-3 w-full max-w-[260px] mb-2">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D8B460] to-[#C89428]" />
        <NalmaraEmblem className="w-6 h-6 shrink-0" />
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D8B460] to-[#C89428]" />
      </div>
      <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-white border border-[#E2BF71] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#720156] shadow-2xs">
        <span className="w-1.5 h-1.5 rotate-45 bg-[#C89428]" />
        <span>{eyebrow}</span>
      </span>
      <h2 className="font-serif text-[22px] sm:text-4xl lg:text-[44px] font-bold tracking-[-0.015em] text-[#4A0D3F] leading-[1.12] mt-1.5 sm:mt-3">
        {titleLead}{' '}
        <span className="italic font-semibold text-[#5E0E4F]">{titleAccent}</span>
      </h2>
      {subtitle && (
        <p className="font-serif italic text-xs sm:text-base text-[#5B4152] mt-1 sm:mt-2 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div
      className="relative min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* Ambient Royal Golden Bokeh Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-40 -right-24 w-96 h-96 rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(244,218,162,0.55) 0%, rgba(164,45,134,0.06) 60%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-44 -left-24 w-96 h-96 rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(244,218,162,0.5) 0%, rgba(164,45,134,0.06) 60%, transparent 100%)',
        }}
      />

      {/* Subtle Corner Gold Filigree Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute top-[430px] right-0 z-0 w-36 lg:w-44 opacity-65"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_gold_filigree_bl.png"
          alt=""
          className="w-full h-auto object-contain scale-x-[-1] scale-y-[-1]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-0 left-0 z-0 w-36 lg:w-44 opacity-65"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_gold_filigree_bl.png"
          alt=""
          className="w-full h-auto object-contain"
        />
      </div>

      <InnerPageBanner
        title="Our"
        titleHighlight="Heritage"
        badge="ABOUT US • THOOTHUKUDI, TAMIL NADU"
        image="/images/nalmara/hd/festive_panoramic_master.jpg"
        subtitle="Born in Thoothukudi, NALMARA FASHION curates authentic saree collections, soft silks, cotton sarees, and bespoke Aari tailoring at honest boutique prices."
        breadcrumb={[{ label: 'About Us' }]}
      />

      {/* Floating Luxury Metrics Ribbon */}
      <section className="relative z-20 -mt-8 sm:-mt-10 px-4 sm:px-6 lg:px-8 pb-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 text-center">
          {ABOUT_METRICS.map((stat) => {
            const Icon = stat.Icon;
            return (
              <div
                key={stat.label}
                className="atelier-card-sheen bg-white/95 backdrop-blur-sm rounded-[22px] border-[1.5px] border-[#E2BF71] p-4 sm:p-6 shadow-[0_18px_42px_-10px_rgba(92,4,68,0.16)] flex flex-col items-center"
              >
                <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FCE8A8] flex items-center justify-center mb-2.5 shadow-sm">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#4A0D3F] block leading-none">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#2B1726] block mt-1.5">
                  {stat.label}
                </span>
                <span className="text-[11px] text-[#6B4A60] block mt-0.5">{stat.sub}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Story Section — Royal Heritage Showcase */}
      <section className="relative z-10 py-12 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Ambient royal glow backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#E7C065]/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 w-[480px] h-[480px] rounded-full bg-[#720156]/10 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center lg:items-stretch">
          {/* LEFT: Modern Bento Storefront Showcase */}
          <div className="lg:col-span-6 relative flex flex-col gap-4">
            {/* Main storefront card — tall portrait frame to showcase full signboard & illuminated window display */}
            <div className="group relative rounded-[28px] p-[1.5px] bg-gradient-to-br from-[#F6D782] via-[#E2BF71]/60 to-[#720156]/50 shadow-[0_30px_60px_-24px_rgba(74,2,56,0.45)]">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] rounded-[26.5px] overflow-hidden bg-[#18071E]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/nalmara/nalmara_shop_front.jpg"
                  alt="Nalmara Fashion Boutique storefront in Thoothukudi"
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]"
                />
                {/* Glossy sheen sweep on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] ease-out"
                />
                {/* Glass chip */}
                <span className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/70 text-[#4A0D3F] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] shadow-sm">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
                    <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                  </span>
                  Our Boutique • Now Open
                </span>
              </div>

              {/* Rotating royal seal */}
              <div className="absolute -top-5 -right-3 sm:-top-6 sm:-right-5 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#5C0444] to-[#2B0021] border-[1.5px] border-[#E7C065] shadow-[0_14px_30px_-8px_rgba(43,0,33,0.55)] flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full animate-spin"
                  style={{ animationDuration: '24s' }}
                  aria-hidden="true"
                >
                  <defs>
                    <path id="nalmara-seal-path" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                  </defs>
                  <text fill="#F6D782" fontSize="8.4" fontWeight="700" letterSpacing="2.2">
                    <textPath href="#nalmara-seal-path">NALMARA FASHION • BOUTIQUE • THOOTHUKUDI •</textPath>
                  </text>
                </svg>
                <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-b from-[#FFF1C4] to-[#D4A03C] flex items-center justify-center shadow-inner">
                  <Gem className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A0238]" />
                </span>
              </div>
            </div>

            {/* Bento info tiles — fill remaining height beside the story */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:flex-1 auto-rows-fr">
              {/* Portrait tile — spans two rows */}
              <div className="group row-span-2 relative overflow-hidden rounded-[22px] p-[1.5px] bg-gradient-to-b from-[#F6D782] via-[#E2BF71]/60 to-[#720156]/50 shadow-[0_16px_34px_-14px_rgba(74,2,56,0.5)]">
                <div className="relative h-full min-h-[260px] rounded-[20.5px] overflow-hidden bg-[#2B0021]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/nalmara/hd/nalmara_curator_saree.jpg"
                    alt="Nalmara Fashion team presenting a purple silk saree with gold elephant border"
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#2B0021]/85 via-[#2B0021]/40 to-transparent" />
                  <div className="absolute left-3 right-3 bottom-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E7C065] text-[#3D0231] text-[9px] font-extrabold uppercase tracking-[0.16em]">
                      <Sparkles className="w-2.5 h-2.5" />
                      Hand-Picked
                    </span>
                    <span className="block mt-1.5 font-serif text-sm sm:text-base font-bold leading-tight text-white">
                      Every saree personally curated
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/contact"
                className="group relative overflow-hidden rounded-[22px] p-4 sm:p-5 bg-gradient-to-br from-[#5C0444] via-[#720156] to-[#2B0021] text-[#FCE8A8] border border-[#E7C065]/60 shadow-[0_16px_34px_-14px_rgba(74,2,56,0.5)] flex flex-col justify-between gap-3 hover:-translate-y-0.5 transition-transform"
              >
                <span aria-hidden="true" className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#E7C065]/15 blur-2xl" />
                <span className="relative w-9 h-9 rounded-xl bg-white/10 border border-[#E7C065]/50 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-[#F6D782]" />
                </span>
                <span className="relative">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E7C065]">Visit Us</span>
                  <span className="block font-serif text-base sm:text-lg font-bold leading-tight text-white">Thoothukudi, Tamil Nadu</span>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#FCE8A8]/90 group-hover:gap-2 transition-all">
                    Get directions <ArrowRight className="w-3 h-3" />
                  </span>
                </span>
              </Link>

              <div className="relative overflow-hidden rounded-[22px] p-4 sm:p-5 bg-white/90 backdrop-blur-sm border border-[#E2BF71] shadow-[0_16px_34px_-16px_rgba(92,4,68,0.3)] flex flex-col justify-between gap-3">
                <span className="w-9 h-9 rounded-xl bg-[#FAF3E6] border border-[#E2BF71] flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#720156]" />
                </span>
                <span>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B6D1B]">Open Daily</span>
                  <span className="block font-serif text-base sm:text-lg font-bold leading-tight text-[#3D0231]">9:30 AM – 10 PM</span>
                  <span className="block mt-1 text-[11px] text-[#7A5A6E]">Monday – Sunday</span>
                </span>
              </div>

              <div className="col-span-2 relative overflow-hidden rounded-[22px] p-4 sm:p-5 bg-gradient-to-r from-[#FFF8E7] via-white to-[#FAF0F6] border border-[#E2BF71] shadow-[0_16px_34px_-16px_rgba(92,4,68,0.3)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7B0A60] to-[#3D0231] border border-[#E7C065] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4 text-[#FCE8A8]" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#9B6D1B]">Call / WhatsApp</span>
                    <span className="block text-xs text-[#7A5A6E]">We reply quickly during shop hours</span>
                  </span>
                </span>
                <span className="flex flex-wrap gap-2">
                  <a
                    href="tel:+916383163609"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2BF71] text-[11px] sm:text-xs font-bold text-[#4A0D3F] hover:bg-[#FAF3E6] transition-colors"
                  >
                    <Scissors className="w-3.5 h-3.5 text-[#C89428]" />
                    Stitching: 63831 63609
                  </a>
                  <a
                    href="tel:+917871207631"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E2BF71] text-[11px] sm:text-xs font-bold text-[#4A0D3F] hover:bg-[#FAF3E6] transition-colors"
                  >
                    <Gem className="w-3.5 h-3.5 text-[#C89428]" />
                    Sarees: 78712 07631
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Royal Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#C89428]" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-[#9B6D1B]">
                  From Thoothukudi to All of Tamil Nadu
                </span>
                <span className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#C89428]" />
              </div>
              <h2 className="font-serif text-[26px] sm:text-4xl lg:text-[46px] font-bold tracking-[-0.02em] text-[#3D0231] leading-[1.1] mt-3">
                Where South Indian Loom Tradition Meets{' '}
                <span className="italic font-semibold bg-gradient-to-r from-[#720156] via-[#A8781F] to-[#C8942D] bg-clip-text text-transparent">
                  Bespoke Couture
                </span>
              </h2>

              {/* Lotus ornamental divider */}
              <div className="flex items-center gap-2.5 mt-4" aria-hidden="true">
                <span className="h-[1.5px] w-16 bg-gradient-to-r from-[#C89428] to-[#E7C065]/40" />
                <svg viewBox="0 0 40 26" fill="none" className="w-7 h-5 shrink-0">
                  <path d="M20 2C22.8 8.2 22.8 14.5 20 19.5C17.2 14.5 17.2 8.2 20 2Z" fill="#C89428" />
                  <path d="M18.2 19C12.2 14.6 9.5 8.8 11.4 5.2C14.8 7.5 17.2 12.6 18.2 19Z" fill="#E2BF71" />
                  <path d="M21.8 19C27.8 14.6 30.5 8.8 28.6 5.2C25.2 7.5 22.8 12.6 21.8 19Z" fill="#E2BF71" />
                </svg>
                <span className="h-[1.5px] w-16 bg-gradient-to-l from-[#C89428] to-[#E7C065]/40" />
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#4A3243] leading-relaxed first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[#720156] first-letter:float-left first-letter:mr-2 first-letter:leading-[0.85] first-letter:mt-1">
              At <strong className="text-[#4A0D3F]">NALMARA FASHION</strong> in Thoothukudi, we began with a clear belief: every woman and child deserves authentic, showroom-grade silk sarees and custom-fitted traditional wear for weddings and family celebrations without inflated showroom markups.
            </p>

            <p className="text-sm sm:text-base text-[#4A3243] leading-relaxed">
              We partner directly with heritage weaving families across Tamil Nadu for our saree collections, paired with our own in-house Master Tailoring &amp; Aari Embroidery studio so every outfit arrives ready to wear with an effortless fit.
            </p>

            {/* Royal quote card */}
            <blockquote className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#3D0231] via-[#5C0444] to-[#2B0021] text-[#FCE8A8] p-5 sm:p-7 pl-6 sm:pl-9 border border-[#E7C065]/70 shadow-[0_20px_44px_-12px_rgba(74,2,56,0.38)]">
              <span aria-hidden="true" className="absolute left-0 top-5 bottom-5 w-[3px] rounded-r-full bg-gradient-to-b from-[#FFF1C4] via-[#D4A03C] to-[#8A5A10]" />
              <span aria-hidden="true" className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#E7C065]/10 blur-2xl" />
              <div className="relative z-10 flex items-start gap-3.5">
                <span className="hidden sm:flex w-10 h-10 shrink-0 rounded-full bg-gradient-to-b from-[#FFF1C4] to-[#D4A03C] items-center justify-center font-serif text-2xl font-bold text-[#4A0238] leading-none pt-2">
                  &ldquo;
                </span>
                <div>
                  <p className="font-serif italic text-base sm:text-lg leading-relaxed">
                    Every saree we fold and every blouse we stitch is inspected as if it were for our own family celebration. Your design, our craft.
                  </p>
                  <footer className="mt-3 text-[10.5px] sm:text-xs font-sans font-bold uppercase tracking-[0.2em] text-[#E7C065]">
                    — Nalmara Fashion Atelier, Thoothukudi
                  </footer>
                </div>
              </div>
            </blockquote>

            {/* Signature promise tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { Icon: Gem, title: 'Full 6.3m Sarees', sub: 'With matching blouse piece' },
                { Icon: HeartHandshake, title: 'Weaver-Direct Prices', sub: 'Zero middlemen markups' },
                { Icon: Scissors, title: '15+ Stitching Services', sub: 'Blouses, gowns & kids couture' },
                { Icon: MessageCircle, title: 'Live WhatsApp Video', sub: 'See sarees before you buy' },
              ].map(({ Icon, title, sub }) => (
                <div
                  key={title}
                  className="group flex items-center gap-3 p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E2BF71]/80 shadow-[0_8px_22px_-12px_rgba(92,4,68,0.25)] hover:-translate-y-0.5 hover:border-[#C8942D] hover:shadow-[0_16px_30px_-12px_rgba(92,4,68,0.32)] transition-all duration-300"
                >
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#7B0A60] to-[#3D0231] border border-[#E7C065] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <Icon className="w-[18px] h-[18px] text-[#FCE8A8]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs sm:text-sm font-bold text-[#2B1726]">{title}</span>
                    <span className="block text-[10.5px] sm:text-[11px] text-[#7A5A6E]">{sub}</span>
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link
                href="/shop"
                className="royal-btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#720156] to-[#3D0231] text-[#FCE8A8] text-xs sm:text-sm font-bold uppercase tracking-[0.14em] border border-[#E7C065] shadow-[0_12px_28px_-10px_rgba(74,2,56,0.55)] hover:scale-[1.02] transition-transform"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#4A0D3F] text-xs sm:text-sm font-bold uppercase tracking-[0.14em] border-[1.5px] border-[#E2BF71] hover:bg-[#FAF3E6] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#C89428]" />
                <span>Visit Our Boutique</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Journey Timeline */}
      <section className="relative z-10 py-14 sm:py-20 bg-white/65 border-y border-[#E6C574]/55 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <CrownSectionHeader
            eyebrow="The Art of Nalmara"
            titleLead="From Heritage Loom to"
            titleAccent="Your Wardrobe"
            subtitle="Every piece passes through four dedicated artisanal stages before reaching your doorstep."
          />

          <div className="relative">
            {/* Desktop Gold Connecting Thread */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#E2BF71]/30 via-[#D4A03C] to-[#E2BF71]/30 z-0"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CRAFT_JOURNEY_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="atelier-card-sheen bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] p-6 flex flex-col justify-between shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] card-royal-lift"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#FAF3E6] border border-[#E2BF71] text-[#720156] text-[11px] font-bold">
                        {item.tag}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FCE8A8] font-serif text-base font-bold flex items-center justify-center shadow-sm">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#4A0D3F] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A3243] leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[#E6C574]/45 flex items-center gap-2 text-xs font-bold text-[#720156]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C8942D] shrink-0" />
                    <span>{item.highlight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Collections & Custom Studios */}
      <section className="relative z-10 py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <CrownSectionHeader
          eyebrow="Signature Wings"
          titleLead="Curated Silks &"
          titleAccent="Custom Studios"
          subtitle="Discover timeless handloom drapes alongside our specialized bridal, ethnic, and kids stitching studios."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNATURE_ATELIER_PILLARS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="atelier-card-sheen group bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] overflow-hidden shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] card-royal-lift flex flex-col p-2"
            >
              <div className="relative h-60 bg-[#4A0D3F] rounded-[16px] overflow-hidden border border-[#E6C57B]/70">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2E0023]/55 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FCE8A8] text-[10px] font-bold shadow-sm">
                  {card.tag}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#4A0D3F] group-hover:text-[#720156] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A3243] mt-1 leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#720156]">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <Link
            href="/stitching-services"
            className="royal-btn-shine group/view inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-gradient-to-b from-[#7B0A60] via-[#5B0446] to-[#3A012C] hover:from-[#8F0D70] hover:to-[#4B0239] border-[1.5px] border-[#E7C065] text-white text-[13.5px] sm:text-sm font-sans font-semibold tracking-[0.01em] shadow-[0_10px_26px_-6px_rgba(114,1,86,0.28)] hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>Explore All Stitching Studios</span>
            <ArrowRight className="w-4 h-4 text-[#FCE8A8] group-hover/view:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Why Patrons Choose Nalmara */}
      <section id="why-nalmara" className="relative z-10 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <CrownSectionHeader
          eyebrow="Our Promise"
          titleLead="Why Patrons Choose"
          titleAccent="Nalmara"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Gem,
              title: 'Handpicked Loom Purity',
              desc: 'Verified silk sarees, festive drapes, pure cottons, and boutique weaves selected for all-day comfort.',
            },
            {
              icon: HeartHandshake,
              title: 'Honest Boutique Pricing',
              desc: 'Direct sourcing from Tamil Nadu weaving clusters means showroom quality at fair family prices.',
            },
            {
              icon: Sparkles,
              title: 'WhatsApp Video Shopping',
              desc: 'See the exact drape and zari border in natural daylight via live video preview.',
            },
            {
              icon: ShieldCheck,
              title: 'Gift Box & Alteration Care',
              desc: 'Every order arrives neatly boxed, and all stitched garments include generous inner seam margins.',
            },
          ].map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="atelier-card-sheen relative bg-white p-6 rounded-[22px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] card-royal-lift space-y-3 overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#720156] via-[#E7C065] to-[#720156]" />
                <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#4A0D3F]">{p.title}</h3>
                <p className="text-sm text-[#4A3243] leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Flagship Royal Finale CTA Card */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 lg:pb-32">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border-[1.5px] border-[#E7C065] shadow-[0_22px_50px_rgba(74,2,56,0.30)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full blur-3xl opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(246,216,132,0.65) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 max-w-2xl space-y-3 text-center lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FCE8A8]">
              Experience Nalmara Fashion
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
              Ready to Find Your Perfect Saree or Custom Ensemble?
            </h2>
            <p className="text-sm text-[#EFE1BD] leading-relaxed">
              Explore our online collections, book bespoke tailoring, or connect with our Thoothukudi team on WhatsApp at{' '}
              <strong className="text-[#FFF3CC]">+91 78712 07631</strong> (or{' '}
              <strong className="text-[#FFF3CC]">+91 63831 63609</strong> for custom stitching).
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#E7C065]/55 text-[11px] font-semibold text-[#FCE8A8]">
              <MapPin className="w-3.5 h-3.5 text-[#E7C065] shrink-0" />
              <span>3rd Mile, Near Bus Stop, Thoothukudi • Open Monday – Sunday, 9:30 AM – 10:00 PM</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/shop"
              className="royal-btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] hover:brightness-105 text-[#3D0231] border border-[#FFFDF8] font-bold text-xs sm:text-sm transition-all shadow-md"
            >
              <span>Shop Collections</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/917871207631?text=Hello%20NALMARA%20FASHION,%20I%20would%20like%20to%20explore%20your%20sarees%20and%20collections"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FCE8A8] border border-[#E7C065]/75 font-semibold text-xs sm:text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Stylist</span>
            </a>
            <Link
              href="/contact#boutique-map"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FCE8A8] border border-[#E7C065]/75 font-semibold text-xs sm:text-sm transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Visit Boutique</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
