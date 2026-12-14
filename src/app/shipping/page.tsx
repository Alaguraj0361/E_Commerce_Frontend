import React from 'react';
import Link from 'next/link';
import {
  Truck,
  ShieldCheck,
  Clock,
  Globe2,
  PackageCheck,
  Gift,
  HelpCircle,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { NalmaraEmblem } from '@/components/ui/BrandLogo';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

export const metadata = {
  title: 'Shipping & Delivery | NALMARA FASHION • Thoothukudi, Tamil Nadu',
  description:
    'Fast 2–5 day delivery across Thoothukudi, Tirunelveli, Madurai, Chennai, Coimbatore, and all of Tamil Nadu. Free shipping on orders above ₹2,999.',
};

export default function ShippingPage() {
  const deliveryTiers = [
    {
      title: 'Thoothukudi, Tirunelveli & South TN',
      time: '1 – 2 Business Days',
      coverage: 'Thoothukudi, Tirunelveli, Kovilpatti, Nagercoil, Madurai, Virudhunagar, Tenkasi, Ramanathapuram',
      charge: 'FREE on orders above ₹2,999 (Below ₹2,999: ₹99)',
      badge: 'Fast Local Delivery',
    },
    {
      title: 'All Over Tamil Nadu & Puducherry',
      time: '2 – 3 Business Days',
      coverage: 'Chennai, Coimbatore, Trichy, Salem, Erode, Tiruppur, Vellore, Thanjavur & all TN districts',
      charge: 'FREE on orders above ₹2,999 (Below ₹2,999: ₹99)',
      badge: 'Most Popular',
    },
    {
      title: 'South India & Rest of India',
      time: '3 – 5 Business Days',
      coverage: 'Bengaluru, Kerala, Andhra Pradesh, Telangana, Mumbai, Delhi & all Indian states',
      charge: 'FREE on orders above ₹2,999 (Below ₹2,999: ₹99)',
      badge: 'All-India Courier',
    },
    {
      title: 'Custom Stitching & Bulk Wedding Orders',
      time: '4 – 7 Business Days',
      coverage: 'Sarees with blouse stitching, fall/pico finishing, or family wedding bulk sets',
      charge: 'Dispatched with priority express courier',
      badge: 'Custom Ready',
    },
  ];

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
        title="Shipping &"
        titleHighlight="Delivery Info"
        badge="DISPATCHED FROM THOOTHUKUDI, TAMIL NADU"
        image="/images/nalmara/festive_banner_backdrop.jpg"
        subtitle="Every order is carefully checked, neatly packed in our gift box at our Thoothukudi store, and shipped fast to your home anywhere in Tamil Nadu and India."
        breadcrumb={[{ label: 'Shipping Policy' }]}
      />

      {/* 2. VALUE PROMISES HIGHLIGHT */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Gift,
              title: 'Free Shipping Above ₹2,999',
              desc: 'Free delivery across Tamil Nadu & India on orders over ₹2,999.',
            },
            {
              icon: ShieldCheck,
              title: '100% Safe Delivery',
              desc: 'Waterproof & tamper-proof packing so your saree reaches safely.',
            },
            {
              icon: PackageCheck,
              title: 'Neat Gift Box Packing',
              desc: 'Packed with care — ready for weddings, functions & gifting.',
            },
            {
              icon: Clock,
              title: 'WhatsApp Tracking Updates',
              desc: 'Get instant courier tracking details on your WhatsApp & SMS.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="atelier-card-sheen relative bg-white rounded-[20px] p-5 border-[1.5px] border-[#E2BF71] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.14)] flex items-start gap-4 overflow-hidden"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-[1.5px] border-[#E7C065] flex items-center justify-center text-[#FFF3CC] shrink-0 shadow-sm">
                <item.icon className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-sm text-[#4A0D3F]">{item.title}</h4>
                <p className="text-xs text-[#4A3243] leading-relaxed font-normal">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DELIVERY TIMELINES & TIERS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-20 space-y-6 sm:space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-1 sm:space-y-2">
          <span className="inline-block px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full bg-white border-[1.5px] border-[#DFB658] text-[#5B0847] text-[9.5px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.2em]">
            DELIVERY TIME
          </span>
          <h2 className="font-serif text-[22px] sm:text-4xl lg:text-[48px] text-[#4A0D3F] font-bold leading-tight">
            Delivery Time &amp;{' '}
            <span className="italic font-semibold text-[#5E0E4F]">
              Charges
            </span>
          </h2>
          <p className="font-serif italic text-xs sm:text-base text-[#2E1420] font-medium">
            All ready-stock sarees and dresses are packed and dispatched from our Thoothukudi store within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {deliveryTiers.map((tier, idx) => (
            <div
              key={idx}
              className="atelier-card-sheen relative bg-white rounded-[22px] p-6 sm:p-8 border-[1.5px] border-[#E2BF71] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.12)] space-y-4 overflow-hidden"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#E6C574]/50 pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065]">
                    {tier.badge}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#4A0D3F] mt-2">
                    {tier.title}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold text-[#720156] block">
                    {tier.time}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p className="text-[#4A3243]">
                  <strong className="text-[#4A0D3F]">Cities Covered:</strong> {tier.coverage}
                </p>
                <p className="text-[#4A3243]">
                  <strong className="text-[#4A0D3F]">Delivery Charge:</strong> {tier.charge}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. DETAILED POLICY INFORMATION CARDS */}
      <section className="bg-white/65 border-t border-[#E6CA8A]/70 py-16 pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D3F]">
              Simple Delivery <span className="italic font-semibold text-[#5E0E4F]">Guidelines</span>
            </h3>
            <p className="text-xs text-[#4A3243] font-normal">
              Everything you need to know about how your order reaches you.
            </p>
          </div>

          <div className="space-y-5 text-xs sm:text-sm text-[#351B2E] leading-relaxed font-normal">
            <div className="p-6 rounded-[22px] bg-white border-[1.5px] border-[#E2BF71] shadow-subtle space-y-2">
              <h4 className="font-serif font-bold text-base text-[#4A0D3F] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#720156]" />
                Trusted Courier Partners (ST Courier, Professional, BlueDart &amp; Delhivery)
              </h4>
              <p>
                We ship via Tamil Nadu&apos;s fastest and most reliable courier services (including ST Courier, Professional Couriers, BlueDart, and Delhivery). As soon as your parcel is shipped, we send your tracking number on WhatsApp and SMS, or you can check it anytime on our <Link href="/track-order" className="text-[#720156] font-bold hover:underline">Track Order</Link> page.
              </p>
            </div>

            <div className="p-6 rounded-[22px] bg-white border-[1.5px] border-[#E2BF71] shadow-subtle space-y-2">
              <h4 className="font-serif font-bold text-base text-[#4A0D3F] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#720156]" />
                Custom Stitching &amp; Fall/Pico Orders
              </h4>
              <p>
                If you choose custom blouse stitching or saree fall/pico work, please allow 2–3 extra days for neat tailoring before we ship your order.
              </p>
            </div>

            <div className="p-6 rounded-[22px] bg-white border-[1.5px] border-[#E2BF71] shadow-subtle space-y-2">
              <h4 className="font-serif font-bold text-base text-[#4A0D3F] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#720156]" />
                Need to Change Your Delivery Address?
              </h4>
              <p>
                If you made a mistake in your address or pincode, please call or WhatsApp our Thoothukudi store team immediately at <strong className="text-[#4A0D3F]">6383163609 | 7871207631</strong> before the parcel is dispatched.
              </p>
            </div>
          </div>

          {/* Urgent Delivery Callout */}
          <div className="p-6 sm:p-8 rounded-[24px] bg-gradient-to-r from-[#4D013A] via-[#680651] to-[#3B012C] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border-[1.5px] border-[#E7C065] shadow-[0_20px_50px_rgba(74,2,56,0.28)]">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FCE8A8]">
                Need Urgent Next-Day Delivery for a Function or Wedding?
              </h4>
              <p className="text-xs sm:text-sm text-[#EFE1BD] font-normal">
                Call or WhatsApp us at 6383163609 for priority same-day dispatch from Thoothukudi.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#2B0021] border border-[#FFF4C4] text-xs font-extrabold uppercase tracking-wider shrink-0 transition-all shadow-md inline-flex items-center gap-2 hover:brightness-105"
            >
              Contact Store <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
