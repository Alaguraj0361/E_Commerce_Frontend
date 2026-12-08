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
} from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

const CRAFT_JOURNEY_STEPS = [
  {
    step: '01',
    tag: 'Loom Selection',
    title: 'Direct Weaver Partnerships',
    description:
      'We partner directly with weaving families in Kanchipuram, Elampillai, Madurai, and Chettinad to hand-select authentic weaves without middlemen.',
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
    title: 'Kanchipuram & Bridal Silks',
    subtitle: 'Rich Korvai Borders & Temple Zari Weaves',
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

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FCFBFD] text-[#1E1326] overflow-x-hidden">
      <InnerPageBanner
        title="Our"
        titleHighlight="Heritage"
        badge="ABOUT US • THOOTHUKUDI, TAMIL NADU"
        image="/images/nalmara/hd/festive_panoramic_master.jpg"
        subtitle="Born in Thoothukudi, NALMARA FASHION curates authentic Kanchipuram pattu sarees, soft silks, Chettinad cottons, and bespoke Aari tailoring at honest boutique prices."
        breadcrumb={[{ label: 'About Us' }]}
      />

      {/* Metrics Bar */}
      <section className="bg-white border-b border-[#EFE8F4] py-8 sm:py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { value: '500+', label: 'Happy Tamil Nadu Families', sub: 'Repeat Bridal & Festive Patrons' },
            { value: '2–5 Days', label: 'Express Dispatch', sub: 'Packed in Signature Gift Box' },
            { value: '5.0 ★', label: 'Verified Boutique Rating', sub: 'Loved for Fit & Fabric Quality' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-2xl bg-[#F7F3FA] border border-[#EAE2F0]">
              <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#720156] block">
                {stat.value}
              </span>
              <span className="text-sm font-semibold text-[#1E1326] block mt-1">{stat.label}</span>
              <span className="text-xs text-[#685A75] block mt-0.5">{stat.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Story Section */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#EAE2F0] shadow-card bg-[#F7F3FA]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nalmara/hd/prod_designer_saree_hd.jpg"
                alt="Nalmara Fashion Silk Heritage"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A28142]">
                From Thoothukudi to All of Tamil Nadu
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1326] font-semibold leading-tight mt-2">
                Where South Indian Loom Tradition Meets{' '}
                <span className="italic font-normal text-[#720156]">Bespoke Couture</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#5B4E66] leading-relaxed">
              At <strong className="text-[#1E1326]">NALMARA FASHION</strong> in Thoothukudi, we began with a clear belief: every woman and child deserves authentic, showroom-grade silk sarees and custom-fitted traditional wear for weddings and family celebrations without inflated showroom markups.
            </p>

            <p className="text-sm sm:text-base text-[#5B4E66] leading-relaxed">
              We partner directly with heritage weaving families across Kanchipuram, Elampillai, Madurai, and Chettinad, paired with our own in-house Master Tailoring &amp; Aari Embroidery studio so every outfit arrives ready to wear with an effortless fit.
            </p>

            <blockquote className="rounded-2xl bg-[#580142] text-[#EFE1BD] p-6 border border-[#D6B676]/25">
              <p className="font-serif italic text-base leading-relaxed">
                &ldquo;Every saree we fold and every blouse we stitch is inspected as if it were for our own family celebration. Your design, our craft.&rdquo;
              </p>
              <footer className="mt-3 text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#D6B676]">
                — Nalmara Fashion Atelier, Thoothukudi
              </footer>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                'Full 6.3m Sarees with Blouse Piece',
                'Direct Weaver Prices — Zero Middlemen',
                '6 Dedicated Custom Stitching Studios',
                'Live WhatsApp Video Saree Selection',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-[#EAE2F0]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#720156] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#1E1326] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Craft Journey */}
      <section className="py-14 sm:py-20 bg-[#F7F3FA] border-y border-[#ECE4F3] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A28142]">
              The Art of Nalmara
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1326] mt-1.5">
              From Heritage Loom to Your Wardrobe
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CRAFT_JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-[#EAE2F0] p-6 flex flex-col justify-between shadow-subtle"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#F7F3FA] text-[#720156] text-[11px] font-semibold">
                      {item.tag}
                    </span>
                    <span className="font-serif text-2xl font-semibold text-[#D6B676]">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1E1326] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5B4E66] leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#F2ECF7] flex items-center gap-2 text-xs font-semibold text-[#720156]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A28142] shrink-0" />
                  <span>{item.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Collections */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A28142]">
              Signature Wings
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E1326] mt-1.5">
              Curated Silks &amp; Custom Studios
            </h2>
          </div>
          <Link
            href="/stitching-services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#720156] hover:underline"
          >
            <span>All 6 Stitching Studios</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNATURE_ATELIER_PILLARS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group bg-white rounded-2xl border border-[#EAE2F0] hover:border-[#D6B676] overflow-hidden shadow-subtle card-royal-lift flex flex-col"
            >
              <div className="relative h-56 bg-[#F7F3FA] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/92 text-[#720156] text-[10px] font-semibold">
                  {card.tag}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#1E1326] group-hover:text-[#720156] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B4E66] mt-1 leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#720156]">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Nalmara */}
      <section id="why-nalmara" className="pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Gem,
              title: 'Handpicked Loom Purity',
              desc: 'Verified soft silk, semi-Kanchipuram, pure cotton, and festive weaves selected for all-day comfort.',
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
                className="bg-white p-6 rounded-2xl border border-[#EAE2F0] shadow-subtle space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F7F3FA] border border-[#E5DBEE] text-[#720156] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#1E1326]">{p.title}</h3>
                <p className="text-sm text-[#5B4E66] leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clean CTA Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="rounded-3xl bg-[#580142] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#D6B676]/25">
          <div className="max-w-2xl space-y-3 text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B676]">
              Experience Nalmara Fashion
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold leading-tight">
              Ready to Find Your Perfect Saree or Custom Ensemble?
            </h2>
            <p className="text-sm text-[#D8CCE2] leading-relaxed">
              Explore our online collections, book bespoke tailoring, or connect with our Thoothukudi team on WhatsApp at{' '}
              <strong className="text-[#EFE1BD]">+91 63831 63609</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EFE1BD] hover:bg-[#F7EED7] text-[#580142] font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>Shop Collections</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://wa.me/916383163609?text=Hello%20NALMARA%20FASHION,%20I%20would%20like%20to%20explore%20your%20sarees%20and%20stitching%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[#F7EED7] border border-[#D6B676]/45 font-semibold text-xs sm:text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Stylist</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
