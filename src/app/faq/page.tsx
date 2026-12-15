'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  ChevronDown,
  Search,
  MessageCircle,
  Mail,
  ShoppingBag,
  Scissors,
  CreditCard,
  Truck,
  RotateCcw,
  Sparkle,
  Plus,
  Minus,
} from 'lucide-react';
import { LotusIcon, NalmaraEmblem } from '@/components/ui/BrandLogo';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';

const FAQ_DATA = [
  {
    category: 'Orders & Tracking',
    icon: ShoppingBag,
    question: 'How do I place an order and track my delivery?',
    answer:
      'Choose your favourite saree or dress, click Add to Cart or Buy Now, and enter your delivery address. Once your order is packed at our Thoothukudi store, we send your courier tracking link on WhatsApp and SMS. You can also track it anytime on our Track Order page.',
  },
  {
    category: 'Orders & Tracking',
    icon: ShoppingBag,
    question: 'Can I order directly on WhatsApp or see the saree on video call?',
    answer:
      'Yes! You can message us on WhatsApp at 7871207631. Our Thoothukudi store team will happily show you the saree in natural light on video call and help you place your order.',
  },
  {
    category: 'Orders & Tracking',
    icon: ShoppingBag,
    question: 'Do I need an account to buy?',
    answer:
      'No, you can buy directly as a guest. Creating a free account helps you save your address and check your past orders easily.',
  },
  {
    category: 'Saree Length & Stitching',
    icon: Scissors,
    question: 'Does the saree include a blouse piece?',
    answer:
      'Yes! All our sarees come in full 6.3 meters length (5.5 meters saree + 0.8 meters matching unstitched blouse piece) unless mentioned otherwise in the product description.',
  },
  {
    category: 'Saree Length & Stitching',
    icon: Scissors,
    question: 'Do you provide blouse stitching and fall/pico finishing?',
    answer:
      'Yes, on eligible products you can select your size, neck design, sleeve length, and fall/pico options. Our tailors will also confirm your measurements on WhatsApp before stitching.',
  },
  {
    category: 'Payments',
    icon: CreditCard,
    question: 'What payment options are available?',
    answer:
      'We accept Google Pay (GPay), PhonePe, Paytm, all UPI apps, Debit/Credit Cards (Visa, RuPay, Mastercard), Net Banking, and Cash on Delivery (COD) across eligible Tamil Nadu & Indian pincodes.',
  },
  {
    category: 'Payments',
    icon: CreditCard,
    question: 'Are there any extra GST or hidden charges?',
    answer:
      'No hidden charges! The price shown on the product page includes GST. Orders above ₹1,499 get Free Shipping across Tamil Nadu and India.',
  },
  {
    category: 'Delivery Time',
    icon: Truck,
    question: 'How many days will delivery take in Tamil Nadu?',
    answer:
      'We dispatch from our Thoothukudi shop within 24 hours. Delivery takes 1–2 days for Thoothukudi, Tirunelveli, Madurai, Nagercoil & South Tamil Nadu, and 2–3 days for Chennai, Coimbatore, Trichy, Salem, and all other districts in Tamil Nadu.',
  },
  {
    category: 'Delivery Time',
    icon: Truck,
    question: 'Do you deliver outside Tamil Nadu?',
    answer:
      'Yes! We deliver across Bengaluru, Kerala, Hyderabad, Mumbai, Delhi, and all states in India within 3–5 working days.',
  },
  {
    category: 'Returns & Exchange',
    icon: RotateCcw,
    question: 'What is your return and exchange policy?',
    answer:
      'We offer an easy 7-Day Return & Exchange policy for unused sarees and dresses with original tags intact. Please take a short parcel opening video when unboxing so we can help you immediately in case of any issue.',
  },
  {
    category: 'Saree Care',
    icon: Sparkle,
    question: 'How should I wash my silk and cotton sarees?',
    answer:
      'For bridal silk, soft silk, and grand zari sarees from our saree collections, we recommend dry cleaning to keep the zari shining like new. Cotton sarees and daily wear kurtis can be gently hand-washed in cold water.',
  },
];

const CATEGORIES = [
  'All',
  'Orders & Tracking',
  'Saree Length & Stitching',
  'Payments',
  'Delivery Time',
  'Returns & Exchange',
  'Saree Care',
];

export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = useMemo(() => {
    return FAQ_DATA.filter((faq) => {
      const matchesCategory =
        selectedCategory === 'All' || faq.category === selectedCategory;
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      className="min-h-screen text-[#2B1726] relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* 1. ROYAL HERO BANNER */}
      <InnerPageBanner
        title="Frequently Asked"
        titleHighlight="Questions"
        badge="CUSTOMER HELP CENTER • THOOTHUKUDI"
        image="/images/nalmara/hd/happy_faq_palace_bg.jpg"
        subtitle="Simple, clear answers about saree length, blouse pieces, Tamil Nadu delivery time, and WhatsApp ordering from our Thoothukudi store."
        breadcrumb={[{ label: 'FAQ' }]}
      >
        {/* Search Box in Hero */}
        <div className="max-w-md mx-auto pt-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#720156] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. delivery, blouse, return)..."
              className="w-full bg-white text-[#2B1726] placeholder:text-[#7E6878] text-xs px-4 py-3 pl-11 rounded-full focus:outline-none focus:ring-2 focus:ring-[#E7C065] border-[1.5px] border-[#DFB658] shadow-[0_8px_24px_rgba(43,0,33,0.28)]"
            />
          </div>
        </div>
      </InnerPageBanner>

      {/* 2. CATEGORY PILLS BAR */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 sm:-mt-5 relative z-20">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-sans font-bold uppercase tracking-wider whitespace-nowrap transition-all shadow-md cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-b from-[#7B0A60] via-[#5B0446] to-[#3A012C] text-white border-[1.5px] border-[#E7C065]'
                  : 'bg-white text-[#4A0D3F] hover:border-[#C9942D] border-[1.5px] border-[#DFB658]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. ACCORDION LIST */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-16 space-y-2.5 sm:space-y-3.5">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-8 space-y-3 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
            <HelpCircle className="w-10 h-10 text-[#720156] mx-auto" />
            <h3 className="font-serif text-lg font-bold text-[#4A0D3F]">
              No matching questions found
            </h3>
            <p className="text-xs text-[#4A3243]">
              Try another search word or message our Thoothukudi support team on WhatsApp.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white text-xs font-bold cursor-pointer"
            >
              Show All Questions
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const badgeLabel = `Q${index + 1}`;
            if (isOpen) {
              return (
                <div
                  key={index}
                  className="rounded-[18px] sm:rounded-[22px] bg-white border-[1.5px] border-[#DFAF4B] shadow-[0_14px_30px_-6px_rgba(128,88,32,0.18)] overflow-hidden transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className="w-full px-3.5 sm:px-5 py-3 sm:py-4 flex items-center justify-between gap-2.5 sm:gap-4 text-left cursor-pointer bg-gradient-to-r from-[#580344] via-[#7A095F] to-[#4A0238] rounded-b-[14px] sm:rounded-b-[18px] shadow-[0_4px_12px_rgba(74,2,56,0.22)]"
                    aria-expanded={true}
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                      <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white text-[#4A053A] font-sans font-extrabold text-[11px] sm:text-[13px] flex items-center justify-center shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.18)]">
                        {badgeLabel}
                      </span>
                      <span className="font-serif text-[13.5px] sm:text-lg font-semibold text-white leading-[1.35] sm:leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-b from-[#FCE8A0] via-[#E1AD42] to-[#BD851F] text-[#35052B] flex items-center justify-center shrink-0 shadow-[0_3px_8px_rgba(0,0,0,0.2)]">
                      <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.8]" />
                    </span>
                  </button>

                  <div className="px-3.5 pt-3.5 pb-4 sm:pl-[68px] sm:pr-6 sm:pt-4 sm:pb-5 bg-white">
                    <p className="border-l-2 border-[#E2BF71]/75 pl-3 sm:border-l-0 sm:pl-0 text-[12.5px] sm:text-sm text-[#351B2E] font-normal leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={index}
                className="rounded-[18px] sm:rounded-[26px] bg-gradient-to-r from-[#FFFDF7] via-[#FDF5E3] to-[#F9EBC9] border-[1.5px] border-[#DFB150] hover:border-[#B9821E] shadow-[0_6px_16px_-4px_rgba(148,104,28,0.14)] overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-3.5 sm:px-5 py-2.5 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-4 text-left focus:outline-none cursor-pointer group"
                  aria-expanded={false}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                    <span className="flex items-center pr-2.5 sm:pr-3.5 border-r border-[#E4BE6A]/75 shrink-0">
                      <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-b from-[#FCE8A0] via-[#E1AD42] to-[#BD851F] text-[#35052B] font-sans font-extrabold text-[11px] sm:text-[13px] flex items-center justify-center shadow-[0_2px_6px_rgba(176,123,26,0.22)]">
                        {badgeLabel}
                      </span>
                    </span>
                    <span className="font-serif text-[13.5px] sm:text-lg font-semibold text-[#46073A] group-hover:text-[#6E0754] leading-[1.35] sm:leading-snug transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <span className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-b from-[#FCE8A0] via-[#E1AD42] to-[#BD851F] text-[#35052B] flex items-center justify-center shrink-0 shadow-[0_2px_6px_rgba(176,123,26,0.22)]">
                    <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.8]" />
                  </span>
                </button>
              </div>
            );
          })
        )}
      </section>

      {/* 4. HELP DESK FOOTER CARD (Imperial Plum & 24K Gold) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 lg:pb-24">
        <div className="p-5 sm:p-8 rounded-[22px] sm:rounded-[26px] bg-gradient-to-r from-[#4D013A] via-[#680651] to-[#3B012C] text-white border-[1.5px] border-[#E7C065] shadow-[0_20px_50px_rgba(74,2,56,0.28)] relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-12 pointer-events-none">
            <LotusIcon className="w-48 h-48 sm:w-64 sm:h-64 text-[#F3CF7B]" />
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 items-center">
            <div className="space-y-2.5 sm:space-y-3 text-center md:text-left">
              <span className="inline-block text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#FCE8A8] px-3 py-1 rounded-full bg-white/10 border border-[#DFBE76]/75">
                Thoothukudi Customer Support
              </span>
              <h3 className="font-serif text-xl sm:text-3xl font-bold text-white">
                Still Have a <span className="italic font-semibold text-[#F6D782]">Question?</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#EFE1BD] font-normal leading-relaxed">
                Call or WhatsApp our shop team directly at{' '}
                <span className="text-white font-bold">7871207631 (Boutique &amp; Orders) &nbsp;|&nbsp; 6383163609 (Stitching)</span> for quick help.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:flex md:flex-col gap-2.5 sm:gap-3 justify-end">
              <a
                href="https://wa.me/917871207631"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-6 py-3 sm:py-3.5 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#2B0021] border border-[#FFF4C4] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shadow-lg hover:brightness-105 transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="flex items-center justify-center gap-1.5 sm:gap-2.5 px-3 sm:px-6 py-3 sm:py-3.5 rounded-full border-[1.5px] border-[#DFBE76] text-[#FCE8A8] hover:bg-white/10 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Contact Store</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
