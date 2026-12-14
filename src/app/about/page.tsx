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
    image: '/images/nalmara/hd/prod_designer_saree_hd.jpg',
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

      {/* Editorial Story Section */}
      <section className="relative z-10 py-12 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Portrait Frame with Overlapping Atelier Inset */}
          <div className="lg:col-span-5 relative pb-6 sm:pb-10 sm:pr-6">
            <div className="atelier-card-sheen relative aspect-[4/5] rounded-[26px] overflow-hidden border-[1.5px] border-[#E2BF71] p-2 bg-white shadow-[0_24px_56px_-12px_rgba(92,4,68,0.20)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nalmara/hd/prod_designer_saree_hd.jpg"
                alt="Nalmara Fashion Silk Heritage"
                className="w-full h-full object-cover object-top rounded-[20px]"
              />
              <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDF8]/92 backdrop-blur-md border border-[#E5C682] text-[#4A0D3F] text-[10.5px] font-bold uppercase tracking-[0.14em] shadow-sm">
                <Sparkles className="w-3 h-3 text-[#C89428]" />
                <span>Thoothukudi Couture Atelier</span>
              </div>
            </div>

            {/* Overlapping Secondary Couture Inset Card */}
            <div className="hidden sm:block absolute -bottom-1 right-0 w-36 md:w-44 aspect-[4/5] rounded-[20px] p-1.5 bg-white border-[1.5px] border-[#E2BF71] shadow-[0_18px_36px_-8px_rgba(74,2,56,0.28)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nalmara/stitching_card_blouse.jpg"
                alt="Bespoke Aari Blouse Craft"
                className="w-full h-full object-cover object-top rounded-[15px]"
              />
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 px-2.5 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-white border border-[#E2BF71] text-[9.5px] sm:text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#720156] shadow-2xs">
                <span className="w-1.5 h-1.5 rotate-45 bg-[#C89428]" />
                <span>From Thoothukudi to All of Tamil Nadu</span>
              </span>
              <h2 className="font-serif text-[22px] sm:text-4xl lg:text-[44px] font-bold tracking-[-0.015em] text-[#4A0D3F] leading-[1.12] mt-2 sm:mt-3">
                Where South Indian Loom Tradition Meets{' '}
                <span className="italic font-semibold text-[#5E0E4F]">Bespoke Couture</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#4A3243] leading-relaxed">
              At <strong className="text-[#4A0D3F]">NALMARA FASHION</strong> in Thoothukudi, we began with a clear belief: every woman and child deserves authentic, showroom-grade silk sarees and custom-fitted traditional wear for weddings and family celebrations without inflated showroom markups.
            </p>

            <p className="text-sm sm:text-base text-[#4A3243] leading-relaxed">
              We partner directly with heritage weaving families across Tamil Nadu for our saree collections, paired with our own in-house Master Tailoring &amp; Aari Embroidery studio so every outfit arrives ready to wear with an effortless fit.
            </p>

            <blockquote className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] text-[#FCE8A8] p-6 sm:p-7 border-[1.5px] border-[#E7C065] shadow-[0_16px_38px_-8px_rgba(74,2,56,0.28)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-5 font-serif text-7xl text-[#E7C065]/20 leading-none select-none"
              >
                &ldquo;
              </span>
              <p className="relative z-10 font-serif italic text-base sm:text-lg leading-relaxed">
                &ldquo;Every saree we fold and every blouse we stitch is inspected as if it were for our own family celebration. Your design, our craft.&rdquo;
              </p>
              <footer className="relative z-10 mt-3 text-xs font-sans font-bold uppercase tracking-[0.18em] text-[#E7C065]">
                — Nalmara Fashion Atelier, Thoothukudi
              </footer>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                'Full 6.3m Sarees with Blouse Piece',
                'Direct Weaver Prices — Zero Middlemen',
                '15+ Bespoke Custom Stitching Services',
                'Live WhatsApp Video Saree Selection',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-[#E2BF71] shadow-xs"
                >
                  <span className="w-6 h-6 rounded-full bg-[#FAF0F6] border border-[#E5C47B]/75 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#720156]" />
                  </span>
                  <span className="text-xs sm:text-sm text-[#2B1726] font-semibold">{item}</span>
                </div>
              ))}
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
