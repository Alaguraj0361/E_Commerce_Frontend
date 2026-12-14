import React from 'react';
import Link from 'next/link';
import { Scissors, Sparkles, HeartHandshake, MapPin, MessageCircle, Mail, ArrowRight } from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

const OPEN_ROLES = [
  {
    title: 'Master Aari & Zardozi Artisan',
    type: 'Full-Time • Thoothukudi Studio',
    desc: 'Experienced hand-embroidery artisan skilled in bridal silk blouses, beadwork, kasavu borders, and delicate cutwork finishing.',
  },
  {
    title: 'Boutique Master Tailor & Pattern Cutter',
    type: 'Full-Time • Thoothukudi Studio',
    desc: 'Specialist in princess-cut & katori saree blouses, pattu pavadai, girls party gowns, and kalidar lehengas with spotless inner seams.',
  },
  {
    title: 'Saree Stylist & Live Video Coordinator',
    type: 'Full-Time • Thoothukudi Showroom',
    desc: 'Warm, knowledgeable showroom host helping brides and Tamil Nadu families choose sarees both in-person and via WhatsApp video calls.',
  },
  {
    title: 'Order Packing & Dispatch Executive',
    type: 'Full-Time • Thoothukudi',
    desc: 'Detail-focused coordinator ensuring daylight fabric checks, neat gift-box folding, and timely courier handoffs across India.',
  },
];

export default function CareersPage() {
  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Join Our"
        titleHighlight="Atelier"
        badge="CAREERS AT NALMARA • THOOTHUKUDI"
        image="/images/nalmara/hd/festive_panoramic_master.jpg"
        subtitle="Build a rewarding career crafting Tamil Nadu’s most loved silk sarees, bridal blouses, and heirloom custom tailoring."
        breadcrumb={[{ label: 'Careers' }]}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-20 pb-14 lg:pb-32 space-y-7 sm:space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-1.5 sm:space-y-3">
          <span className="inline-flex items-center gap-2 px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full bg-white border border-[#E2BF71] text-[9.5px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#720156] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C8942D]" />
            <span>Craft &amp; Culture</span>
          </span>
          <h2 className="font-serif text-[22px] sm:text-4xl font-bold text-[#4A0D3F]">
            Open Positions at{' '}
            <span className="italic font-semibold text-[#5E0E4F]">Nalmara Fashion</span>
          </h2>
          <p className="font-serif italic text-xs sm:text-base text-[#4A3243]">
            We welcome dedicated tailors, Aari artists, and fashion advisors at our Thoothukudi studio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPEN_ROLES.map((role) => (
            <div
              key={role.title}
              className="atelier-card-sheen bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] p-6 sm:p-7 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF3E6] border border-[#E2BF71] text-[10.5px] font-bold uppercase tracking-wider text-[#720156]">
                    <MapPin className="w-3 h-3 text-[#C8942D]" />
                    {role.type}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center shrink-0">
                    <Scissors className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#4A0D3F]">
                  {role.title}
                </h3>
                <p className="text-sm text-[#4A3243] leading-relaxed">{role.desc}</p>
              </div>

              <div className="pt-4 border-t border-[#E6C574]/45 flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/916383163609?text=${encodeURIComponent(
                    `Hello NALMARA FASHION, I would like to apply for the ${role.title} role.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="royal-btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white text-xs font-semibold shadow-sm hover:brightness-110 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Apply via WhatsApp</span>
                </a>
                <a
                  href="mailto:support@nalmarafashion.com"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#720156] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Resume</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[24px] bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] border-[1.5px] border-[#E7C065] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_18px_40px_rgba(74,2,56,0.22)]">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FCE8A8]">
              <HeartHandshake className="w-4 h-4" />
              <span>Walk-In Atelier Interviews</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Visit Our Thoothukudi Studio Directly
            </h3>
            <p className="text-xs sm:text-sm text-[#EFE1BD] max-w-xl">
              Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, 628008 • Call or WhatsApp +91 63831 63609.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#FFFDF8] text-xs sm:text-sm font-bold shrink-0 hover:brightness-105 transition-all"
          >
            <span>Contact Boutique</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
