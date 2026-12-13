"use client";

import Link from "next/link";
import { Scale, CheckCircle2, Sparkles, CreditCard, ShieldAlert, ArrowRight } from "lucide-react";
import { NalmaraEmblem } from "@/components/ui/BrandLogo";
import { InnerPageBanner } from "@/components/layout/InnerPageBanner";

const CLAUSES = [
  {
    icon: Sparkles,
    title: "1. Handloom Nature & Craftsmanship",
    body: "Every Nalmara saree and ensemble is authentically handwoven by master artisans. Subtle variations in weave texture, zari sheen, or motif alignment are natural hallmarks of genuine handloom artistry and are not considered manufacturing defects. Product colors may appear slightly different depending on calibrated screen lighting.",
  },
  {
    icon: CreditCard,
    title: "2. Pricing, Taxes & Order Acceptance",
    body: "All prices listed on Nalmara Fashion are in Indian Rupees (INR) and are inclusive of applicable GST unless stated otherwise. An order is formally accepted once our atelier verifies loom inventory and dispatches your piece. In the rare event of an inventory discrepancy on a single-edition drape, a full 100% refund is initiated immediately.",
  },
  {
    icon: CheckCircle2,
    title: "3. Custom Tailoring & Bespoke Alterations",
    body: "Orders requesting custom blouse stitching, pico/fall finishing, or bespoke bridal alterations are crafted specifically to your submitted measurements. Once tailoring has commenced, custom-fitted garments are non-returnable, though complimentary fitting adjustments remain available at our flagship studio.",
  },
  {
    icon: ShieldAlert,
    title: "4. Intellectual Property & Archive Imagery",
    body: "All textile designs, campaign photography, brand insignia, and editorial content on this platform are the exclusive intellectual property of Nalmara Fashion. Unauthorized reproduction or commercial redistribution is strictly prohibited.",
  },
];

export default function TermsOfServicePage() {
  return (
    <div
      className="min-h-screen text-[#2B1726]"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* 1. ROYAL HERO BANNER */}
      <InnerPageBanner
        title="Terms &"
        titleHighlight="Conditions"
        badge="ATELIER POLICIES • THOOTHUKUDI"
        image="/images/nalmara/category_grand_silk_desktop_bg.jpg"
        subtitle="Authentic handloom craftsmanship, transparent boutique pricing, custom tailoring guidelines, and ethical commerce promises from Nalmara Fashion, Thoothukudi."
        breadcrumb={[{ label: 'Terms & Conditions' }]}
      />

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16 pb-20 lg:pb-24 space-y-6">
        {CLAUSES.map((clause) => {
          const Icon = clause.icon;
          return (
            <div
              key={clause.title}
              className="atelier-card-sheen relative bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] p-6 md:p-8 shadow-[0_12px_30px_-6px_rgba(128,88,32,0.12)] transition-all overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-[1.5px] border-[#E7C065] flex items-center justify-center text-[#FFF3CC] shrink-0 shadow-md">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-lg md:text-xl font-serif font-bold text-[#4A0D3F]">
                    {clause.title}
                  </h2>
                </div>
                <p className="text-sm text-[#351B2E] leading-relaxed pl-1">
                  {clause.body}
                </p>
              </div>
            </div>
          );
        })}

        <div className="relative bg-gradient-to-r from-[#4D013A] via-[#680651] to-[#3B012C] text-white rounded-[24px] border-[1.5px] border-[#E7C065] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_20px_50px_rgba(74,2,56,0.28)]">
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FCE8A8]">
              Need Clarification?
            </p>
            <p className="text-sm text-[#EFE1BD] font-medium">
              Review our{' '}
              <Link
                href="/returns"
                className="underline font-bold text-white hover:text-[#FCE8A8]"
              >
                Returns &amp; Exchange Policy
              </Link>{' '}
              or{' '}
              <Link
                href="/shipping"
                className="underline font-bold text-white hover:text-[#FCE8A8]"
              >
                Shipping Guidelines
              </Link>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] border border-[#FFF4C4] text-[#2B0021] text-xs font-extrabold uppercase tracking-[0.18em] hover:brightness-105 transition-all shrink-0 shadow-md"
          >
            <span>Speak With Concierge</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
