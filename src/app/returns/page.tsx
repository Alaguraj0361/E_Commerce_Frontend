import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, MessageSquare, Phone, Sparkles } from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

export const metadata: Metadata = {
  title: 'Order & Quality Policy | NALMARA FASHION • Thoothukudi, Tamil Nadu',
  description:
    'Quality assurance and final-sale order policy at NALMARA FASHION, Thoothukudi. Live WhatsApp saree & dress inspection available before ordering.',
};

export default function OrderPolicyPage() {
  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Order &"
        titleHighlight="Quality Policy"
        badge="THOOTHUKUDI BOUTIQUE POLICY"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Every saree, gown, and stitched ensemble at NALMARA FASHION is thoroughly quality-checked before dispatch. Please note that we do not offer product returns or exchanges."
        breadcrumb={[{ label: 'Order Policy' }]}
      />

      <section className="py-12 sm:py-20 pb-24 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-6 sm:p-10 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#4A0D3F]">
                No Return &amp; No Exchange Policy
              </h2>
              <p className="text-xs text-[#9A7228] font-bold uppercase tracking-wider">
                All Sales Are Final
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-sm text-[#4A3243] leading-relaxed">
            <li className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#C8942D] shrink-0 mt-1" />
              <span>
                Every saree, kids wear gown, and custom-stitched outfit undergoes strict fabric, colour, and finishing inspection at our Thoothukudi boutique prior to packing.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#C8942D] shrink-0 mt-1" />
              <span>
                We do <strong>not</strong> offer product returns, exchanges, or refunds once an order is confirmed and dispatched.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#C8942D] shrink-0 mt-1" />
              <span>
                Want to see live natural-light photos, drape videos, or confirm exact sizing before placing your order? Message our Thoothukudi boutique team on WhatsApp anytime!
              </span>
            </li>
          </ul>

          <div className="pt-4 border-t border-[#E6C574]/45 flex flex-wrap items-center gap-3">
            <a
              href="https://wa.me/917871207631?text=Hello%20NALMARA%20FASHION,%20I%20would%20like%20to%20check%20product%20details%20before%20ordering."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065] text-xs font-bold uppercase tracking-wider shadow-md hover:brightness-110 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Before Ordering</span>
            </a>
            <a
              href="tel:+917871207631"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF3E6] text-[#4A0D3F] border border-[#E2BF71] text-xs font-bold hover:bg-[#F3E4C6] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#720156]" />
              <span>+91 78712 07631</span>
            </a>
            <Link
              href="/shop"
              className="ml-auto text-xs font-bold text-[#720156] hover:underline"
            >
              Continue Shopping →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
