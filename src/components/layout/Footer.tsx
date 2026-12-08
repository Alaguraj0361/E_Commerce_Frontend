'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, MapPin, ShieldCheck, Instagram, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="relative w-full bg-[#580142] text-[#EDE5F3] border-t border-[#D6B676]/25 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-full overflow-hidden border border-[#D6B676]/70 bg-[#3E012F] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/nalmara-logo.jpg"
                  alt="NALMARA FASHION"
                  className="w-full h-full object-cover scale-[1.35]"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl font-semibold tracking-[0.14em] text-white uppercase">
                  NALMARA
                </span>
                <span className="text-[9px] font-sans font-semibold tracking-[0.32em] text-[#D6B676] uppercase mt-1">
                  FASHION
                </span>
              </div>
            </Link>

            <p className="text-sm text-[#CFC2DC] leading-relaxed max-w-xs">
              Curated silk sarees, timeless ethnic couture, and bespoke boutique stitching crafted with care in Thoothukudi.
            </p>

            <p className="font-serif italic text-sm text-[#EFE1BD]">
              Your Design, Our Craft
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/nalmarafashion"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6B676]/35 bg-white/5 hover:bg-[#D6B676] hover:text-[#580142] text-[#EFE1BD] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@nalmarafashion"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6B676]/35 bg-white/5 hover:bg-[#D6B676] hover:text-[#580142] text-[#EFE1BD] flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Shop Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#D6B676] mb-4">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D8CCE2]">
              {[
                { name: 'All Collections', href: '/shop' },
                { name: "Children's Wear", href: '/shop?category=childrens-wear' },
                { name: 'Long Top', href: '/shop?category=long-top' },
                { name: 'Maxi', href: '/shop?category=maxi' },
                { name: 'Saree', href: '/shop?category=saree' },
                { name: 'Sudidar', href: '/shop?category=sudidar' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#EFE1BD] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Customer Service */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#D6B676] mb-4">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D8CCE2]">
              {[
                { name: 'Track Order', href: '/track-order' },
                { name: 'Shipping Policy', href: '/shipping' },
                { name: 'Return & Exchange', href: '/returns' },
                { name: 'FAQs', href: '/faq' },
                { name: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#EFE1BD] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: About Us */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#D6B676] mb-4">
              About Us
            </h4>
            <ul className="space-y-2.5 text-sm text-[#D8CCE2]">
              {[
                { name: 'Our Story', href: '/about' },
                { name: 'Why Nalmara', href: '/about#why-nalmara' },
                { name: 'Blog', href: '/blog' },
                { name: 'Careers', href: '/contact#careers' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#EFE1BD] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact & Payments */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#D6B676]">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-[#D8CCE2]">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D6B676] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-0.5">
                  <a href="tel:+916383163609" className="hover:text-[#EFE1BD] transition-colors">
                    +91 63831 63609
                  </a>
                  <a href="tel:+917871207631" className="hover:text-[#EFE1BD] transition-colors">
                    +91 78712 07631
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6B676] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-xs text-[#CFC2DC]">
                  Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, 628008
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {['UPI', 'VISA', 'Mastercard', 'RuPay'].map((method) => (
                <span
                  key={method}
                  className="px-2.5 py-1 rounded-md bg-white/10 border border-white/10 text-[10px] font-semibold tracking-wider text-[#EFE1BD]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#BFB1CE]">
          <p className="text-center sm:text-left">
            © 2026 <span className="text-white font-semibold">NALMARA FASHION</span>. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[#EFE1BD] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#EFE1BD] transition-colors">
              Terms
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[#EFE1BD] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#D6B676]" />
              Shop with Confidence
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
