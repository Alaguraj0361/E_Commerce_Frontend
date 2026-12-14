import React from 'react';
import Link from 'next/link';
import {
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Truck,
} from 'lucide-react';
import { NalmaraEmblem } from '@/components/ui/BrandLogo';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

export const metadata = {
  title: 'Return & Exchange Policy | NALMARA FASHION • Thoothukudi, Tamil Nadu',
  description:
    'Easy 7-Day Return & Exchange policy at NALMARA FASHION, Thoothukudi. Simple exchange process and fast customer support.',
};

export default function ReturnsPage() {
  const steps = [
    {
      step: '01',
      title: 'Message Us Within 7 Days',
      desc: 'Contact our WhatsApp support (6383163609) or go to My Orders within 7 days of receiving your parcel.',
    },
    {
      step: '02',
      title: 'Easy Doorstep Pickup',
      desc: 'We arrange courier pickup from your home or guide you on quick return shipping to our Thoothukudi store.',
    },
    {
      step: '03',
      title: 'Quick Quality Check',
      desc: 'Once received at our Thoothukudi shop, we verify that the saree/dress is unused with original tags intact.',
    },
    {
      step: '04',
      title: 'Fast Exchange or Refund',
      desc: 'We immediately ship your replacement saree/size or refund the full amount to your UPI or bank account.',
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
        title="Return &"
        titleHighlight="Exchange Policy"
        badge="EASY 7-DAY EXCHANGE • THOOTHUKUDI BOUTIQUE"
        image="/images/nalmara/category_pearl_silk_desktop_bg.jpg"
        subtitle="Your happiness matters most to us. If you need a different size or wish to exchange your saree or dress, our Thoothukudi team makes it simple and quick."
        breadcrumb={[{ label: 'Return & Exchange' }]}
      />

      {/* 2. THREE CORE GUARANTEES */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 -mt-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="atelier-card-sheen relative bg-white rounded-[22px] p-6 border-[1.5px] border-[#E2BF71] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.14)] flex items-start gap-4 overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-[1.5px] border-[#E7C065] flex items-center justify-center text-[#FFF3CC] shrink-0 shadow-md">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#4A0D3F]">7-Day Easy Exchange</h4>
              <p className="text-xs text-[#4A3243] mt-1 font-normal leading-relaxed">
                7 days from delivery date to request a size change, saree exchange, or return.
              </p>
            </div>
          </div>

          <div className="atelier-card-sheen relative bg-white rounded-[22px] p-6 border-[1.5px] border-[#E2BF71] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.14)] flex items-start gap-4 overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-[1.5px] border-[#E7C065] flex items-center justify-center text-[#FFF3CC] shrink-0 shadow-md">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#4A0D3F]">Easy Pickup Support</h4>
              <p className="text-xs text-[#4A3243] mt-1 font-normal leading-relaxed">
                Doorstep return pickup arranged across Tamil Nadu &amp; India.
              </p>
            </div>
          </div>

          <div className="atelier-card-sheen relative bg-white rounded-[22px] p-6 border-[1.5px] border-[#E2BF71] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.14)] flex items-start gap-4 overflow-hidden">
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-[1.5px] border-[#E7C065] flex items-center justify-center text-[#FFF3CC] shrink-0 shadow-md">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-base text-[#4A0D3F]">Quick UPI / Bank Refund</h4>
              <p className="text-xs text-[#4A3243] mt-1 font-normal leading-relaxed">
                Fast refund directly to your Google Pay, PhonePe, UPI, or bank card.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STEP BY STEP PROCESS */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-20 space-y-6 sm:space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-1 sm:space-y-2">
          <span className="inline-block px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full bg-white border-[1.5px] border-[#DFB658] text-[#5B0847] text-[9.5px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.2em]">
            HOW IT WORKS
          </span>
          <h2 className="font-serif text-[22px] sm:text-4xl lg:text-[48px] text-[#4A0D3F] font-bold leading-tight">
            4 Simple Steps to{' '}
            <span className="italic font-semibold text-[#5E0E4F]">
              Exchange or Return
            </span>
          </h2>
          <p className="font-serif italic text-xs sm:text-base text-[#2E1420] font-medium">
            Simple, clear, and worry-free shopping for your whole family.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="atelier-card-sheen bg-white rounded-[22px] p-6 border-[1.5px] border-[#E2BF71] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.12)] space-y-3 relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FCE8A8] font-serif text-sm font-extrabold flex items-center justify-center shadow-sm">
                {item.step}
              </div>
              <h3 className="font-serif text-lg font-bold text-[#4A0D3F]">
                {item.title}
              </h3>
              <p className="text-xs text-[#4A3243] leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ELIGIBILITY CRITERIA & REFUND TIMELINES */}
      <section className="bg-white/65 border-t border-[#E6CA8A]/70 py-16 pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-[22px] bg-white border-[1.5px] border-[#E2BF71] shadow-subtle space-y-4">
              <div className="flex items-center gap-2 text-[#4A0D3F] font-serif font-bold text-lg">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <span>What Can Be Returned / Exchanged</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#351B2E] leading-relaxed font-normal">
                <li>• Sarees, salwar suits, kurtis, lehengas, and kids wear in unused condition.</li>
                <li>• Items with original price tags, folding, and gift box intact.</li>
                <li>• Size exchanges for kurtis, salwars, or kids dresses.</li>
                <li>• Immediate replacement if any transit damage is shown in parcel opening video.</li>
              </ul>
            </div>

            <div className="p-6 rounded-[22px] bg-white border-[1.5px] border-[#E2BF71] shadow-subtle space-y-4">
              <div className="flex items-center gap-2 text-[#4A0D3F] font-serif font-bold text-lg">
                <AlertCircle className="w-5 h-5 text-[#720156]" />
                <span>Items That Cannot Be Returned</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#351B2E] leading-relaxed font-normal">
                <li>• Sarees where the blouse piece has been cut or stitched.</li>
                <li>• Custom-stitched blouses or dresses altered to your measurements.</li>
                <li>• Used, washed, or perfume-sprayed garments without tags.</li>
              </ul>
            </div>
          </div>

          {/* Refund Timelines Table */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#4A0D3F]">
              How Fast Will I Get My Refund?
            </h3>
            <div className="overflow-x-auto rounded-[20px] border-[1.5px] border-[#E2BF71] shadow-sm">
              <table className="w-full text-xs text-left">
                <thead className="bg-gradient-to-r from-[#4D013A] via-[#680651] to-[#3B012C] text-[#FCE8A8] uppercase tracking-wider font-extrabold">
                  <tr>
                    <th className="py-3.5 px-4">How You Paid</th>
                    <th className="py-3.5 px-4">How You Get Refund</th>
                    <th className="py-3.5 px-4">Time Taken</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6C574]/40 bg-white">
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-[#4A0D3F]">GPay / PhonePe / Paytm / UPI</td>
                    <td className="py-3.5 px-4 text-[#4A3243]">Same UPI Bank Account</td>
                    <td className="py-3.5 px-4 text-emerald-700 font-bold">Within 24 Hours</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-[#4A0D3F]">Debit / Credit Card / NetBanking</td>
                    <td className="py-3.5 px-4 text-[#4A3243]">Same Bank Account / Card</td>
                    <td className="py-3.5 px-4 text-[#4A3243]">3 – 5 Working Days</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-[#4A0D3F]">Cash on Delivery (COD)</td>
                    <td className="py-3.5 px-4 text-[#4A3243]">Sent to your GPay / PhonePe / Bank Account</td>
                    <td className="py-3.5 px-4 text-[#4A3243]">1 – 2 Working Days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Help Banner */}
          <div className="p-6 sm:p-8 rounded-[24px] bg-gradient-to-r from-[#4D013A] via-[#680651] to-[#3B012C] text-white flex flex-col sm:flex-row items-center justify-between gap-4 border-[1.5px] border-[#E7C065] shadow-[0_20px_50px_rgba(74,2,56,0.28)]">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FCE8A8]">
                Need Help With an Exchange or Return?
              </h4>
              <p className="text-xs sm:text-sm text-[#EFE1BD] font-normal">
                Message our Thoothukudi support team on WhatsApp (<strong className="text-white">6383163609 | 7871207631</strong>) for quick help.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/account/orders"
                className="px-5 py-2.5 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#2B0021] border border-[#FFF4C4] text-xs font-extrabold uppercase tracking-wider transition-all hover:brightness-105"
              >
                My Orders
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-full border-[1.5px] border-[#DFBE76] text-[#FCE8A8] hover:bg-white/10 text-xs font-extrabold uppercase tracking-wider transition-all"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
