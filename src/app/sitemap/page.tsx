"use client";

import Link from "next/link";
import { Compass, ArrowUpRight } from "lucide-react";
import { NalmaraEmblem } from "@/components/ui/BrandLogo";
import { InnerPageBanner } from "@/components/layout/InnerPageBanner";

const DIRECTORY = [
  {
    heading: "Saree & Ethnic Collections",
    links: [
      { label: "All Collections", href: "/shop" },
      { label: "Sarees & Silk Drapes", href: "/shop?category=saree" },
      { label: "Children's Wear", href: "/shop?category=childrens-wear" },
      { label: "Long Top & Kurtis", href: "/shop?category=long-top" },
      { label: "Maxi & Party Gowns", href: "/shop?category=maxi" },
      { label: "Sudidar & Salwar Sets", href: "/shop?category=sudidar" },
      { label: "All Stitching Services", href: "/stitching-services" },
      { label: "Normal & Trending Blouses", href: "/stitching-services/normal-blouse" },
      { label: "Bridal & Aari Blouses", href: "/stitching-services/embroidery-aari-work-blouse" },
      { label: "Long Top, Chudithar & Maxi", href: "/stitching-services/long-top" },
      { label: "Gown, Lehenga & Western Dress", href: "/stitching-services/lehenga" },
      { label: "Saree Conversion Studio", href: "/stitching-services/saree-converted-long-top-chudithar" },
      { label: "Kids Gowns & Pattu Pavadai", href: "/stitching-services/pattu-pavadai" },
    ],
  },
  {
    heading: "My Account & Shopping Bag",
    links: [
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/signup" },
      { label: "My Account & Profile", href: "/account" },
      { label: "My Orders", href: "/account/orders" },
      { label: "Saved Wishlist", href: "/wishlist" },
      { label: "Shopping Bag", href: "/cart" },
    ],
  },
  {
    heading: "Nalmara Fashion & Customer Help",
    links: [
      { label: "About Our Thoothukudi Shop", href: "/about" },
      { label: "Customer Reviews", href: "/reviews" },
      { label: "Saree & Style Blog", href: "/blog" },
      { label: "Careers at Our Atelier", href: "/careers" },
      { label: "Track Your Order", href: "/track-order" },
      { label: "Shipping & Tamil Nadu Delivery", href: "/shipping" },
      { label: "Returns & Exchanges", href: "/returns" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Contact Us (Thoothukudi)", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export default function SitemapPage() {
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
        title="Store Directory &"
        titleHighlight="Sitemap"
        badge="DIRECT STORE DIRECTORY • THOOTHUKUDI"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="All pages, handloom collections, customer policies, and contact information for Nalmara Fashion, Thoothukudi."
        breadcrumb={[{ label: 'Directory' }]}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 pb-20 lg:pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {DIRECTORY.map((group) => (
          <div
            key={group.heading}
            className="atelier-card-sheen relative bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] p-6 md:p-8 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] transition-all overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#E6C574]/55">
                <span className="w-8 h-8 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </span>
                <h2 className="text-base font-serif font-bold text-[#4A0D3F]">
                  {group.heading}
                </h2>
              </div>
              <ul className="space-y-3">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between text-sm text-[#351B2E] hover:text-[#720156] font-medium transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C8942D] group-hover:text-[#720156] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
