"use client";

import Link from "next/link";
import { ShieldCheck, Lock, Eye, Database, Mail, ArrowRight } from "lucide-react";
import { NalmaraEmblem } from "@/components/ui/BrandLogo";
import { InnerPageBanner } from "@/components/layout/InnerPageBanner";

const SECTIONS = [
  {
    icon: Database,
    title: "1. Information We Collect",
    content: [
      "Personal Identification: Name, email address, phone number, and shipping/billing addresses provided during account creation, checkout, or private styling inquiries.",
      "Bespoke Measurements: Custom blouse and garment sizing preferences saved to your Nalmara Patron profile to ensure effortless future fittings.",
      "Transaction Records: Order history, payment method references (processed via PCI-DSS encrypted gateways; we never store raw card numbers), and GST invoicing details.",
      "Digital Atelier Telemetry: Device metadata, browser cookies, and browsing preferences used strictly to personalize your silk curation experience.",
    ],
  },
  {
    icon: Eye,
    title: "2. How We Use Your Information",
    content: [
      "Order Fulfillment & Insured Transit: Coordinating artisan verification, custom tailoring, and BlueDart / DHL express delivery to your doorstep.",
      "Concierge Communication: Sending real-time order updates, dispatch tracking links, and responding to WhatsApp or email styling consultations.",
      "Private Archive Invitations: With your explicit consent, notifying you of limited-edition Kanchipuram and Banarasi handloom releases.",
      "Platform Integrity: Detecting fraud, securing patron accounts, and maintaining compliance with Indian and international e-commerce regulations.",
    ],
  },
  {
    icon: Lock,
    title: "3. Data Security & Encryption",
    content: [
      "All data transmitted between your browser and Nalmara Fashion is protected using 256-bit SSL/TLS encryption.",
      "Payment transactions are handled exclusively by certified Tier-1 payment processors (Razorpay / Stripe) with bank-grade security protocols.",
      "Access to patron records is strictly restricted to authorized Nalmara concierge and fulfillment personnel under confidentiality obligations.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "4. Third-Party Sharing & Your Rights",
    content: [
      "Zero Data Monetization: Nalmara Fashion never sells, rents, or trades your personal information to third-party marketers.",
      "Trusted Logistics Partners: We share only essential delivery details (Name, Address, Phone) with our insured courier partners to fulfill your order.",
      "Patron Control: You may request access to, correction of, or complete deletion of your personal data at any time by contacting our Privacy Officer.",
    ],
  },
];

export default function PrivacyPolicyPage() {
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
        title="Privacy"
        titleHighlight="Policy"
        badge="PATRON DATA PROTECTION • 256-BIT ENCRYPTION"
        image="/images/nalmara/category_pearl_silk_desktop_bg.jpg"
        subtitle="Your trust is important to us. Learn how Nalmara Fashion, Thoothukudi safeguards your personal details, measurements, and delivery address with strict confidentiality."
        breadcrumb={[{ label: 'Privacy Policy' }]}
      />

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16 pb-20 lg:pb-24 space-y-6">
        {SECTIONS.map((sec) => {
          const Icon = sec.icon;
          return (
            <div
              key={sec.title}
              className="atelier-card-sheen relative bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] p-6 md:p-8 shadow-[0_12px_30px_-6px_rgba(128,88,32,0.12)] transition-all overflow-hidden"
            >
              <div className="relative z-10">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border-[1.5px] border-[#E7C065] flex items-center justify-center text-[#FFF3CC] shrink-0 shadow-md">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-lg md:text-xl font-serif font-bold text-[#4A0D3F]">
                    {sec.title}
                  </h2>
                </div>
                <ul className="space-y-3 pl-1">
                  {sec.content.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#351B2E] leading-relaxed"
                    >
                      <span className="w-2 h-2 rotate-45 bg-[#D49C32] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}

        {/* Privacy Officer Contact */}
        <div className="relative bg-gradient-to-r from-[#4D013A] via-[#680651] to-[#3B012C] text-white rounded-[24px] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border-[1.5px] border-[#E7C065] shadow-[0_20px_50px_rgba(74,2,56,0.28)] overflow-hidden">
          <div className="space-y-2 text-center md:text-left relative z-10">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#FCE8A8] font-bold">
              Privacy &amp; Compliance Desk
            </p>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-white">
              Questions Regarding Your{' '}
              <span className="italic font-semibold text-[#F6D782]">
                Data?
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-[#EFE1BD] max-w-md leading-relaxed">
              Reach out to our Data Protection Officer at{' '}
              <span className="text-white font-semibold">
                privacy@nalmarafashion.com
              </span>{' '}
              or contact our concierge team.
            </p>
          </div>
          <Link
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#2B0021] border border-[#FFF4C4] text-xs font-extrabold uppercase tracking-[0.18em] hover:brightness-105 transition-all shrink-0 shadow-lg"
          >
            <Mail className="w-3.5 h-3.5" /> Contact Officer{' '}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
