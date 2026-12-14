"use client";

import Link from "next/link";
import { XCircle, ArrowLeft, RefreshCcw, MessageCircle } from "lucide-react";
import { InnerPageBanner } from "@/components/layout/InnerPageBanner";

export default function CheckoutCancelPage() {
  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)",
      }}
    >
      <InnerPageBanner
        title="Payment"
        titleHighlight="Not Completed"
        badge="NALMARA FASHION • THOOTHUKUDI"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Your selected sarees and garments are still safely saved in your shopping bag."
        breadcrumb={[
          { label: "Checkout", href: "/checkout" },
          { label: "Cancelled" },
        ]}
      />

      <div className="max-w-lg mx-auto px-4 py-14 sm:py-20 pb-24 lg:pb-32">
        <div className="atelier-card-sheen bg-white rounded-[24px] p-8 md:p-10 border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] text-center space-y-6">
          <div className="w-18 h-18 w-20 h-20 bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-2 border-[#E7C065] rounded-full flex items-center justify-center mx-auto text-[#FFF3CC] shadow-md">
            <XCircle className="w-10 h-10 text-[#F6D782]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#4A0D3F]">
              No Amount Was{" "}
              <span className="italic font-semibold text-[#5E0E4F]">Deducted</span>
            </h2>
            <p className="text-[#4A3243] font-medium leading-relaxed text-sm">
              Your payment was not completed and no money was deducted. You can retry checkout anytime or adjust items in your bag.
            </p>
          </div>

          <div className="pt-2 space-y-3">
            <Link
              href="/checkout"
              className="royal-btn-shine w-full py-3.5 px-8 bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-white border border-[#E7C065] font-bold rounded-full flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] text-xs uppercase tracking-[0.2em]"
            >
              <RefreshCcw className="w-4 h-4 text-[#F6D782]" /> Try Checkout Again
            </Link>
            <Link
              href="/cart"
              className="w-full py-3.5 px-8 bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] border border-[#E2BF71] text-[#3D0231] font-bold rounded-full flex items-center justify-center gap-2 hover:brightness-105 transition-all text-xs uppercase tracking-[0.2em]"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Shopping Bag
            </Link>
          </div>

          <div className="pt-4 border-t border-[#E6C574]/45 flex items-center justify-center gap-2 text-xs text-[#6B4A60]">
            <MessageCircle className="w-3.5 h-3.5 text-[#720156]" />
            <span>Need help? WhatsApp Support: </span>
            <a
              href="https://wa.me/917871207631"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#4A0D3F] underline hover:text-[#720156]"
            >
              +91 78712 07631
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
