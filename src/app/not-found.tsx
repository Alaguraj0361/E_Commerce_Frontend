import Link from 'next/link';
import { Home, ShoppingBag, Scissors, MessageCircle, Compass } from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

export default function NotFound() {
  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Page"
        titleHighlight="Not Found"
        badge="NALMARA FASHION • THOOTHUKUDI"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="The page you are looking for may have moved or been renamed. Explore our curated sarees, bespoke stitching studios, or full store directory below."
        breadcrumb={[{ label: 'Page Not Found' }]}
      />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 pb-24 lg:pb-32">
        <div className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-8 sm:p-12 text-center shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center mx-auto shadow-md">
            <Compass className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <p className="font-serif text-4xl sm:text-5xl font-bold text-[#4A0D3F]">404</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D3F]">
              Return to the{' '}
              <span className="italic font-semibold text-[#5E0E4F]">Royal Boutique</span>
            </h2>
            <p className="font-serif italic text-sm sm:text-base text-[#4A3243] max-w-md mx-auto leading-relaxed">
              Let us guide you straight back to our newest silk sarees, bridal lehengas, or custom tailoring services.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="royal-btn-shine inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] hover:brightness-110 text-white border border-[#E7C065] text-xs sm:text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] transition-all"
            >
              <Home className="w-4 h-4 text-[#F6D782]" />
              <span>Back to Home</span>
            </Link>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] hover:brightness-105 text-[#3D0231] border border-[#E2BF71] text-xs sm:text-sm font-bold shadow-sm transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shop All Collections</span>
            </Link>

            <Link
              href="/stitching-services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#FAF3E6] text-[#4A0D3F] border border-[#E2BF71] text-xs sm:text-sm font-semibold transition-all"
            >
              <Scissors className="w-4 h-4 text-[#720156]" />
              <span>Custom Stitching</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-[#E6C574]/45 flex flex-wrap items-center justify-center gap-4 text-xs text-[#4A3243]">
            <a
              href="https://wa.me/917871207631?text=Hello%20NALMARA%20FASHION,%20I%20need%20help%20finding%20a%20product%20or%20page"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Boutique Concierge (+91 78712 07631)</span>
            </a>
            <span className="text-[#E2BF71]">•</span>
            <Link href="/sitemap" className="font-semibold text-[#720156] hover:underline">
              View Store Directory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
