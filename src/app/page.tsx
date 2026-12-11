'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
  Star,
  Plus,
  Minus,
  Gem,
  ShieldCheck,
  Headphones,
  Instagram,
  Sparkles,
  Scissors,
  Truck,
  MessageCircle,
  Check,
  Gift,
} from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useCategoryStore } from '../store/categoryStore';
import { api } from '../lib/api';
import { formatCurrency } from '../lib/utils';
import { Category, Product } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { toast } from 'sonner';

// ============================================================================
// IMAGE RESOLUTION HELPERS
// ============================================================================
const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') ||
  'https://e-commerce-backend-4c4d.onrender.com';

function resolveMediaUrl(rawUrl?: string): string {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('/images/')
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('/uploads/')) {
    return `${BACKEND_ORIGIN}${trimmed}`;
  }
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

function getCategoryFallbackImage(slugOrName: string = ''): string {
  const key = slugOrName.toLowerCase();
  if (key.includes('blouse') || key.includes('aari')) {
    return '/images/nalmara/hd/cat_blouses_hd.jpg';
  }
  if (key.includes('kid') || key.includes('pattu') || key.includes('frock')) {
    return '/images/nalmara/hd/cat_kidswear_hd.jpg';
  }
  if (
    key.includes('dress') ||
    key.includes('gown') ||
    key.includes('anarkali') ||
    key.includes('party')
  ) {
    return '/images/nalmara/hd/cat_dresses_gowns_hd.jpg';
  }
  if (key.includes('lehenga') || key.includes('bridal') || key.includes('choli')) {
    return '/images/nalmara/hd/cat_lehengas_hd.jpg';
  }
  if (key.includes('kurti') || key.includes('salwar') || key.includes('suit')) {
    return '/images/nalmara/hd/cat_kurti_sets_hd.jpg';
  }
  return '/images/nalmara/hd/cat_sarees_hd.jpg';
}

function getCategoryImage(cat: Category): string {
  const apiImage = resolveMediaUrl(cat.image);
  if (apiImage) return apiImage;
  return getCategoryFallbackImage(`${cat.slug || ''} ${cat.name || ''}`);
}

// ============================================================================
// EDITORIAL DATA
// ============================================================================
const HERO_SHOWCASE_ITEMS = [
  {
    id: 'hero-1',
    eyebrow: 'Evening Couture',
    name: 'Imperial Velvet Party Gown',
    titleMain: 'Imperial Velvet',
    titleAccent: 'Party Gown',
    price: 2999,
    description:
      'Graceful floor-length gown featuring intricate gold embroidery.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/nalmara/hero_imperial_bg.jpg',
    slug: 'imperial-velvet-party-wear-gown',
    sku: 'NLM-384276-943',
    highlights: ['Gold Zari Yoke', 'Custom Tailored', 'Full Lining'],
  },
  {
    id: 'hero-2',
    eyebrow: 'Bridal Atelier',
    name: 'Bridal Zardozi Lehenga Choli',
    titleMain: 'Bridal Zardozi',
    titleAccent: 'Lehenga Choli',
    price: 5499,
    description:
      'Handcrafted festive lehenga choli finished with rich zari borders and organza dupatta.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/nalmara/hero_imperial_bg.jpg',
    slug: 'bridal-zardozi-lehenga-choli',
    sku: 'NLM-384276-944',
    highlights: ['Hand Zardozi', 'Organza Dupatta', 'Tailored Fit'],
  },
  {
    id: 'hero-3',
    eyebrow: 'Festive Elegance',
    name: 'Emerald Silk Festive Kurti Set',
    titleMain: 'Emerald Silk',
    titleAccent: 'Kurti Set',
    price: 1899,
    description:
      'Refined silk-blend kurti with woven gold motifs and matching tailored trousers.',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/nalmara/hero_imperial_bg.jpg',
    slug: 'emerald-silk-festive-kurti-set',
    sku: 'NLM-384276-945',
    highlights: ['Woven Gold Motifs', 'Silk Blend', 'Comfort Fit'],
  },
  {
    id: 'hero-4',
    eyebrow: 'Kids Party Edit',
    name: 'Butterfly Party Gown',
    titleMain: 'Butterfly',
    titleAccent: 'Party Gown',
    price: 399,
    description:
      'Adorable butterfly design finished with delicate floral appliqué and soft cotton lining.',
    sizes: ['1-2Y', '2-3Y', '3-4Y', '4-5Y'],
    image: '/images/nalmara/hero_imperial_bg.jpg',
    slug: 'butterfly-gown',
    sku: 'NLM-KIDS-399',
    highlights: ['Floral Appliqué', 'Soft Lining', 'Party Ready'],
  },
];

const STITCHING_SERVICE_GROUPS = [
  {
    badgeNum: '01',
    badgeLabel: 'Blouse Atelier',
    title: 'Blouse Varieties',
    subtitle: 'FOR EVERY STYLE',
    layout: 'single' as const,
    image: '/images/nalmara/stitching_card_blouse.jpg',
    imagePosition: 'object-[center_20%]',
    href: '/stitching-services/saree-blouse-stitching',
    items: [
      { label: 'Normal Blouse', icon: 'blouse' as const, href: '/stitching-services/saree-blouse-stitching' },
      { label: 'Trending Blouse', icon: 'trending-blouse' as const, href: '/stitching-services/saree-blouse-stitching' },
      { label: 'Bridal Blouse', icon: 'bridal-blouse' as const, href: '/stitching-services/bridal-designer-blouses' },
      { label: 'Embroidery & Aari Work Blouse', icon: 'needle' as const, href: '/stitching-services/bridal-designer-blouses' },
    ],
    extraItem: null as { label: string; href: string } | null,
  },
  {
    badgeNum: '02',
    badgeLabel: 'Ethnic & Party Wear',
    title: 'Traditional & Party Wear',
    subtitle: 'DRESS YOUR DREAMS',
    layout: 'two-col' as const,
    image: '/images/nalmara/stitching_card_ethnic.jpg',
    imagePosition: 'object-[center_14%]',
    href: '/stitching-services/lehenga-choli-half-saree',
    items: [
      { label: 'Long Top', icon: 'top' as const, href: '/stitching-services/kurti-salwar-stitching' },
      { label: 'Chudithar', icon: 'chudithar' as const, href: '/stitching-services/kurti-salwar-stitching' },
      { label: 'Maxi', icon: 'maxi' as const, href: '/stitching-services/lehenga-choli-half-saree' },
      { label: 'Gown', icon: 'gown' as const, href: '/stitching-services/lehenga-choli-half-saree' },
      { label: 'Lehenga', icon: 'lehenga' as const, href: '/stitching-services/lehenga-choli-half-saree' },
      { label: 'Western Dress', icon: 'western' as const, href: '/stitching-services/lehenga-choli-half-saree' },
    ],
    extraItem: {
      label: 'Saree Converted Long Top & Chudithar',
      href: '/stitching-services/kurti-salwar-stitching',
    },
  },
  {
    badgeNum: '03',
    badgeLabel: 'Kids Couture',
    title: "Children's Wear",
    subtitle: 'LITTLE DREAMS, BIG STYLE',
    layout: 'single' as const,
    image: '/images/nalmara/stitching_card_kids.jpg',
    imagePosition: 'object-[center_12%]',
    href: '/stitching-services/girls-frocks-gowns',
    items: [
      { label: 'Gown', icon: 'kids-gown' as const, href: '/stitching-services/girls-frocks-gowns' },
      { label: 'Pattu Pavadai', icon: 'pattu-pavadai' as const, href: '/stitching-services/pavadai-sattai-pattu-pavadai' },
      { label: 'Lehenga', icon: 'kids-lehenga' as const, href: '/stitching-services/pavadai-sattai-pattu-pavadai' },
      { label: 'Western Dress', icon: 'kids-western' as const, href: '/stitching-services/girls-frocks-gowns' },
    ],
    extraItem: null as { label: string; href: string } | null,
  },
];

function StitchingItemMiniIcon({ icon }: { icon: string }) {
  switch (icon) {
    case 'blouse':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M8.5 5.5L12 8.5L15.5 5.5L19.5 8L18 12L16.2 11.2V18.5H7.8V11.2L6 12L4.5 8L8.5 5.5Z" />
          <path d="M12 8.5V18.5" strokeOpacity="0.65" />
        </svg>
      );
    case 'trending-blouse':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M8 5.5C9.5 7.5 14.5 7.5 16 5.5L20 8L18.2 12.2L16.2 11.4V18.5H7.8V11.4L5.8 12.2L4 8L8 5.5Z" />
          <path d="M9.8 12.5L12 14.5L14.2 12.5" />
        </svg>
      );
    case 'bridal-blouse':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M8.2 5.5L12 9L15.8 5.5L19.5 8L17.8 12.2L16 11.5V18.5H8V11.5L6.2 12.2L4.5 8L8.2 5.5Z" />
          <path d="M8 15.8H16" />
          <circle cx="12" cy="12.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="9.8" cy="13.5" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="13.5" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'needle':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M18.5 4.5L6.5 18.5" />
          <circle cx="17.2" cy="5.8" r="1.2" />
          <path d="M5 13C7.5 10.5 11.5 13.8 14.5 11.8C17.5 9.8 19.2 13.2 16 16.5C13.8 18.6 10.8 18.8 9 17.5" strokeWidth="1.35" />
        </svg>
      );
    case 'top':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9 4.5L12 7L15 4.5L17.2 6.8L15.6 10.2L17.2 19.8H6.8L8.4 10.2L6.8 6.8L9 4.5Z" />
          <path d="M9.5 11H14.5" strokeOpacity="0.65" />
        </svg>
      );
    case 'chudithar':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9.2 4.2L12 6.5L14.8 4.2L17.5 6.8L16.2 10.4L15 9.8V16H9V9.8L7.8 10.4L6.5 6.8L9.2 4.2Z" />
          <path d="M9.5 16L9 20M14.5 16L15 20M12 16V19.5" />
        </svg>
      );
    case 'maxi':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9.5 4.2L12 6.5L14.5 4.2L16.5 7.2L14.5 10.5L18.5 19.8H5.5L9.5 10.5L7.5 7.2L9.5 4.2Z" />
          <path d="M9.5 10.5H14.5" />
        </svg>
      );
    case 'gown':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9.5 4.5L12 6.8L14.5 4.5L15.8 7.5L14.2 10.8L19 19.8H5L9.8 10.8L8.2 7.5L9.5 4.5Z" />
          <path d="M9.8 10.8H14.2" />
          <path d="M12 10.8V19.8" strokeOpacity="0.55" />
        </svg>
      );
    case 'lehenga':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9.2 4.5L12 6.5L14.8 4.5L16.2 7.5L14.8 9.2H9.2L7.8 7.5L9.2 4.5Z" />
          <path d="M9 11.2H15L19 19.8H5L9 11.2Z" />
        </svg>
      );
    case 'western':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9.5 4.5L12 6.8L14.5 4.5L17 7.5L15 10.8L17.5 19.2H6.5L9 10.8L7 7.5L9.5 4.5Z" />
          <path d="M9 10.8H15" />
        </svg>
      );
    case 'kids-gown':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9.5 4.5L12 6.5L14.5 4.5L16.5 7.5L14.5 10.5L18.8 19.5H5.2L9.5 10.5L7.5 7.5L9.5 4.5Z" />
          <path d="M9.5 10.5H14.5" />
          <path d="M10.5 14.5L12 19.5M13.5 14.5L12 19.5" strokeOpacity="0.55" />
        </svg>
      );
    case 'pattu-pavadai':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M8.8 4.8L12 7L15.2 4.8L18.5 7.2L17 10.5L15.5 9.8V12H8.5V9.8L7 10.5L5.5 7.2L8.8 4.8Z" />
          <path d="M8.5 12H15.5L18 19.5H6L8.5 12Z" />
          <path d="M6.8 17H17.2" strokeOpacity="0.65" />
        </svg>
      );
    case 'kids-lehenga':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <circle cx="12" cy="12" r="6.8" />
          <path d="M6.2 10.8C7.5 6.8 10 5.5 12 5.5C14 5.5 16.5 6.8 17.8 10.8" />
          <circle cx="9.8" cy="12.2" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="14.2" cy="12.2" r="0.7" fill="currentColor" stroke="none" />
          <path d="M10.2 14.8C11.1 15.6 12.9 15.6 13.8 14.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]">
          <path d="M9.2 4.5L12 6.8L14.8 4.5L18 7.5L16.2 11L15 10.4L17 19.2H7L9 10.4L7.8 11L6 7.5L9.2 4.5Z" />
          <path d="M9.2 12.2H14.8" strokeOpacity="0.65" />
        </svg>
      );
  }
}

const WHY_CHOOSE_ITEMS = [
  {
    key: 'quality' as const,
    title: 'Premium Quality',
    desc: 'High-quality fabrics for your perfect look.',
  },
  {
    key: 'trendy' as const,
    title: 'Trendy Designs',
    desc: 'Stay stylish with our latest designs.',
  },
  {
    key: 'stitching' as const,
    title: 'Expert Stitching',
    desc: 'Perfect fit with expert craftsmanship.',
  },
  {
    key: 'collections' as const,
    title: 'Wide Collections',
    desc: 'Sarees, Dresses & More for Everyone.',
  },
  {
    key: 'support' as const,
    title: 'Customer Support',
    desc: 'Always here to serve you better.',
  },
];

function WhyChooseMedallionIcon({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case 'quality':
      // Tailoring Mannequin / Dress Form Silhouette
      return (
        <svg viewBox="0 0 40 40" fill="currentColor" className="w-9 h-9">
          <path d="M18.4 6.5H21.6V9.2C24.5 9.8 26.8 11.4 27 13.8C27.2 16 25.4 18.2 24.4 20.6C24.1 21.3 24.3 22 24.9 22.6C26.7 24.6 28.4 27.6 29.2 31.8C26.4 33.2 23.4 33.8 20 33.8C16.6 33.8 13.6 33.2 10.8 31.8C11.6 27.6 13.3 24.6 15.1 22.6C15.7 22 15.9 21.3 15.6 20.6C14.6 18.2 12.8 16 13 13.8C13.2 11.4 15.5 9.8 18.4 9.2V6.5Z" />
          <path d="M14.8 21.8H25.2" stroke="#6B0652" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'trendy':
      // Faceted Brilliant Diamond
      return (
        <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9">
          <path
            d="M12 10H28L34 17.5L20 33L6 17.5L12 10Z"
            fill="currentColor"
          />
          <path
            d="M6.8 17.5H33.2M12 10L15.5 17.5L20 32.2M28 10L24.5 17.5L20 32.2M15.5 17.5L20 10L24.5 17.5"
            stroke="#6B0652"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'stitching':
      // Vintage Boutique Sewing Machine
      return (
        <svg viewBox="0 0 40 40" fill="currentColor" className="w-9 h-9">
          <rect x="6" y="29" width="28" height="3.2" rx="1.5" />
          <path d="M9.5 29V15.5C9.5 12.6 11.8 10.5 14.8 10.5H27C29.4 10.5 31.2 12.3 31.2 14.6V29H25.2V16.8H16.2V21.5H13.5V29H9.5Z" />
          <rect x="19" y="7" width="3.5" height="3.8" rx="1" />
          <circle cx="33" cy="16.5" r="2.2" />
          <rect x="14.2" y="21.5" width="1.6" height="5.2" rx="0.8" />
          <circle cx="28.2" cy="14.5" r="1.2" fill="#6B0652" />
        </svg>
      );
    case 'collections':
      // Sleek Boutique Clothes Hanger
      return (
        <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
          <path d="M17.2 13.2C17.2 11.2 18.6 9.8 20.4 9.8C22.2 9.8 23.5 11.1 23.5 12.8C23.5 14.4 22.3 15.3 20 16.5V18.5" />
          <path d="M20 18.5L33.5 27.2C34.4 27.8 34 29.2 32.8 29.2H7.2C6 29.2 5.6 27.8 6.5 27.2L20 18.5Z" />
        </svg>
      );
    default:
      // Friendly Customer Support Headset Advisor
      return (
        <svg viewBox="0 0 40 40" fill="currentColor" className="w-9 h-9">
          <path
            d="M11.5 19.5V18C11.5 13.1 15.3 9.2 20 9.2C24.7 9.2 28.5 13.1 28.5 18V19.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="9" y="17.5" width="3.5" height="6.8" rx="1.75" />
          <rect x="27.5" y="17.5" width="3.5" height="6.8" rx="1.75" />
          <circle cx="20" cy="18.2" r="5.6" />
          <path d="M29 23.5C28.5 26 26.2 27.2 23 27.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10.5 32.5C11.5 27.8 15.2 25.5 20 25.5C24.8 25.5 28.5 27.8 29.5 32.5H10.5Z" />
        </svg>
      );
  }
}

const FAQ_ITEMS = [
  {
    id: 1,
    question: 'What types of stitching services do you offer?',
    answer:
      "We offer Saree Blouse Stitching, Bridal & Designer Aari Work Blouses, Girls' Frocks & Gowns, Pavadai Sattai & Pattu Pavadai, Lehenga Choli & Half Sarees, and Kurti & Salwar Stitching with custom fitting and pure mulmul cotton lining.",
    highlights: ['Princess & Katori Cut', 'Hand Aari & Zardozi', 'Mulmul Lining'],
  },
  {
    id: 2,
    question: 'Do you provide custom neck designs & WhatsApp measurement support?',
    answer:
      'Yes! Share your reference neck designs, sleeve patterns, or sample garment measurements on WhatsApp (+91 63831 63609 | +91 78712 07631) and our master tailors in Thoothukudi will craft it to your exact fit.',
    highlights: ['Video Call Support', 'Custom Neck & Sleeves', 'Exact Fit Guarantee'],
  },
  {
    id: 3,
    question: 'What is your delivery time across Tamil Nadu & India?',
    answer:
      'Ready-to-ship sarees, kurtis, and festive kidswear reach Tamil Nadu in 2–5 business days (3–5 days across India). Custom-stitched blouses and bridal outfits are dispatched within 2–5 business days with tracking.',
    highlights: ['2–5 Days Tamil Nadu', '3–5 Days Pan-India', 'Free Above ₹2,999'],
  },
  {
    id: 4,
    question: 'Can I order a saree with custom blouse stitching & fall-pico?',
    answer:
      'Absolutely! When ordering any silk or designer saree, you can opt for ready-to-wear finishing including saree fall & pico edging, tassel (kuchu) knotting, and custom-stitched blouse before dispatch.',
    highlights: ['Fall & Pico', 'Bridal Tassels', 'Ready-to-Drape'],
  },
  {
    id: 5,
    question: "How do you ensure comfort in girls' pattu pavadai & party frocks?",
    answer:
      'Every kidswear outfit is lined with 100% breathable, hypoallergenic soft cotton so zari borders never touch delicate skin. We also include extra inner seam allowance (growth tuck) so the outfit grows with your child.',
    highlights: ['Soft Cotton Lining', 'Growth Seam Margin', 'Featherlight Cancan'],
  },
];

// ============================================================================
// LUXURY GOLD-RING CIRCULAR CATEGORY CARD WITH PURPLE ICON PILL
// ============================================================================
const CategorySilhouetteIcon = ({ name }: { name: string }) => {
  const key = name.toLowerCase();
  // Blouse silhouette
  if (key.includes('blouse') || key.includes('aari')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M7.5 4L3 7.5L5.2 11.5L7.5 10.2V19H16.5V10.2L18.8 11.5L21 7.5L16.5 4C15.5 5.6 13.9 6.6 12 6.6C10.1 6.6 8.5 5.6 7.5 4Z" />
      </svg>
    );
  }
  // Saree silhouette
  if (key.includes('saree') || key.includes('silk')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M9 4.5C9 3.7 9.7 3 10.5 3H13.5C14.3 3 15 3.7 15 4.5L15.8 9.2L17.5 21H7.5L8.6 12.2L6.8 9.8L9 4.5Z" />
        <path d="M9.5 4.5L15.2 11.5" stroke="#720156" strokeWidth="1.2" />
      </svg>
    );
  }
  // Kids / Frock flared dress silhouette
  if (key.includes('child') || key.includes('kid') || key.includes('frock') || key.includes('pattu')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M9.5 3.5L12 5.2L14.5 3.5L15.8 5.8L14.2 10.2L19 19.5H5L9.8 10.2L8.2 5.8L9.5 3.5Z" />
      </svg>
    );
  }
  // Maxi / Gown / Long Top / Sudidar / Women's Wear silhouette
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M9.8 3.5L12 5.5L14.2 3.5L15.6 5.5L14.4 9.5L16.8 20.5H7.2L9.6 9.5L8.4 5.5L9.8 3.5Z" />
    </svg>
  );
};

const CategoryCard = ({ cat }: { cat: Category }) => {
  const primarySrc = getCategoryImage(cat);
  const fallbackSrc = getCategoryFallbackImage(`${cat.slug || ''} ${cat.name || ''}`);
  const [imgSrc, setImgSrc] = useState<string>(primarySrc);

  useEffect(() => {
    setImgSrc(getCategoryImage(cat));
  }, [cat]);

  const safeId = String(cat._id || cat.slug || 'cat').replace(/[^a-zA-Z0-9_-]/g, '');

  return (
    <Link
      href={`/shop?category=${cat.slug}`}
      className="group flex flex-col items-center text-center focus:outline-none"
    >
      {/* Sculpted Luxury Circle Elementor Composition */}
      <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-[214px] lg:h-[214px] xl:w-[232px] xl:h-[232px] shrink-0 transition-transform duration-300 group-hover:-translate-y-2">
        {/* Back Sculptural SVG: Lush Lilac Halos, Bold #720156 Crescent Ribbon & Metallic Gold Botanical Sprig */}
        <svg
          viewBox="-16 -16 272 272"
          fill="none"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`catLeafGold-${safeId}`} x1="0" y1="20" x2="60" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FCE79D" />
              <stop offset="50%" stopColor="#D4A43C" />
              <stop offset="100%" stopColor="#A6761B" />
            </linearGradient>
            <linearGradient id={`catPurpleSwoosh-${safeId}`} x1="150" y1="30" x2="238" y2="215" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A81384" />
              <stop offset="55%" stopColor="#720156" />
              <stop offset="100%" stopColor="#4A0138" />
            </linearGradient>
            <linearGradient id={`catLilacHalo-${safeId}`} x1="140" y1="10" x2="240" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6C3F7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F4E2FC" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* Soft Pastel Lilac Organic Halos Extending Boldly Top-Right & Right */}
          <circle
            cx="188"
            cy="46"
            r="30"
            fill={`url(#catLilacHalo-${safeId})`}
            className="transition-transform duration-500 origin-center group-hover:scale-105"
          />
          <circle
            cx="216"
            cy="88"
            r="12"
            fill="#E3BCF6"
            fillOpacity="0.65"
          />
          <path
            d="M174 20 C222 44 246 92 238 148 C232 194 202 226 150 238 C182 216 206 184 212 142 C218 98 206 54 174 20 Z"
            fill={`url(#catLilacHalo-${safeId})`}
          />

          {/* Bold Sculpted #720156 Purple Crescent Swooshes Hugging Outer Right & Bottom-Right */}
          <path
            d="M182 40 C216 62 234 98 232 136 C224 106 208 74 182 50 Z"
            fill={`url(#catPurpleSwoosh-${safeId})`}
          />
          <path
            d="M224 150 C228 182 206 216 172 228 C190 208 202 184 206 158 C208 146 220 140 224 150 Z"
            fill={`url(#catPurpleSwoosh-${safeId})`}
          />

          {/* Delicate Outer Champagne-Gold Orbital Hairline Arcs */}
          <path
            d="M42 204 C10 166 4 108 24 62"
            stroke="#DFB85A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
          <path
            d="M196 36 C228 68 240 116 230 162"
            stroke="#E5C56F"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />

          {/* Graceful Hugging Top-Left Metallic Gold Botanical Leaf Sprig */}
          <path
            d="M24 114 C14 88 20 58 40 34"
            stroke="#C99A3B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Leaf 1 (Top Tip) */}
          <path
            d="M34 50 C28 34 32 22 42 18 C47 30 43 42 34 50 Z"
            fill={`url(#catLeafGold-${safeId})`}
          />
          {/* Leaf 2 (Upper Outer) */}
          <path
            d="M22 72 C7 64 3 52 10 44 C20 50 25 60 22 72 Z"
            fill={`url(#catLeafGold-${safeId})`}
          />
          {/* Leaf 3 (Mid Outer) */}
          <path
            d="M18 96 C4 92 -1 82 5 73 C14 77 20 86 18 96 Z"
            fill={`url(#catLeafGold-${safeId})`}
          />
          {/* Leaf 4 (Inner Gold Accent Leaf) */}
          <path
            d="M29 66 C38 56 48 53 54 58 C47 67 38 69 29 66 Z"
            fill="#F3D88B"
          />
          {/* Tiny Gold Sparkle Dot */}
          <circle cx="14" cy="34" r="2.2" fill="#DFB85A" />
        </svg>

        {/* Crisp Multi-Tone Metallic Light-Gold Circular Bezel + Clean White Mat + Live Photo */}
        <div className="relative z-10 w-full h-full p-[16px] sm:p-[18px]">
          <div className="w-full h-full rounded-full p-[3.5px] bg-gradient-to-br from-[#FFF1BC] via-[#C9962C] via-60% to-[#F5DC8E] shadow-[0_14px_34px_rgba(114,1,86,0.16)] group-hover:shadow-[0_20px_44px_rgba(114,1,86,0.24)] transition-shadow duration-300">
            <div className="w-full h-full rounded-full p-[3px] bg-white">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#F3E6FA] ring-1 ring-[#D6B676]/35">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgSrc}
                  alt={cat.name}
                  onError={() => {
                    if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
                  }}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Clean, Crisp Luxury Category Name Pill */}
      <div className="-mt-1 relative z-20 inline-flex items-center gap-2.5 pl-1.5 pr-4 sm:pr-5 py-1.5 rounded-full bg-white group-hover:bg-[#720156] border border-[#D6B676] group-hover:border-[#720156] shadow-[0_8px_22px_rgba(114,1,86,0.09)] group-hover:shadow-[0_12px_28px_rgba(114,1,86,0.24)] transition-all duration-300 max-w-full">
        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-b from-[#940872] via-[#720156] to-[#52013E] group-hover:from-[#FFF4CC] group-hover:via-[#EFE1BD] group-hover:to-[#D6B676] text-white group-hover:text-[#720156] flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(114,1,86,0.28)] transition-all duration-300">
          <CategorySilhouetteIcon name={cat.name} />
        </span>
        <span className="font-sans font-semibold text-xs sm:text-[13.5px] tracking-[0.02em] text-[#2A0620] group-hover:text-[#FFFDF9] transition-colors whitespace-nowrap">
          {cat.name}
        </span>
        <ChevronRight className="w-3.5 h-3.5 text-[#C99A3B] group-hover:text-[#EFE1BD] -ml-1 transition-transform duration-300 group-hover:translate-x-0.5 shrink-0" />
      </div>
    </Link>
  );
};

// ============================================================================
// MAIN HOMEPAGE
// ============================================================================
export default function HomePage() {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [selectedHeroSize, setSelectedHeroSize] = useState<string>('1-2Y');
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const {
    categories,
    isLoading: isCategoriesLoading,
    fetchCategories,
  } = useCategoryStore();
  const [catStartIndex, setCatStartIndex] = useState(0);

  const [liveProducts, setLiveProducts] = useState<Product[]>([]);
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const [prodStartIndex, setProdStartIndex] = useState(0);
  const [bestSellerStartIndex, setBestSellerStartIndex] = useState(0);

  const [liveReviews, setLiveReviews] = useState<any[]>([]);
  const [googleReviews, setGoogleReviews] = useState<any[]>([]);
  const [googleMeta, setGoogleMeta] = useState({
    overallRating: 5.0,
    totalReviews: 9,
    googleMapsUrl: 'https://g.page/r/CTOKP0LCfhhDEAE/review',
    googleReviewUrl: 'https://g.page/r/CTOKP0LCfhhDEAE/review',
  });
  const [reviewStartIndex, setReviewStartIndex] = useState(0);
  const [reviewTouchStartX, setReviewTouchStartX] = useState<number | null>(null);

  const [igPosts, setIgPosts] = useState<any[]>([]);
  const [likedInspire, setLikedInspire] = useState<Record<string, boolean>>({});
  const [instaStartIndex, setInstaStartIndex] = useState(0);

  const stitchingSectionRef = useRef<HTMLElement | null>(null);
  const [isStitchingInView, setIsStitchingInView] = useState(false);

  const { addItem, setIsCartOpen } = useCartStore();

  useEffect(() => {
    const el = stitchingSectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsStitchingInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsStitchingInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleStitchingMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = stitchingSectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty('--mx', nx.toFixed(3));
    el.style.setProperty('--my', ny.toFixed(3));
  };

  const handleStitchingMouseLeave = () => {
    const el = stitchingSectionRef.current;
    if (!el) return;
    el.style.setProperty('--mx', '0');
    el.style.setProperty('--my', '0');
  };

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    let isMounted = true;

    const loadLiveCatalogAndReviews = async () => {
      setIsProductsLoading(true);
      let fetchedProducts: Product[] = [];
      try {
        const res = await api.get('/products?limit=24&sort=newest');
        const list = res.data?.data?.products || res.data?.data || [];
        if (Array.isArray(list)) fetchedProducts = list;
      } catch {
        fetchedProducts = [];
      }

      if (isMounted) {
        setLiveProducts(fetchedProducts);
        setIsProductsLoading(false);
      }

      let fetchedReviews: any[] = [];
      try {
        const revRes = await api.get('/reviews?limit=6');
        const revList = revRes.data?.data?.reviews || revRes.data?.data || [];
        if (Array.isArray(revList) && revList.length > 0) {
          fetchedReviews = revList;
        }
      } catch {
        // Fallback below
      }

      if (fetchedReviews.length === 0 && fetchedProducts.length > 0) {
        try {
          const productsWithReviews = fetchedProducts
            .filter((p) => (p.reviewCount || 0) > 0)
            .slice(0, 3);
          const reviewPromises = (
            productsWithReviews.length > 0 ? productsWithReviews : fetchedProducts.slice(0, 2)
          ).map((p) =>
            api
              .get(`/reviews/product/${p._id}?limit=3`)
              .then((r) => r.data?.data?.reviews || [])
              .catch(() => [])
          );
          const nested = await Promise.all(reviewPromises);
          fetchedReviews = nested.flat().slice(0, 6);
        } catch {
          fetchedReviews = [];
        }
      }

      if (isMounted) {
        setLiveReviews(fetchedReviews);
      }
    };

    const loadInstagramFeed = async () => {
      try {
        const res = await fetch('/api/instagram');
        const data = await res.json();
        if (isMounted && Array.isArray(data?.posts) && data.posts.length > 0) {
          setIgPosts(data.posts);
        }
      } catch {
        // Ignore
      }
    };

    const loadGoogleReviews = async () => {
      try {
        const res = await fetch('/api/google-reviews');
        const data = await res.json();
        if (isMounted && Array.isArray(data?.reviews) && data.reviews.length > 0) {
          setGoogleReviews(data.reviews);
          setGoogleMeta({
            overallRating: Number(data.overallRating) || 5.0,
            totalReviews: Number(data.totalReviews) || (data.reviews?.length ?? 9),
            googleMapsUrl:
              data.googleMapsUrl || 'https://g.page/r/CTOKP0LCfhhDEAE/review',
            googleReviewUrl:
              data.googleReviewUrl || 'https://g.page/r/CTOKP0LCfhhDEAE/review',
          });
        }
      } catch {
        // Ignore
      }
    };

    loadLiveCatalogAndReviews();
    loadInstagramFeed();
    loadGoogleReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  // Auto-advance hero showcase gently every 7s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % HERO_SHOWCASE_ITEMS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const activeHeroItem = HERO_SHOWCASE_ITEMS[currentHeroSlide % HERO_SHOWCASE_ITEMS.length];

  useEffect(() => {
    if (activeHeroItem?.sizes?.length) {
      setSelectedHeroSize(activeHeroItem.sizes[0]);
    }
  }, [currentHeroSlide, activeHeroItem]);

  const handleHeroAddClick = async () => {
    if (!activeHeroItem) return;
    await addItem({
      productId: String(activeHeroItem.id),
      name: activeHeroItem.name,
      slug: activeHeroItem.slug,
      image: activeHeroItem.image,
      price: Number(activeHeroItem.price),
      sku: activeHeroItem.sku,
      attributes: { Size: selectedHeroSize },
      quantity: 1,
    });
    toast.success(`${activeHeroItem.name} (${selectedHeroSize}) added to your cart!`);
    setIsCartOpen(true);
  };

  const visibleCategories =
    categories.length > 5
      ? Array.from({ length: 5 }, (_, i) => categories[(catStartIndex + i) % categories.length])
      : categories;

  const newArrivalProducts = React.useMemo(() => {
    const flagged = liveProducts.filter((p) => p.newArrival);
    const others = liveProducts.filter((p) => !p.newArrival);
    return [...flagged, ...others];
  }, [liveProducts]);

  const bestSellerProducts = React.useMemo(() => {
    const flagged = liveProducts.filter((p) => p.bestSeller);
    const others = liveProducts
      .filter((p) => !p.bestSeller)
      .slice()
      .sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    const merged = [...flagged, ...others];
    if (flagged.length === 0 && merged.length > 4) {
      return [...merged.slice(2), ...merged.slice(0, 2)];
    }
    return merged;
  }, [liveProducts]);

  const visibleNewArrivals =
    newArrivalProducts.length > 4
      ? Array.from(
          { length: 4 },
          (_, i) => newArrivalProducts[(prodStartIndex + i) % newArrivalProducts.length]
        )
      : newArrivalProducts;

  const visibleBestSellers =
    bestSellerProducts.length > 4
      ? Array.from(
          { length: 4 },
          (_, i) =>
            bestSellerProducts[(bestSellerStartIndex + i) % bestSellerProducts.length]
        )
      : bestSellerProducts;

  const allHappyReviews = React.useMemo(() => {
    const defaultGoogleReviews = [
      {
        _id: 'serp-vidhya-b',
        rating: 5,
        comment:
          "Thank you, Nalmara, for this beautiful saree! The colour shade is exactly what I expected. The quality is really good and totally worth the price. Neat packaging and on-time delivery.",
        authorBadge: 'Local Guide • 4 reviews',
        relativeTime: '3 weeks ago',
        reviewUrl: googleMeta.googleReviewUrl,
        user: { firstName: 'Vidhya', lastName: 'B', avatar: '' },
      },
      {
        _id: 'serp-ranjini-priya',
        rating: 5,
        comment:
          'Wonderful shopping experience with Nalmara Fashion! Purchased a saree for my mom — lovely design, excellent quality, reasonable price, and delivered right on time. Highly recommended!',
        authorBadge: 'Local Guide • 2 reviews',
        relativeTime: 'a month ago',
        reviewUrl: googleMeta.googleReviewUrl,
        user: { firstName: 'Ranjini', lastName: 'Priya', avatar: '' },
      },
      {
        _id: 'serp-kalai-selvi',
        rating: 5,
        comment:
          'Ordered a kurti after seeing their Instagram page and the experience was beyond expectations! The material, lining, and custom stitching were tailored perfectly to my size.',
        authorBadge: 'Verified Google Reviewer',
        relativeTime: '3 weeks ago',
        reviewUrl: googleMeta.googleReviewUrl,
        user: { firstName: 'Kalai', lastName: 'Selvi', avatar: '' },
      },
      {
        _id: 'serp-jayashree-s',
        rating: 5,
        comment:
          'Love the collection at Nalmara Fashion! Great quality, beautiful styles, and wonderful customer service. Highly recommended!',
        authorBadge: 'Local Guide • 3 reviews',
        relativeTime: '3 weeks ago',
        reviewUrl: googleMeta.googleReviewUrl,
        user: { firstName: 'Jayashree', lastName: 'S', avatar: '' },
      },
      {
        _id: 'serp-brindha-selvi',
        rating: 5,
        comment:
          "Fabric is soft, color doesn't bleed, border is neat, falls nicely when draped and delivery was on time. Value for money. Thank you Nalmara Fashion!",
        authorBadge: 'Local Guide • 2 reviews',
        relativeTime: '3 weeks ago',
        reviewUrl: googleMeta.googleReviewUrl,
        user: { firstName: 'Brindha', lastName: 'Selvi', avatar: '' },
      },
      {
        _id: 'serp-surya-k',
        rating: 5,
        comment:
          'Purchased a saree from Nalmara Fashion for my family. The quality is really good and the design is elegant. My family is so happy with the purchase.',
        authorBadge: 'Local Guide • 3 reviews',
        relativeTime: '3 weeks ago',
        reviewUrl: googleMeta.googleReviewUrl,
        user: { firstName: 'Surya', lastName: 'K', avatar: '' },
      },
    ];

    const normalizedGoogle =
      googleReviews.length > 0
        ? googleReviews.map((g: any, idx: number) => {
            const parts = String(g.authorName || 'Nalmara Patron').split(' ');
            return {
              _id: g.id || `g-rev-${idx}`,
              rating: Number(g.rating) || 5,
              comment: g.comment,
              authorBadge: g.authorBadge || 'Verified Google Review',
              relativeTime: g.relativeTime || 'Recent on Google',
              reviewUrl: g.reviewUrl || googleMeta.googleMapsUrl,
              user: {
                firstName: parts[0] || 'Nalmara',
                lastName: parts.slice(1).join(' ') || 'Customer',
                avatar: g.avatar || '',
              },
            };
          })
        : defaultGoogleReviews;

    const normalizedLive = liveReviews.map((rev: any) => ({
      ...rev,
      authorBadge: 'Verified Purchase',
      relativeTime: 'Store Review',
      reviewUrl: googleMeta.googleMapsUrl,
    }));

    return [...normalizedGoogle, ...normalizedLive];
  }, [googleReviews, liveReviews, googleMeta.googleMapsUrl, googleMeta.googleReviewUrl]);

  const displayHappyReviews = React.useMemo(
    () =>
      Array.from(
        { length: 3 },
        (_, i) => allHappyReviews[(reviewStartIndex + i) % allHappyReviews.length]
      ),
    [allHappyReviews, reviewStartIndex]
  );

  const curatedStyleInspiration = React.useMemo(
    () => [
      {
        id: 'curated-trending-sarees',
        title: 'Trending Sarees',
        image: '/images/nalmara/hd/style_photo_1_trending_hd.png',
        href: '/shop?category=sarees',
        external: false,
      },
      {
        id: 'curated-kanchi-cotton',
        title: 'Kanchi Cotton',
        image: '/images/nalmara/hd/style_photo_2_kanchi_hd.png',
        href: '/shop?category=sarees',
        external: false,
      },
      {
        id: 'curated-party-wear',
        title: 'Party Wear Dresses',
        image: '/images/nalmara/hd/style_photo_3_party_hd.png',
        href: '/shop?category=dresses',
        external: false,
      },
      {
        id: 'curated-fancy-sarees',
        title: 'Fancy Sarees',
        image: '/images/nalmara/hd/style_photo_4_fancy_hd.png',
        href: '/shop?category=sarees',
        external: false,
      },
      {
        id: 'curated-kids-fashion',
        title: 'Kids Fashion',
        image: '/images/nalmara/hd/style_photo_5_kids_hd.png',
        href: '/shop?category=kids-wear',
        external: false,
      },
    ],
    []
  );

  const styleInspirationList = React.useMemo(() => {
    if (igPosts && igPosts.length > 0) {
      const igMapped = igPosts.map((post: any) => ({
        id: String(post.id),
        title: post.title || 'Nalmara Lookbook',
        image: resolveMediaUrl(post.image),
        href: post.permalink || 'https://www.instagram.com/nalmarafashion',
        external: true,
      }));
      return [...curatedStyleInspiration, ...igMapped];
    }
    return curatedStyleInspiration;
  }, [igPosts, curatedStyleInspiration]);

  const visibleStyleInspiration = React.useMemo(
    () =>
      Array.from(
        { length: 5 },
        (_, i) => styleInspirationList[(instaStartIndex + i) % styleInspirationList.length]
      ),
    [styleInspirationList, instaStartIndex]
  );

  return (
    <div className="bg-[#FCFBFD] text-[#1E1326] w-full max-w-full overflow-x-hidden font-sans">
      {/* ================================================================= */}
      {/* 01. FULL-BLEED ROYAL HERO BANNER — #720156 & LIGHT GOLD           */}
      {/* ================================================================= */}
      <section className="relative w-full h-[330px] sm:h-[420px] md:h-[600px] lg:h-[680px] xl:h-[740px] bg-[#FFF6DF] overflow-hidden border-b border-[#EFE4EB]">
        {/* Full-Bleed Hero Background Image (Model Right, Open Glowing Canvas Left on All Screens) */}
        <Image
          src="/images/nalmara/hero_imperial_bg.jpg"
          alt={activeHeroItem.name}
          fill
          priority
          unoptimized
          className="object-cover object-[76%_top] sm:object-[72%_top] md:object-center lg:object-right-top select-none"
        />

        {/* Soft Left Cream-Gold Veil for Crisp Legibility on Mobile & Desktop */}
        <div
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(90deg, rgba(255, 247, 228, 0.94) 0%, rgba(255, 247, 228, 0.80) 44%, rgba(255, 247, 228, 0.18) 62%, rgba(255, 247, 228, 0) 76%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{
            background:
              'radial-gradient(ellipse at 28% 50%, rgba(255, 249, 232, 0.72) 0%, rgba(255, 246, 223, 0.35) 38%, rgba(255, 246, 223, 0) 64%)',
          }}
        />

        {/* Left-Aligned Centered Editorial Content Overlay (Mobile + Tablet + Desktop) */}
        <div className="relative z-10 max-w-7xl mx-auto h-full px-3.5 sm:px-8 lg:px-14 flex items-center">
          <div
            key={`hero-copy-${activeHeroItem.id}`}
            className="w-[58%] sm:w-[54%] md:w-[54%] lg:w-[50%] flex flex-col items-center text-center animate-hero-fade -mt-3 md:mt-0"
          >
            {/* Minimalist Gold Crown + Flanking Hairline Rules */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 md:gap-3 w-full max-w-[140px] sm:max-w-[220px] md:max-w-[300px] mb-1.5 sm:mb-2.5 md:mb-3">
              <span className="h-[1px] md:h-[1.2px] flex-1 bg-gradient-to-r from-transparent to-[#C99A3B]" />
              <span className="w-1 h-1 md:w-1.5 md:h-1.5 rotate-45 bg-[#C99A3B]" />
              <svg
                viewBox="0 0 64 40"
                fill="none"
                className="w-7 sm:w-10 md:w-12 lg:w-14 h-auto shrink-0 drop-shadow-[0_2px_6px_rgba(180,130,30,0.28)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroCrownUnified" x1="0" y1="0" x2="64" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F5DA8D" />
                    <stop offset="50%" stopColor="#C9962C" />
                    <stop offset="100%" stopColor="#946711" />
                  </linearGradient>
                </defs>
                <path
                  d="M8 31L4 13L19 21L32 7L45 21L60 13L56 31H8Z"
                  fill="url(#heroCrownUnified)"
                />
                <circle cx="32" cy="5" r="2.6" fill="#D6A63E" />
                <circle cx="19" cy="15" r="1.8" fill="#E6BE5A" />
                <circle cx="45" cy="15" r="1.8" fill="#E6BE5A" />
                <circle cx="4" cy="11" r="2.2" fill="#D6A63E" />
                <circle cx="60" cy="11" r="2.2" fill="#D6A63E" />
                <rect x="8" y="33" width="48" height="3.2" rx="1.6" fill="url(#heroCrownUnified)" />
              </svg>
              <span className="w-1 h-1 md:w-1.5 md:h-1.5 rotate-45 bg-[#C99A3B]" />
              <span className="h-[1px] md:h-[1.2px] flex-1 bg-gradient-to-l from-transparent to-[#C99A3B]" />
            </div>

            {/* Bold #720156 Serif Main Line + Flowing Luminous Gold Signature Line */}
            <h1 className="flex flex-col items-center leading-none">
              <span className="font-serif font-bold text-[22px] sm:text-4xl md:text-5xl lg:text-[62px] xl:text-[72px] text-[#720156] tracking-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]">
                {activeHeroItem.titleMain}
              </span>
              <span className="font-signature text-[30px] sm:text-5xl md:text-6xl lg:text-[78px] xl:text-[90px] leading-[1.06] bg-gradient-to-b from-[#E5B84B] via-[#C69228] to-[#946711] bg-clip-text text-transparent px-1 sm:px-2 -mt-1 md:-mt-2 lg:-mt-3 drop-shadow-[0_2px_10px_rgba(180,130,30,0.18)]">
                {activeHeroItem.titleAccent}
              </span>
            </h1>

            {/* Graceful Curved Gold Brush Underline */}
            <svg
              viewBox="0 0 320 16"
              fill="none"
              className="w-28 sm:w-44 md:w-60 lg:w-72 h-2.5 sm:h-3 md:h-4 -mt-0.5 md:-mt-1.5 mb-2 sm:mb-3 md:mb-4"
              aria-hidden="true"
            >
              <path
                d="M12 12 C105 2, 215 2, 308 10"
                stroke="url(#heroCrownUnified)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* Clean Centered Editorial Subtitle */}
            <p className="font-serif text-[10.5px] sm:text-xs md:text-base lg:text-[19px] text-[#3B0B2E] font-medium max-w-[200px] sm:max-w-xs md:max-w-md leading-snug md:leading-relaxed line-clamp-2 sm:line-clamp-none">
              {activeHeroItem.description}
            </p>

            {/* Dual Pill CTA Buttons */}
            <div className="mt-3 sm:mt-5 md:mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4">
              <Link
                href="/shop"
                className="group px-3.5 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3.5 rounded-full bg-gradient-to-b from-[#8A0269] via-[#720156] to-[#52013D] hover:from-[#9A0375] hover:to-[#450133] text-white text-[10px] sm:text-xs md:text-sm font-sans font-semibold tracking-wide inline-flex items-center gap-1.5 md:gap-2.5 shadow-[0_8px_20px_rgba(114,1,86,0.32)] transition-all hover:-translate-y-0.5"
              >
                <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
                <span>Shop Collection</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={handleHeroAddClick}
                className="px-3.5 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3.5 rounded-full border border-[#720156] md:border-[1.5px] bg-[#FFFDF8]/75 hover:bg-[#720156] text-[#720156] hover:text-white text-[10px] sm:text-xs md:text-sm font-sans font-semibold tracking-wide inline-flex items-center gap-1.5 md:gap-2.5 backdrop-blur-xs transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4">
                  <path d="M12 6a2 2 0 1 0-2-2" strokeLinecap="round" />
                  <path d="M12 6v2l8 6.5a1.5 1.5 0 0 1-.9 2.7H4.9a1.5 1.5 0 0 1-.9-2.7L12 8Z" strokeLinejoin="round" />
                </svg>
                <span>Add to Bag</span>
              </button>
            </div>
          </div>
        </div>

        {/* Minimal Floating Prev / Next Controls (sm+ so mobile left text stays completely unobstructed) */}
        <button
          type="button"
          onClick={() =>
            setCurrentHeroSlide(
              (prev) =>
                (prev - 1 + HERO_SHOWCASE_ITEMS.length) % HERO_SHOWCASE_ITEMS.length
            )
          }
          aria-label="Previous look"
          className="hidden sm:flex absolute left-4 md:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/85 hover:bg-[#720156] text-[#720156] hover:text-white border border-[#D6B676]/45 shadow-md items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() =>
            setCurrentHeroSlide((prev) => (prev + 1) % HERO_SHOWCASE_ITEMS.length)
          }
          aria-label="Next look"
          className="hidden sm:flex absolute right-4 md:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/85 hover:bg-[#720156] text-[#720156] hover:text-white border border-[#D6B676]/45 shadow-md items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Minimal Bottom Pagination Dots */}
        <div className="absolute bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/75 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#D6B676]/40 shadow-xs">
          {HERO_SHOWCASE_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentHeroSlide(idx)}
              aria-label={`View ${item.name}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === currentHeroSlide
                  ? 'w-6 bg-[#720156]'
                  : 'w-1.5 bg-[#D6B676] hover:bg-[#720156]/60'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 02. SHOP BY CATEGORY (EXACT REFERENCE CIRCLE ELEMENTOR STYLE)     */}
      {/* ================================================================= */}
      <section className="relative w-full bg-white py-8 sm:py-11 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Dual-Tone "Shop by Category" Heading */}
          <div className="flex flex-col items-center text-center mb-6 sm:mb-8">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-none">
              <span className="text-[#26041E]">Shop by </span>
              <span className="italic font-semibold text-[#720156]">Category</span>
            </h2>

            {/* Graceful Gold Ribbon Flourish Under Heading */}
            <svg
              viewBox="0 0 240 16"
              fill="none"
              className="w-40 sm:w-52 h-3.5 mt-1.5"
              aria-hidden="true"
            >
              <path
                d="M8 11 C55 1, 95 14, 145 7 C180 2, 210 13, 234 9"
                stroke="#D6B676"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 5-Column Category Circles Row with Clean Side Arrows */}
          <div className="relative px-1 md:px-10">
            {categories.length > 5 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setCatStartIndex(
                      (prev) => (prev - 1 + categories.length) % categories.length
                    )
                  }
                  aria-label="Previous categories"
                  className="hidden md:flex absolute left-0 top-[102px] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white hover:bg-[#720156] text-[#720156] hover:text-white border border-[#E5D4DF] shadow-sm items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCatStartIndex((prev) => (prev + 1) % categories.length)
                  }
                  aria-label="Next categories"
                  className="hidden md:flex absolute right-0 top-[102px] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white hover:bg-[#720156] text-[#720156] hover:text-white border border-[#E5D4DF] shadow-sm items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {isCategoriesLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-7 justify-items-center">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-3">
                    <div className="w-40 h-40 sm:w-48 sm:h-48 lg:w-[185px] lg:h-[185px] rounded-full bg-[#F5EBF2] animate-pulse" />
                    <div className="h-9 w-36 rounded-full bg-[#F5EBF2] animate-pulse" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-4 sm:gap-6 justify-items-center">
                {visibleCategories.map((cat) => (
                  <CategoryCard key={cat._id} cat={cat} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 03. OUR STITCHING SERVICES (EXACT ROYAL BOUTIQUE COUTURE SHOWCASE)*/}
      {/* ================================================================= */}
      <section
        ref={stitchingSectionRef}
        onMouseMove={handleStitchingMouseMove}
        onMouseLeave={handleStitchingMouseLeave}
        className={`relative w-full pt-10 pb-11 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16 overflow-hidden border-y border-[#E9D5AC] ${
          isStitchingInView ? 'atelier-in-view' : ''
        }`}
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        {/* Warm Golden Atelier Ambient Bokeh Glows */}
        <div
          className="pointer-events-none absolute -top-16 left-[10%] w-96 h-96 rounded-full blur-3xl opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(255,250,235,0.95) 0%, rgba(244,218,162,0.28) 55%, transparent 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 right-[8%] w-96 h-96 rounded-full blur-3xl opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(242,213,158,0.34) 0%, rgba(164,45,134,0.08) 60%, transparent 100%)',
          }}
        />

        {/* Subtle Floating Golden Sparkle Bokeh Dots Behind Top-Left */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute top-10 left-[14%] w-40 h-40 z-0 opacity-65"
        >
          <span className="absolute top-3 left-6 w-2.5 h-2.5 rounded-full bg-[#FBE5AE] blur-[1px]" />
          <span className="absolute top-12 left-16 w-4 h-4 rounded-full bg-[#FFF4D6] blur-[2px]" />
          <span className="absolute top-20 left-4 w-3 h-3 rounded-full bg-[#F5D68E] blur-[1.5px]" />
          <span className="absolute top-28 left-20 w-2 h-2 rounded-full bg-[#FFF7E2] blur-[1px]" />
          <span className="absolute top-6 left-28 w-3.5 h-3.5 rounded-full bg-[#FAE4AF] blur-[2px]" />
        </div>

        {/* Top-Left: Draped Purple & Gold Silk Brocade Mannequin */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden lg:block absolute -top-3 -left-2 xl:left-0 z-[2] w-40 lg:w-48 xl:w-56 2xl:w-64 atelier-parallax-tl"
        >
          <div className="atelier-reveal" style={{ transitionDelay: '80ms' }}>
            <div className="relative animate-atelier-mannequin">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nalmara/atelier_mannequin.png"
                alt=""
                className="w-full h-auto object-contain drop-shadow-[0_14px_24px_rgba(78,12,56,0.22)]"
              />
            </div>
          </div>
        </div>

        {/* Top-Right: Royal Purple Silk Drape with Cream Blossoms & Gold Ribbons */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute top-0 right-0 z-[2] w-48 sm:w-60 lg:w-72 xl:w-[340px] 2xl:w-[390px] atelier-parallax-tr"
        >
          <div className="atelier-reveal" style={{ transitionDelay: '120ms' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/nalmara/stitching_top_right_drape.png"
              alt=""
              className="w-full h-auto object-contain drop-shadow-[0_12px_22px_rgba(74,10,58,0.22)]"
            />
          </div>
        </div>

        {/* Bottom-Left: Purple & White Floral Bouquet with Gold Swirls */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute bottom-0 left-0 z-[2] w-36 sm:w-44 lg:w-56 xl:w-64 2xl:w-72 atelier-parallax-bl"
        >
          <div className="atelier-reveal" style={{ transitionDelay: '180ms' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/nalmara/stitching_bottom_left_floral.png"
              alt=""
              className="w-full h-auto object-contain drop-shadow-[0_8px_16px_rgba(74,10,58,0.18)]"
            />
          </div>
        </div>

        {/* Bottom-Right: Royal Purple Blossom Cluster with Gold Swirls */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute bottom-0 right-0 z-[2] w-36 sm:w-44 lg:w-52 xl:w-60 2xl:w-[272px] atelier-parallax-br"
        >
          <div className="atelier-reveal" style={{ transitionDelay: '220ms' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/nalmara/stitching_bottom_right_floral.png"
              alt=""
              className="w-full h-auto object-contain drop-shadow-[0_8px_16px_rgba(74,10,58,0.18)]"
            />
          </div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Royal Centered Editorial Header */}
          <div className="atelier-reveal flex flex-col items-center text-center max-w-3xl mx-auto mb-7 sm:mb-9">
            {/* Gold Crown Emblem with Flanking Hairlines & Dots */}
            <div className="flex items-center justify-center gap-3 w-full max-w-[320px] mb-1">
              <div className="flex items-center flex-1 gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9A744] shrink-0" />
                <span className="h-[1.2px] flex-1 bg-gradient-to-r from-[#D9A744] via-[#E5BE67] to-[#C8922E]" />
              </div>
              <svg viewBox="0 0 64 40" fill="none" className="w-10 sm:w-11 h-auto shrink-0 drop-shadow-[0_2px_4px_rgba(168,116,24,0.3)]" aria-hidden="true">
                <defs>
                  <linearGradient id="stitchRoyalCrown" x1="32" y1="4" x2="32" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFF0B8" />
                    <stop offset="42%" stopColor="#E4B34C" />
                    <stop offset="78%" stopColor="#C48A22" />
                    <stop offset="100%" stopColor="#9E6A12" />
                  </linearGradient>
                </defs>
                <path
                  d="M11 30L6.5 13L18.5 21L24.5 9.5L32 19L39.5 9.5L45.5 21L57.5 13L53 30H11Z"
                  fill="url(#stitchRoyalCrown)"
                  stroke="#9C6B16"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
                <rect x="11.5" y="31.5" width="41" height="4" rx="2" fill="url(#stitchRoyalCrown)" stroke="#9C6B16" strokeWidth="0.7" />
                <circle cx="6.5" cy="10.5" r="2" fill="#F2CB6E" />
                <circle cx="24.5" cy="7.5" r="2.1" fill="#F7DA88" />
                <circle cx="32" cy="5.5" r="2.6" fill="#FFF0B8" />
                <circle cx="39.5" cy="7.5" r="2.1" fill="#F7DA88" />
                <circle cx="57.5" cy="10.5" r="2" fill="#F2CB6E" />
                <circle cx="32" cy="25" r="2" fill="#FFF4CC" />
              </svg>
              <div className="flex items-center flex-1 gap-1.5">
                <span className="h-[1.2px] flex-1 bg-gradient-to-l from-[#D9A744] via-[#E5BE67] to-[#C8922E]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9A744] shrink-0" />
              </div>
            </div>

            {/* Title Flanked by Ornate Gold Scroll Flourishes */}
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              {/* Left Ornamental Gold Flourish */}
              <svg viewBox="0 0 96 32" fill="none" className="hidden sm:block w-16 md:w-20 lg:w-24 h-auto shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="flourishGoldL" x1="0" y1="16" x2="96" y2="16" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#B88326" />
                    <stop offset="50%" stopColor="#E9C265" />
                    <stop offset="100%" stopColor="#C9922F" />
                  </linearGradient>
                </defs>
                <path
                  d="M92 16C78 16 70 10 56 10C44 10 38 18 24 18C14 18 8 14 6 10C4 7 8 4 12 6C16 8 15 13 10 14"
                  stroke="url(#flourishGoldL)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M84 16C72 18 64 25 50 24C40 23.5 34 19 26 21C20 22.5 18 27 23 28C27 29 29 25 26 23"
                  stroke="url(#flourishGoldL)"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M66 13C60 7 51 4 42 7C49 9 56 11 63 14Z"
                  fill="url(#flourishGoldL)"
                />
                <circle cx="91" cy="16" r="2.2" fill="#D4A03C" />
              </svg>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-[46px] lg:text-[52px] font-bold tracking-[-0.015em] leading-[1.08] text-[#4A0D3F]">
                <span>Our Stitching </span>
                <span className="italic font-semibold text-[#5E0E4F]">Services</span>
              </h2>

              {/* Right Ornamental Gold Flourish (Mirrored) */}
              <svg viewBox="0 0 96 32" fill="none" className="hidden sm:block w-16 md:w-20 lg:w-24 h-auto shrink-0 scale-x-[-1]" aria-hidden="true">
                <defs>
                  <linearGradient id="flourishGoldR" x1="0" y1="16" x2="96" y2="16" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#B88326" />
                    <stop offset="50%" stopColor="#E9C265" />
                    <stop offset="100%" stopColor="#C9922F" />
                  </linearGradient>
                </defs>
                <path
                  d="M92 16C78 16 70 10 56 10C44 10 38 18 24 18C14 18 8 14 6 10C4 7 8 4 12 6C16 8 15 13 10 14"
                  stroke="url(#flourishGoldR)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M84 16C72 18 64 25 50 24C40 23.5 34 19 26 21C20 22.5 18 27 23 28C27 29 29 25 26 23"
                  stroke="url(#flourishGoldR)"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M66 13C60 7 51 4 42 7C49 9 56 11 63 14Z"
                  fill="url(#flourishGoldR)"
                />
                <circle cx="91" cy="16" r="2.2" fill="#D4A03C" />
              </svg>
            </div>

            {/* Italic Serif Subtitle */}
            <p className="font-serif italic text-[14.5px] sm:text-[16.5px] lg:text-[18px] font-medium text-[#2E1420] mt-2 leading-[1.45] max-w-[600px]">
              Your design, our craft — custom-stitched to your exact measurements with pure premium finishing.
            </p>

            {/* Bottom Triple-Diamond Gold Divider */}
            <div className="flex items-center justify-center gap-2 mt-2.5 w-full max-w-[260px]">
              <span className="h-[1.2px] flex-1 bg-gradient-to-r from-transparent via-[#D9A744] to-[#C8922E]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D4A03C]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#F7DF92] via-[#D6A03B] to-[#A6721A] shadow-[0_0_6px_rgba(214,160,59,0.5)]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#D4A03C]" />
              <span className="h-[1.2px] flex-1 bg-gradient-to-l from-transparent via-[#D9A744] to-[#C8922E]" />
            </div>
          </div>

          {/* 3 Luxury Couture Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 xl:gap-7 items-stretch">
            {STITCHING_SERVICE_GROUPS.map((group, groupIdx) => (
              <div
                key={group.title}
                className="atelier-reveal"
                style={{ transitionDelay: `${90 + groupIdx * 110}ms` }}
              >
                <div className="group atelier-card-sheen relative h-full rounded-[24px] bg-gradient-to-b from-[#FFFDF9] via-[#FFFBF5] to-[#FDF5E8] border-[1.5px] border-[#DFBE76] shadow-[0_14px_38px_-8px_rgba(125,82,30,0.18),0_2px_10px_rgba(223,190,118,0.2)] hover:shadow-[0_24px_50px_-10px_rgba(92,15,72,0.22)] hover:-translate-y-1.5 transition-all duration-500 ease-out overflow-hidden flex flex-col">
                  {/* Top Editorial Photo with Graceful Gold-Trimmed Curve */}
                  <Link
                    href={group.href}
                    className="relative h-[210px] sm:h-[228px] xl:h-[236px] w-full overflow-hidden bg-[#F5E7DC] block shrink-0"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={group.image}
                      alt={group.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${group.imagePosition}`}
                    />

                    {/* Soft Warm Vignette */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2A0520]/20 via-transparent to-[#2A0520]/15" />

                    {/* Top-Left Connected Gold Circle Number + Plum Pill Badge */}
                    <div className="absolute top-3 left-3 z-20 inline-flex items-center rounded-full bg-[#4A0B3E]/95 border border-[#E7C26B]/85 shadow-[0_4px_12px_rgba(38,4,30,0.35)] p-[2px] pr-3.5">
                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FCE8A6] via-[#E1B24C] to-[#BA8320] text-[#35072B] font-serif font-bold text-[12.5px] flex items-center justify-center shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]">
                        {group.badgeNum}
                      </span>
                      <span className="ml-2 inline-flex items-center gap-1.5 text-[11.5px] sm:text-[12px] font-sans font-medium tracking-[0.02em] text-[#FFFDF7]">
                        <span className="w-1 h-1 rounded-full bg-[#F5D688]" />
                        <span>{group.badgeLabel}</span>
                      </span>
                    </div>

                    {/* Graceful Concave Arch-Wave Transition into Ivory Card Body + Metallic Gold Rim */}
                    <svg
                      viewBox="0 0 400 54"
                      preserveAspectRatio="none"
                      fill="none"
                      className="pointer-events-none absolute -bottom-[1px] inset-x-0 w-full h-[38px] sm:h-[42px] z-10"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id={`coutureWaveRim-${groupIdx}`} x1="0" y1="18" x2="400" y2="18" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#C8932E" />
                          <stop offset="30%" stopColor="#F5DC8E" />
                          <stop offset="62%" stopColor="#D6A03B" />
                          <stop offset="100%" stopColor="#F2D27C" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 0 8 C 95 44, 305 44, 400 8 L 400 54 L 0 54 Z"
                        fill="#FFFDF9"
                      />
                      <path
                        d="M 0 8 C 95 44, 305 44, 400 8"
                        stroke={`url(#coutureWaveRim-${groupIdx})`}
                        strokeWidth="3.2"
                        fill="none"
                      />
                    </svg>
                  </Link>

                  {/* Card Content Body */}
                  <div className="relative z-10 px-4 sm:px-5 pt-0 pb-5 flex flex-col justify-between flex-1 bg-gradient-to-b from-[#FFFDF9] via-[#FFFBF5] to-[#FDF5E8]">
                    <div>
                      {/* Overlapping Deep Plum Medallion Icon + Title & Gold Subtitle */}
                      <div className="flex items-start gap-3 mb-4 relative z-20">
                        <div className="-mt-10 w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-full bg-[radial-gradient(circle_at_35%_28%,#A1147E_0%,#6D0852_58%,#3E032F_100%)] border-[2.5px] border-[#E7C26B] ring-[3px] ring-[#FFFDF9] shadow-[0_8px_20px_rgba(88,6,66,0.34)] flex items-center justify-center shrink-0 text-white group-hover:scale-105 transition-transform duration-300">
                          {groupIdx === 0 ? (
                            <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                              <path d="M12.5 8.5L18 14L23.5 8.5L29.5 12L27.5 19L24.2 17.8V27.2H11.8V17.8L8.5 19L6.5 12L12.5 8.5Z" />
                              <path d="M18 14V27.2" />
                              <path d="M12 24.2H24" strokeOpacity="0.8" />
                              <path d="M14.5 19H16M20 19H21.5" strokeOpacity="0.85" />
                            </svg>
                          ) : groupIdx === 1 ? (
                            <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                              <path d="M14.5 6.5L18 9.8L21.5 6.5L23.2 10.2L20.8 14.8L27.5 29H8.5L15.2 14.8L12.8 10.2L14.5 6.5Z" />
                              <path d="M15.2 14.8H20.8" />
                              <path d="M18 14.8V29M14.2 29L16.4 14.8M21.8 29L19.6 14.8" strokeOpacity="0.7" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                              <circle cx="18" cy="19" r="8.2" />
                              <path d="M10.2 17C11.4 12.2 14.6 10.2 18 10.2C21.4 10.2 24.6 12.2 25.8 17" />
                              <path d="M11 16C13.8 15.2 16 13.5 18 11.4C20 13.5 22.2 15.2 25 16" />
                              <path d="M9.8 18.2C7.8 19 7.8 22 9.8 23.2M26.2 18.2C28.2 19 28.2 22 26.2 23.2" />
                              <circle cx="15" cy="19" r="0.95" fill="currentColor" stroke="none" />
                              <circle cx="21" cy="19" r="0.95" fill="currentColor" stroke="none" />
                              <path d="M15.4 22.4C16.7 23.7 19.3 23.7 20.6 22.4" />
                              <path d="M16.5 10.2C17.2 7.8 20.2 7.8 20.2 10.4" />
                            </svg>
                          )}
                        </div>

                        <div className="min-w-0 -mt-1.5">
                          <h3 className="font-serif text-[19px] xl:text-[21px] 2xl:text-[22px] font-bold text-[#480B3D] leading-tight tracking-[-0.01em]">
                            {group.title}
                          </h3>
                          <p className="font-sans text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.11em] text-[#B38028] mt-0.5 leading-snug">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Soft Blush Pill Service Rows */}
                      {group.layout === 'single' ? (
                        <ul className="space-y-2">
                          {group.items.map((item) => (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                className="group/item flex items-center justify-between gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#FAF0F1] via-[#F9EEF0] to-[#F7EAEF] hover:from-[#6A0C51] hover:to-[#4B0739] border border-[#F1DFE4] hover:border-[#6A0C51] text-[13.5px] font-sans font-medium text-[#2A1120] hover:text-white transition-all duration-200"
                              >
                                <span className="flex items-center gap-3 min-w-0">
                                  <span className="text-[#6B1253] group-hover/item:text-[#F6DC8E] flex items-center justify-center shrink-0 transition-colors">
                                    <StitchingItemMiniIcon icon={item.icon} />
                                  </span>
                                  <span className="leading-snug truncate">{item.label}</span>
                                </span>
                                <ChevronRight className="w-4 h-4 text-[#7C3C5E] group-hover/item:text-[#F6DC8E] group-hover/item:translate-x-0.5 shrink-0 transition-all" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="space-y-2">
                          <ul className="grid grid-cols-2 gap-2">
                            {group.items.map((item) => (
                              <li key={item.label}>
                                  <Link
                                    href={item.href}
                                    className="group/item flex items-center justify-between gap-1 px-2.5 xl:px-3 py-2.5 rounded-full bg-gradient-to-r from-[#FAF0F1] via-[#F9EEF0] to-[#F7EAEF] hover:from-[#6A0C51] hover:to-[#4B0739] border border-[#F1DFE4] hover:border-[#6A0C51] text-[12.5px] xl:text-[13px] font-sans font-medium text-[#2A1120] hover:text-white transition-all duration-200"
                                  >
                                    <span className="flex items-center gap-1.5 min-w-0">
                                      <span className="text-[#6B1253] group-hover/item:text-[#F6DC8E] flex items-center justify-center shrink-0 transition-colors">
                                        <StitchingItemMiniIcon icon={item.icon} />
                                      </span>
                                      <span className="leading-tight truncate">{item.label}</span>
                                    </span>
                                    <ChevronRight className="w-3.5 h-3.5 text-[#7C3C5E] group-hover/item:text-[#F6DC8E] group-hover/item:translate-x-0.5 shrink-0 transition-all" />
                                  </Link>
                              </li>
                            ))}
                          </ul>

                          {/* Signature Warm Golden Banner Pill with Sewing Machine Icon */}
                          {group.extraItem && (
                            <Link
                              href={group.extraItem.href}
                              className="group/item flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#F4DFB2] via-[#F8E7C1] to-[#F2D9A6] hover:from-[#6A0C51] hover:to-[#4B0739] border border-[#E5C480] hover:border-[#6A0C51] text-[12.5px] sm:text-[13px] font-sans font-semibold text-[#3B0C31] hover:text-white shadow-[0_2px_8px_rgba(184,132,38,0.14)] transition-all duration-200"
                            >
                              <svg
                                viewBox="0 0 28 24"
                                fill="none"
                                className="w-5 h-5 text-[#4A0D3F] group-hover/item:text-[#F6DC8E] shrink-0 transition-colors"
                                aria-hidden="true"
                              >
                                <path
                                  d="M4 19.5H24V21.5H4V19.5Z"
                                  fill="currentColor"
                                />
                                <path
                                  d="M7 19.5V11C7 8.8 8.8 7 11 7H20.5C22.2 7 23.5 8.3 23.5 10V19.5H19V11.5H11.5V14.5H9.5V19.5H7Z"
                                  fill="currentColor"
                                />
                                <path d="M10.5 14.5V17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                <circle cx="24.5" cy="11" r="1.7" fill="currentColor" />
                                <rect x="13" y="4.5" width="3" height="2.5" rx="0.8" fill="currentColor" />
                              </svg>
                              <span className="leading-snug truncate">{group.extraItem.label}</span>
                            </Link>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Deep Glossy Plum "Explore Services →" Pill Button with Gold Circle Arrow */}
                    <div className="mt-5 flex items-center justify-center">
                      <Link
                        href={group.href}
                        className="group/btn inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-gradient-to-b from-[#6C1154] via-[#4C063A] to-[#2E0223] hover:from-[#801564] hover:via-[#5C0947] hover:to-[#3A032C] border-[1.5px] border-[#E7C26B] text-[#FFFDF8] text-[13px] sm:text-[13.5px] font-sans font-semibold tracking-[0.02em] shadow-[0_8px_20px_rgba(74,9,57,0.38),0_0_12px_rgba(231,194,107,0.32),inset_0_1px_1px_rgba(255,255,255,0.28)] transition-all duration-300"
                      >
                        <span>Explore Services</span>
                        <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FDEAA8] via-[#E5B84B] to-[#C28A20] text-[#350529] flex items-center justify-center shadow-[0_2px_6px_rgba(0,0,0,0.25)] group-hover/btn:translate-x-0.5 transition-transform">
                          <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Centered Floating Luxury Trust Bar */}
          <div
            className="atelier-reveal mt-7 sm:mt-8 max-w-[1040px] mx-auto px-5 sm:px-8 py-3.5 rounded-2xl lg:rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF9] to-[#FDF5E7] border border-[#E7CE99] shadow-[0_12px_30px_rgba(125,82,30,0.12)]"
            style={{ transitionDelay: '320ms' }}
          >
            <div className="grid grid-cols-2 lg:flex lg:items-center lg:justify-between gap-x-4 gap-y-3 text-[12.5px] sm:text-[13.5px] font-sans font-medium text-[#3B0C31]">
              {/* 1. Exact Custom Measurements */}
              <div className="flex items-center justify-center gap-2.5">
                <svg viewBox="0 0 28 24" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <ellipse cx="10.5" cy="10.5" rx="7" ry="4.8" fill="#F6DC93" stroke="#5E0E4F" strokeWidth="1.5" />
                  <ellipse cx="10.5" cy="10.5" rx="3" ry="1.8" fill="#FFFDF8" stroke="#5E0E4F" strokeWidth="1.2" />
                  <path d="M3.5 10.5V15C3.5 17.6 6.6 19.6 10.5 19.6H23.5V14.8H14.8" fill="#F6DC93" stroke="#5E0E4F" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M16.5 14.8V17M19 14.8V17.4M21.5 14.8V17" stroke="#5E0E4F" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                <span className="leading-tight">Exact Custom Measurements</span>
              </div>

              <span className="hidden lg:block w-[1px] h-5 bg-[#DFBE76]" aria-hidden="true" />

              {/* 2. Aari & Handwork Specialists */}
              <div className="flex items-center justify-center gap-2.5">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
                  <path d="M19 4L6 19.5" stroke="#5E0E4F" strokeWidth="1.7" strokeLinecap="round" />
                  <circle cx="17.8" cy="5.4" r="1.3" fill="#FFFDF8" stroke="#5E0E4F" strokeWidth="1.2" />
                  <path d="M4.5 14C7.5 10.8 11.5 14.5 14.8 12.2C18 9.9 20.5 13 17.2 16.5C14.8 19 11.2 19 9.2 17.5" stroke="#C8922E" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span className="leading-tight">Aari &amp; Handwork Specialists</span>
              </div>

              <span className="hidden lg:block w-[1px] h-5 bg-[#DFBE76]" aria-hidden="true" />

              {/* 3. Premium Finishing */}
              <div className="flex items-center justify-center gap-2.5">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
                  <path d="M6.5 4.5H17.5L21 9.5L12 20L3 9.5L6.5 4.5Z" fill="#F7E4EF" stroke="#5E0E4F" strokeWidth="1.55" strokeLinejoin="round" />
                  <path d="M3 9.5H21M9 4.5L7.5 9.5L12 20M15 4.5L16.5 9.5L12 20" stroke="#5E0E4F" strokeWidth="1.25" strokeLinejoin="round" />
                </svg>
                <span className="leading-tight">Premium Finishing</span>
              </div>

              <span className="hidden lg:block w-[1px] h-5 bg-[#DFBE76]" aria-hidden="true" />

              {/* 4. On-Time Boutique Delivery */}
              <div className="flex items-center justify-center gap-2.5">
                <svg viewBox="0 0 28 24" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <path d="M3 7.5C3 6.7 3.7 6 4.5 6H17.5V16.5H3V7.5Z" fill="#6A0C51" />
                  <path d="M17.5 9.5H21.8L25 13V16.5H17.5V9.5Z" fill="#8A156C" />
                  <path d="M19.2 11H21.5L23.2 12.8H19.2V11Z" fill="#FFFDF8" />
                  <circle cx="8.2" cy="17.2" r="2.3" fill="#FFFDF8" stroke="#5E0E4F" strokeWidth="1.6" />
                  <circle cx="21" cy="17.2" r="2.3" fill="#FFFDF8" stroke="#5E0E4F" strokeWidth="1.6" />
                  <path d="M1 9.5H5M0.5 12.2H4" stroke="#C8922E" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <span className="leading-tight">On-Time Boutique Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 04. NEW ARRIVALS (ROYAL BOUTIQUE SHOWCASE)                        */}
      {/* ================================================================= */}
      <section className="w-full bg-white py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Royal Editorial Header with Right-Aligned Outlined "View All →" Pill */}
          <div className="relative flex flex-col items-center text-center mb-8 sm:mb-10">
            {/* Gold Crown Flanked by Warm Gold Hairlines */}
            <div className="flex items-center justify-center gap-3 w-full max-w-[260px] mb-1.5">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFBE76] to-[#D19E38]" />
              <svg
                viewBox="0 0 60 36"
                fill="none"
                className="w-8 sm:w-9 h-auto shrink-0"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="newArrivalsCrownGold" x1="30" y1="3" x2="30" y2="33" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FCE9A6" />
                    <stop offset="48%" stopColor="#DFA93C" />
                    <stop offset="100%" stopColor="#B37D19" />
                  </linearGradient>
                </defs>
                <path
                  d="M11 27L6.5 11.5L18.5 19L24 8.5L30 17.5L36 8.5L41.5 19L53.5 11.5L49 27H11Z"
                  fill="url(#newArrivalsCrownGold)"
                  stroke="#A87416"
                  strokeWidth="0.8"
                  strokeLinejoin="round"
                />
                <rect x="11.5" y="28.5" width="37" height="3.5" rx="1.75" fill="url(#newArrivalsCrownGold)" />
                <circle cx="6.5" cy="9.5" r="1.9" fill="#E8BF5B" />
                <circle cx="24" cy="6.8" r="2" fill="#F2CE72" />
                <circle cx="30" cy="5.5" r="2.3" fill="#FAE296" />
                <circle cx="36" cy="6.8" r="2" fill="#F2CE72" />
                <circle cx="53.5" cy="9.5" r="1.9" fill="#E8BF5B" />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#DFBE76] to-[#D19E38]" />
            </div>

            <p className="font-sans text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.28em] text-[#6A084E]">
              Fresh Arrivals
            </p>

            <h2 className="font-serif italic font-bold text-4xl sm:text-5xl lg:text-[54px] text-[#68074D] leading-[1.08] tracking-[-0.01em] mt-1">
              New Arrivals
            </h2>

            <p className="font-serif text-[13.5px] sm:text-[15.5px] text-[#3B2635] mt-1.5">
              Step into elegance with our latest collection
            </p>

            {/* Bottom Gold Hairline with Centered Golden Diamond */}
            <div className="flex items-center justify-center gap-2.5 mt-3 w-full max-w-[290px]">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#DFBE76] to-[#D19E38]" />
              <span className="w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#F7DE8C] via-[#D9A33A] to-[#B07B1A]" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#DFBE76] to-[#D19E38]" />
            </div>

            {/* Right-Aligned Actions: Optional Carousel Arrows + Outlined "View All →" Pill */}
            <div className="mt-4 lg:mt-0 lg:absolute lg:right-0 lg:top-[56%] lg:-translate-y-1/2 flex items-center gap-2">
              {newArrivalProducts.length > 4 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setProdStartIndex(
                        (prev) =>
                          (prev - 1 + newArrivalProducts.length) %
                          newArrivalProducts.length
                      )
                    }
                    aria-label="Previous new arrivals"
                    className="w-9 h-9 rounded-full border border-[#DFBE76] bg-white hover:bg-[#720156] hover:border-[#720156] text-[#68074D] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setProdStartIndex((prev) => (prev + 1) % newArrivalProducts.length)
                    }
                    aria-label="Next new arrivals"
                    className="w-9 h-9 rounded-full border border-[#DFBE76] bg-white hover:bg-[#720156] hover:border-[#720156] text-[#68074D] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <Link
                href="/shop?sort=newest"
                className="group/view inline-flex items-center gap-2 px-5 py-2 rounded-full border-[1.5px] border-[#720156] bg-white hover:bg-[#720156] text-[#68074D] hover:text-white text-[13px] sm:text-[13.5px] font-sans font-semibold tracking-[0.01em] transition-all duration-200"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4 group-hover/view:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {isProductsLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 xl:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[10/16] rounded-[22px] bg-[#FAF5F8] border border-[#EFE2C6] animate-pulse"
                />
              ))}
            </div>
          ) : visibleNewArrivals.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 xl:gap-6">
              {visibleNewArrivals.map((prod) => (
                <ProductCard key={prod._id} product={prod} variant="royal" />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-[#FCF9FB] rounded-[22px] border border-[#E7D4AD]">
              <p className="text-sm text-[#5B4E66]">
                Explore our complete boutique catalog in the shop.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-full bg-[#720156] text-[#F7EED7] text-xs font-semibold"
              >
                <span>Browse Shop</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 05. ROYAL GOLDEN FESTIVE COLLECTION BANNER (450PX + ELEMENTOR BG) */}
      {/* ================================================================= */}
      <section
        className="relative w-full py-10 sm:py-14 lg:py-16 px-3 sm:px-6 lg:px-8 overflow-hidden border-y border-[#D8A844]/45"
        style={{
          background:
            'linear-gradient(108deg, #430133 0%, #74065A 24%, #52023E 52%, #820965 78%, #3D012E 100%)',
        }}
      >
        {/* Top & Bottom Delicate Gold Scallop-Diamond Lace Trim */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#F5DC8E]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#F5DC8E]/80 to-transparent"
        />

        {/* Festive Luxury Elementor Decorations on Outer Royal Purple Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          {/* Ambient Magenta & Warm Candlelight Bokeh Glows */}
          <span className="absolute -top-16 -left-12 w-72 h-72 rounded-full bg-[#C9269D]/40 blur-3xl animate-atelier-orb" />
          <span
            className="absolute -bottom-20 left-[18%] w-80 h-80 rounded-full bg-[#B51789]/35 blur-3xl animate-atelier-orb"
            style={{ animationDelay: '2.5s' }}
          />
          <span className="absolute -top-14 left-[48%] w-80 h-44 rounded-full bg-[#F5C56B]/18 blur-3xl" />
          <span className="absolute -top-12 -right-12 w-72 h-72 rounded-full bg-[#D12EA4]/40 blur-3xl animate-atelier-orb" />
          <span className="absolute -bottom-16 right-[10%] w-72 h-64 rounded-full bg-[#A1127C]/40 blur-3xl" />

          {/* Elementor 1: Ornate Heritage Gold Mandala Chakra (Top-Left Outer Corner) */}
          <svg
            viewBox="0 0 260 260"
            fill="none"
            className="absolute -top-20 -left-20 w-56 sm:w-72 lg:w-80 h-auto opacity-[0.22] animate-atelier-mannequin"
          >
            <defs>
              <linearGradient id="festiveMandalaGoldL" x1="0" y1="0" x2="260" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF0B8" />
                <stop offset="50%" stopColor="#DDA83F" />
                <stop offset="100%" stopColor="#9C6A14" />
              </linearGradient>
            </defs>
            <circle cx="130" cy="130" r="118" stroke="url(#festiveMandalaGoldL)" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle cx="130" cy="130" r="96" stroke="url(#festiveMandalaGoldL)" strokeWidth="1.4" />
            <circle cx="130" cy="130" r="68" stroke="url(#festiveMandalaGoldL)" strokeWidth="1" strokeDasharray="2 5" />
            <circle cx="130" cy="130" r="40" stroke="url(#festiveMandalaGoldL)" strokeWidth="1.3" />
            {Array.from({ length: 12 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 30} 130 130)`}>
                <path
                  d="M130 34 C140 56 142 74 130 92 C118 74 120 56 130 34 Z"
                  stroke="url(#festiveMandalaGoldL)"
                  strokeWidth="1.2"
                  fill="#F5DC8E"
                  fillOpacity="0.12"
                />
                <circle cx="130" cy="22" r="2.6" fill="#FBE5A2" />
              </g>
            ))}
          </svg>

          {/* Elementor 2: Ornate Heritage Gold Mandala Chakra (Bottom-Right Outer Corner) */}
          <svg
            viewBox="0 0 260 260"
            fill="none"
            className="absolute -bottom-24 -right-20 w-56 sm:w-72 lg:w-80 h-auto opacity-[0.22] animate-atelier-cushion"
          >
            <defs>
              <linearGradient id="festiveMandalaGoldR" x1="0" y1="0" x2="260" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFF0B8" />
                <stop offset="50%" stopColor="#DDA83F" />
                <stop offset="100%" stopColor="#9C6A14" />
              </linearGradient>
            </defs>
            <circle cx="130" cy="130" r="118" stroke="url(#festiveMandalaGoldR)" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle cx="130" cy="130" r="96" stroke="url(#festiveMandalaGoldR)" strokeWidth="1.4" />
            <circle cx="130" cy="130" r="68" stroke="url(#festiveMandalaGoldR)" strokeWidth="1" strokeDasharray="2 5" />
            <circle cx="130" cy="130" r="40" stroke="url(#festiveMandalaGoldR)" strokeWidth="1.3" />
            {Array.from({ length: 12 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 30} 130 130)`}>
                <path
                  d="M130 34 C140 56 142 74 130 92 C118 74 120 56 130 34 Z"
                  stroke="url(#festiveMandalaGoldR)"
                  strokeWidth="1.2"
                  fill="#F5DC8E"
                  fillOpacity="0.12"
                />
                <circle cx="130" cy="22" r="2.6" fill="#FBE5A2" />
              </g>
            ))}
          </svg>

          {/* Elementor 3: Hanging Golden Festive Toran & Glowing Lantern Drops (Top-Left) */}
          <svg
            viewBox="0 0 220 130"
            fill="none"
            className="hidden md:block absolute top-0 left-3 xl:left-8 w-44 xl:w-56 h-auto opacity-85"
          >
            <defs>
              <linearGradient id="toranGoldL" x1="0" y1="0" x2="220" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FCE79C" />
                <stop offset="55%" stopColor="#D7A13B" />
                <stop offset="100%" stopColor="#F8DE8B" />
              </linearGradient>
            </defs>
            {/* Swag Chain Curve */}
            <path
              d="M 4 0 Q 55 34, 110 10 Q 165 34, 216 0"
              stroke="url(#toranGoldL)"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />
            {/* Hanging Lantern 1 */}
            <line x1="34" y1="16" x2="34" y2="66" stroke="#E9C265" strokeWidth="1.1" />
            <path d="M26 70 Q34 58 42 70 Q34 86 26 70 Z" fill="#FBE399" stroke="#C9922B" strokeWidth="1" />
            <circle cx="34" cy="70" r="9" fill="#FFE8A3" fillOpacity="0.28" className="animate-atelier-twinkle" />
            <circle cx="34" cy="91" r="2" fill="#F5D57C" />
            {/* Hanging Lantern 2 */}
            <line x1="110" y1="10" x2="110" y2="44" stroke="#E9C265" strokeWidth="1.1" />
            <path d="M104 48 L110 40 L116 48 L110 56 Z" fill="#F8DE8B" />
            {/* Hanging Lantern 3 */}
            <line x1="176" y1="18" x2="176" y2="56" stroke="#E9C265" strokeWidth="1.1" />
            <path d="M169 60 Q176 50 183 60 Q176 74 169 60 Z" fill="#FBE399" stroke="#C9922B" strokeWidth="1" />
            <circle cx="176" cy="60" r="8" fill="#FFE8A3" fillOpacity="0.25" className="animate-atelier-twinkle" />
          </svg>

          {/* Elementor 4: Hanging Golden Festive Toran & Glowing Lantern Drops (Top-Right) */}
          <svg
            viewBox="0 0 220 130"
            fill="none"
            className="hidden md:block absolute top-0 right-3 xl:right-8 w-44 xl:w-56 h-auto opacity-85 scale-x-[-1]"
          >
            <path
              d="M 4 0 Q 55 34, 110 10 Q 165 34, 216 0"
              stroke="#E9C265"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />
            <line x1="34" y1="16" x2="34" y2="66" stroke="#E9C265" strokeWidth="1.1" />
            <path d="M26 70 Q34 58 42 70 Q34 86 26 70 Z" fill="#FBE399" stroke="#C9922B" strokeWidth="1" />
            <circle cx="34" cy="70" r="9" fill="#FFE8A3" fillOpacity="0.28" className="animate-atelier-twinkle" />
            <circle cx="34" cy="91" r="2" fill="#F5D57C" />
            <line x1="110" y1="10" x2="110" y2="44" stroke="#E9C265" strokeWidth="1.1" />
            <path d="M104 48 L110 40 L116 48 L110 56 Z" fill="#F8DE8B" />
            <line x1="176" y1="18" x2="176" y2="56" stroke="#E9C265" strokeWidth="1.1" />
            <path d="M169 60 Q176 50 183 60 Q176 74 169 60 Z" fill="#FBE399" stroke="#C9922B" strokeWidth="1" />
            <circle cx="176" cy="60" r="8" fill="#FFE8A3" fillOpacity="0.25" className="animate-atelier-twinkle" />
          </svg>

          {/* Elementor 5: Glowing Golden Diya Emblem (Bottom-Left Outer Frame) */}
          <svg
            viewBox="0 0 90 70"
            fill="none"
            className="hidden lg:block absolute bottom-3 left-5 xl:left-10 w-16 xl:w-20 h-auto opacity-85 animate-atelier-tape"
          >
            <circle cx="45" cy="22" r="18" fill="#FFD97D" fillOpacity="0.22" className="animate-atelier-twinkle" />
            <path d="M45 8 C50 16, 52 24, 45 30 C38 24, 40 16, 45 8 Z" fill="#FFE79A" />
            <path d="M45 14 C48 19, 48 24, 45 27 C42 24, 42 19, 45 14 Z" fill="#FFFFFF" fillOpacity="0.85" />
            <path
              d="M16 36 C20 50, 32 56, 45 56 C58 56, 70 50, 74 36 C64 40, 54 41, 45 41 C36 41, 26 40, 16 36 Z"
              fill="#DDA83F"
              stroke="#FCE79C"
              strokeWidth="1.2"
            />
            <ellipse cx="45" cy="58" rx="18" ry="3" fill="#B57E1A" fillOpacity="0.7" />
          </svg>

          {/* Elementor 6: Delicate Flowing Gold Silk Ribbon & Twinkling Stars */}
          <svg
            viewBox="0 0 1440 560"
            fill="none"
            preserveAspectRatio="none"
            className="hidden lg:block absolute inset-0 w-full h-full opacity-35"
          >
            <path
              d="M -20 420 C 260 490, 520 520, 760 490 C 1020 460, 1240 500, 1460 410"
              stroke="#E9C265"
              strokeWidth="1.2"
              className="animate-atelier-stitch"
            />
          </svg>

          {/* Twinkling 4-Point Festive Gold Starlights */}
          <svg viewBox="0 0 24 24" fill="none" className="absolute top-6 left-[24%] w-4 h-4 text-[#FCE69B] animate-atelier-twinkle">
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="absolute top-5 right-[26%] w-3.5 h-3.5 text-[#FFF0B8] animate-atelier-twinkle"
            style={{ animationDelay: '1.1s' }}
          >
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="absolute bottom-5 left-[44%] w-3.5 h-3.5 text-[#FCE69B] animate-atelier-twinkle"
            style={{ animationDelay: '1.8s' }}
          >
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="absolute bottom-6 right-[22%] w-4 h-4 text-[#FFF0B8] animate-atelier-twinkle"
            style={{ animationDelay: '0.6s' }}
          >
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" fill="currentColor" />
          </svg>

          {/* Crisp Floating Bokeh Light Circles Around Outer Edges */}
          <span className="absolute top-12 left-6 w-6 h-6 rounded-full bg-[#F8A5DF]/40 blur-[2px]" />
          <span className="absolute top-28 left-3 w-3.5 h-3.5 rounded-full bg-[#FCE09B]/55 blur-[1px]" />
          <span className="absolute bottom-14 left-4 w-5 h-5 rounded-full bg-[#F598D8]/35 blur-[2px]" />
          <span className="absolute top-14 right-6 w-7 h-7 rounded-full bg-[#F8A5DF]/40 blur-[2px]" />
          <span className="absolute bottom-16 right-4 w-5 h-5 rounded-full bg-[#FCD589]/45 blur-[2px]" />
        </div>

        {/* Metallic 24K Gold Rounded Frame Wrapper */}
        <div className="relative z-10 max-w-[1360px] mx-auto">
          <div className="relative p-[3px] sm:p-[3.5px] rounded-[30px] sm:rounded-[38px] bg-gradient-to-r from-[#C68D27] via-[#FFF4C2] via-45% to-[#D99F34] shadow-[0_0_40px_rgba(247,214,126,0.38),0_26px_60px_rgba(28,1,21,0.52)]">
            {/* Golden Rim Specular Sparkle Glints */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[3.5px] left-[48%] -translate-x-1/2 w-32 h-[8px] rounded-full bg-[radial-gradient(ellipse_at_center,#FFFFFF_0%,#FDE99E_45%,transparent_80%)] opacity-95 blur-[1px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[3.5px] left-[35%] -translate-x-1/2 w-32 h-[8px] rounded-full bg-[radial-gradient(ellipse_at_center,#FFFFFF_0%,#FDE99E_45%,transparent_80%)] opacity-95 blur-[1px]"
            />

            {/* Inner Rounded Golden Banner Card — Exact 450px Height */}
            <div
              className="group relative rounded-[27px] sm:rounded-[34.5px] overflow-hidden min-h-[450px] lg:h-[450px] flex items-center"
              style={{
                background:
                  'linear-gradient(105deg, #FCEBBF 0%, #FFF8E6 34%, #FDEBC0 62%, #F5D692 100%)',
              }}
            >
              {/* Delicate Double-Bezel Inset Gold Hairline Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10px] sm:inset-[12px] rounded-[20px] sm:rounded-[26px] border border-[#D8AA46]/45 z-[3]"
              />

              {/* Seamless Panoramic Golden Palace & Emerald Saree Model Backdrop */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/images/nalmara/festive_golden_banner_bg.jpg"
                  alt="Nalmara Festive Collection"
                  fill
                  unoptimized
                  className="object-cover object-[76%_12%] sm:object-[78%_12%] lg:object-[75%_12%] transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
                {/* Luminous Champagne-Ivory Blend Veil for Crisp Left Typography */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(254,243,212,0.96) 0%, rgba(255,249,232,0.91) 39%, rgba(254,239,198,0.52) 53%, rgba(254,239,198,0) 67%)',
                  }}
                />
              </div>

              {/* Bottom-Left Royal Purple & Gold Botanical Corner Filigree */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nalmara/festive_purple_gold_filigree_bl.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-1 -left-1 z-[2] w-36 sm:w-48 lg:w-56 h-auto object-contain drop-shadow-[0_8px_16px_rgba(92,8,72,0.24)]"
              />

              {/* Bottom-Center Mirrored Purple & Gold Filigree Accent */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nalmara/festive_purple_gold_filigree_bl.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none hidden lg:block absolute -bottom-1 left-[49%] -translate-x-1/2 z-[2] w-36 xl:w-40 h-auto object-contain scale-x-[-1] opacity-95 drop-shadow-[0_6px_14px_rgba(92,8,72,0.20)]"
              />

              {/* Floating Frosted Lookbook Editorial Tag (Bottom-Right) */}
              <div className="hidden lg:flex items-center gap-3 absolute bottom-6 right-7 z-20 px-4 py-2 rounded-2xl bg-[#FFFDF8]/88 backdrop-blur-md border border-[#DFB85A]/80 shadow-[0_12px_28px_rgba(58,8,44,0.18)]">
                <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0F6E42] via-[#0B5533] to-[#073B23] border-[1.5px] border-[#E7C26B] flex items-center justify-center shrink-0 shadow-inner">
                  <Sparkles className="w-3.5 h-3.5 text-[#FBE39B]" />
                </span>
                <div className="leading-tight">
                  <p className="font-serif text-[13px] font-bold text-[#480B3D]">
                    Pure Kanchipuram Silk
                  </p>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9A7125] mt-0.5">
                    Handwoven Zari Edition
                  </p>
                </div>
              </div>

              {/* Left Editorial Content Block (Balanced to Fit 450px Card Height Cleanly) */}
              <div className="relative z-10 w-full max-w-[640px] lg:max-w-[690px] pl-9 sm:pl-16 lg:pl-24 pr-6 py-8 sm:py-9 lg:py-8">
                {/* Luxury Eyebrow Pill with Mini Gold Crown + Tapered Hairlines */}
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/65 backdrop-blur-sm border border-[#DFB85C]/80 shadow-[0_2px_10px_rgba(186,136,36,0.12)]">
                    <svg
                      viewBox="0 0 36 22"
                      fill="none"
                      className="w-4 sm:w-5 h-auto shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 17.5L3.5 6.5L11.5 11.5L18 3.5L24.5 11.5L32.5 6.5L30 17.5H6Z"
                        stroke="#C48D23"
                        strokeWidth="1.6"
                        fill="#F8DF92"
                        fillOpacity="0.9"
                        strokeLinejoin="round"
                      />
                      <path d="M6.5 19.5H29.5" stroke="#C48D23" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                    <span className="font-sans text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#5C0848] whitespace-nowrap">
                      Trending Styles
                    </span>
                  </div>
                  <span className="hidden sm:block h-[1px] flex-1 max-w-[160px] bg-gradient-to-r from-[#CFA03F] via-[#DFB75B] to-transparent" />
                </div>

                {/* Dual-Font Title: Playfair Bold "Festive" + Sweeping Script "Collection" */}
                <h2 className="mt-2.5 sm:mt-3 flex flex-wrap items-baseline leading-none text-[#5B0847] drop-shadow-[0_2px_12px_rgba(255,250,235,0.85)]">
                  <span className="font-serif font-bold text-4xl sm:text-5xl lg:text-[64px] xl:text-[70px] tracking-[-0.02em]">
                    Festive
                  </span>
                  <span className="font-signature font-normal text-[52px] sm:text-[68px] lg:text-[82px] xl:text-[90px] ml-2.5 sm:ml-3 leading-[0.8] translate-y-1 text-[#5E0A4B]">
                    Collection
                  </span>
                </h2>

                {/* Two-Line Editorial Subtitle */}
                <p className="font-sans text-[13.5px] sm:text-[15px] lg:text-[16px] font-medium text-[#3D162D] leading-[1.52] mt-2.5 sm:mt-3 max-w-[470px]">
                  A perfect collection for your festive occasions.
                  <br />
                  Adorn yourself with elegance and tradition.
                </p>

                {/* Curated Festive Quick-Jump Chips */}
                <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-2">
                  {[
                    { label: 'Kanchipuram Silks', href: '/shop?category=sarees' },
                    { label: 'Bridal Lehengas', href: '/shop?category=lehengas' },
                    { label: 'Aari Work Blouses', href: '/stitching-services/bridal-designer-blouses' },
                  ].map((tag) => (
                    <Link
                      key={tag.label}
                      href={tag.href}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 hover:bg-[#5E0547] border border-[#E2C278] hover:border-[#5E0547] text-[11px] sm:text-[12px] font-sans font-semibold text-[#560A44] hover:text-[#FFF8E6] shadow-[0_2px_8px_rgba(166,118,28,0.1)] transition-all duration-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#CFA03F]" />
                      <span>{tag.label}</span>
                    </Link>
                  ))}
                </div>

                {/* Primary & Secondary CTA Row with Gold Diamond Accents */}
                <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-3">
                  <div className="hidden sm:flex items-center gap-1.5">
                    <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#CFA03F]" />
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#D4A03C]" />
                  </div>

                  <Link
                    href="/shop"
                    className="group/festive inline-flex items-center gap-3 px-7 sm:px-9 py-3 rounded-full bg-gradient-to-b from-[#8A0D6B] via-[#66054E] to-[#3E022F] hover:from-[#9E107C] hover:via-[#78075C] hover:to-[#4D033B] text-white border-[1.5px] border-[#F5DC8E] font-sans text-xs sm:text-[13.5px] font-semibold uppercase tracking-[0.14em] shadow-[0_10px_26px_rgba(92,8,72,0.42),0_0_18px_rgba(245,212,118,0.55),inset_0_1px_1px_rgba(255,255,255,0.34)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span>Shop Now</span>
                    <span className="w-5 h-5 rounded-full border border-white/90 flex items-center justify-center group-hover/festive:translate-x-0.5 transition-transform">
                      <ChevronRight className="w-3 h-3 stroke-[2.4]" />
                    </span>
                  </Link>

                  <Link
                    href="/stitching-services"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/75 hover:bg-white border border-[#D4A441] text-[#5B0847] font-sans text-xs sm:text-[13px] font-semibold tracking-[0.04em] shadow-[0_4px_14px_rgba(166,118,28,0.14)] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <Scissors className="w-3.5 h-3.5 text-[#9E6E19]" />
                    <span>Bespoke Stitching</span>
                  </Link>
                </div>

                {/* Subtle Royal Heritage Micro-Highlights Strip */}
                <div className="mt-4 sm:mt-5 pt-3 border-t border-[#DFB963]/45 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-[12px] font-sans font-semibold text-[#5A2049]">
                  <span className="inline-flex items-center gap-1.5">
                    <Gem className="w-3.5 h-3.5 text-[#C48D23]" />
                    <span>Pure Handloom Quality</span>
                  </span>
                  <span className="hidden sm:inline text-[#D6A541]">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#C48D23]" />
                    <span>Express Pan-India Delivery</span>
                  </span>
                  <span className="hidden sm:inline text-[#D6A541]">•</span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C48D23]" />
                    <span>Boutique Quality Checked</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 06. BEST SELLERS (MATCHED STITCHING SERVICES IVORY-CHAMPAGNE BG)  */}
      {/* ================================================================= */}
      <section
        className="relative w-full py-12 sm:py-16 lg:py-[72px] overflow-hidden border-y border-[#E9D5AC]"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        {/* Warm Golden Atelier Ambient Bokeh Glows (Matched to Stitching Services) */}
        <div
          className="pointer-events-none absolute -top-16 left-[10%] w-96 h-96 rounded-full blur-3xl opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(255,250,235,0.95) 0%, rgba(244,218,162,0.28) 55%, transparent 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 right-[8%] w-96 h-96 rounded-full blur-3xl opacity-70"
          style={{
            background:
              'radial-gradient(circle, rgba(242,213,158,0.34) 0%, rgba(164,45,134,0.08) 60%, transparent 100%)',
          }}
        />

        {/* Top-Left Purple & Gold Botanical Corner Vine */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_purple_gold_filigree_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -top-2 -left-2 z-[2] w-40 lg:w-52 xl:w-60 h-auto object-contain scale-y-[-1] drop-shadow-[0_6px_14px_rgba(148,104,28,0.18)]"
        />

        {/* Bottom-Right Purple & Gold Botanical Corner Vine */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_purple_gold_filigree_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -bottom-2 -right-2 z-[2] w-40 lg:w-52 xl:w-60 h-auto object-contain scale-x-[-1] drop-shadow-[0_6px_14px_rgba(148,104,28,0.18)]"
        />

        {/* Subtle Twinkling Golden Sparkle Dust */}
        <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 z-[1]">
          <span className="absolute top-12 left-[22%] w-2 h-2 rounded-full bg-white/90 blur-[1px] animate-atelier-twinkle" />
          <span
            className="absolute top-16 right-[24%] w-2.5 h-2.5 rounded-full bg-[#FFF7D6] blur-[1px] animate-atelier-twinkle"
            style={{ animationDelay: '1.2s' }}
          />
          <span
            className="absolute bottom-14 left-[18%] w-2 h-2 rounded-full bg-[#FFF3C4] blur-[1px] animate-atelier-twinkle"
            style={{ animationDelay: '2.1s' }}
          />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Royal Crown Header with Right-Aligned Outlined "View All →" Pill */}
          <div className="relative flex flex-col items-center text-center mb-8 sm:mb-10">
            {/* Gold Crown Emblem with Delicate Flanking Hairlines */}
            <div className="flex items-center justify-center gap-3 w-full max-w-[260px] mb-1">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#CFA03F] to-[#B88424]" />
              <svg
                viewBox="0 0 60 36"
                fill="none"
                className="w-8 sm:w-9 h-auto shrink-0 drop-shadow-[0_2px_4px_rgba(176,123,26,0.28)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="bestSellerCrownGold" x1="30" y1="3" x2="30" y2="33" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFF0B8" />
                    <stop offset="50%" stopColor="#DFA93C" />
                    <stop offset="100%" stopColor="#B07A18" />
                  </linearGradient>
                </defs>
                <path
                  d="M11 27L6.5 11.5L18.5 19L24 8.5L30 17.5L36 8.5L41.5 19L53.5 11.5L49 27H11Z"
                  fill="url(#bestSellerCrownGold)"
                  stroke="#A87416"
                  strokeWidth="0.8"
                  strokeLinejoin="round"
                />
                <rect x="11.5" y="28.5" width="37" height="3.5" rx="1.75" fill="url(#bestSellerCrownGold)" />
                <circle cx="6.5" cy="9.5" r="1.9" fill="#E8BF5B" />
                <circle cx="24" cy="6.8" r="2" fill="#F2CE72" />
                <circle cx="30" cy="5.5" r="2.3" fill="#FAE296" />
                <circle cx="36" cy="6.8" r="2" fill="#F2CE72" />
                <circle cx="53.5" cy="9.5" r="1.9" fill="#E8BF5B" />
              </svg>
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#CFA03F] to-[#B88424]" />
            </div>

            {/* Eyebrow Flanked by Long Gold Hairlines & Tiny Dots */}
            <div className="flex items-center justify-center gap-3 w-full max-w-[540px]">
              <div className="hidden sm:flex items-center flex-1 gap-1.5">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D1A03D] to-[#C28D28]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8932E]" />
              </div>
              <p className="font-sans text-[11.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.22em] text-[#5B0847] whitespace-nowrap">
                Customer Favorites
              </p>
              <div className="hidden sm:flex items-center flex-1 gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C8932E]" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D1A03D] to-[#C28D28]" />
              </div>
            </div>

            {/* Calligraphic Italic Display Title */}
            <h2 className="font-serif italic font-bold text-4xl sm:text-5xl lg:text-[58px] text-[#5E0A4C] leading-[1.06] tracking-[-0.01em] mt-1">
              Best Sellers
            </h2>

            {/* Ornate Golden Swirl Underline Flourish */}
            <svg
              viewBox="0 0 320 22"
              fill="none"
              className="w-56 sm:w-72 lg:w-80 h-auto mt-1"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bestSellerSwirlGold" x1="0" y1="11" x2="320" y2="11" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="18%" stopColor="#CFA03F" />
                  <stop offset="50%" stopColor="#E6B954" />
                  <stop offset="82%" stopColor="#CFA03F" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
              <path
                d="M14 10 C75 18, 130 2, 160 11 C190 2, 245 18, 306 10"
                stroke="url(#bestSellerSwirlGold)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M148 11 C153 16, 158 18, 160 19 C162 18, 167 16, 172 11"
                stroke="#C9942D"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="160" cy="11" r="2.2" fill="#D4A03C" />
            </svg>

            {/* Right-Aligned Actions: Optional Carousel Arrows + Outlined "View All →" Pill */}
            <div className="mt-4 lg:mt-0 lg:absolute lg:right-0 lg:top-[52%] lg:-translate-y-1/2 flex items-center gap-2">
              {bestSellerProducts.length > 4 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setBestSellerStartIndex(
                        (prev) =>
                          (prev - 1 + bestSellerProducts.length) %
                          bestSellerProducts.length
                      )
                    }
                    aria-label="Previous best sellers"
                    className="w-9 h-9 rounded-full border border-[#C99A3B] bg-white/60 hover:bg-[#5E0A4C] hover:border-[#5E0A4C] text-[#5B0847] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setBestSellerStartIndex(
                        (prev) => (prev + 1) % bestSellerProducts.length
                      )
                    }
                    aria-label="Next best sellers"
                    className="w-9 h-9 rounded-full border border-[#C99A3B] bg-white/60 hover:bg-[#5E0A4C] hover:border-[#5E0A4C] text-[#5B0847] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <Link
                href="/shop?filter=best-sellers"
                className="group/view inline-flex items-center gap-2 px-5 sm:px-6 py-2 rounded-full border-[1.4px] border-[#6A0850] bg-white/45 hover:bg-[#6A0850] text-[#5B0847] hover:text-white text-[13px] sm:text-[13.5px] font-sans font-semibold tracking-[0.01em] backdrop-blur-xs transition-all duration-200"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4 group-hover/view:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {isProductsLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 xl:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[10/16] rounded-[22px] bg-white/85 border border-[#E7CFA0] animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 xl:gap-6">
              {visibleBestSellers.map((prod) => (
                <ProductCard key={prod._id} product={prod} variant="bestseller" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 07. WHY CHOOSE NALMARA FASHION (ROYAL SCULPTED MEDALLION CARDS)   */}
      {/* ================================================================= */}
      <section className="relative w-full bg-white py-14 sm:py-16 lg:py-20 overflow-hidden">
        {/* Top-Left Purple & Gold Corner Botanical Sprig */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_purple_gold_filigree_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -top-2 -left-2 z-0 w-36 lg:w-44 xl:w-52 h-auto object-contain scale-y-[-1] opacity-95"
        />

        {/* Bottom-Right Purple & Gold Corner Botanical Sprig */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_purple_gold_filigree_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute -bottom-2 -right-2 z-0 w-36 lg:w-44 xl:w-52 h-auto object-contain scale-x-[-1] opacity-95"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Royal Centered Editorial Header */}
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            {/* Metallic Gold Crown Emblem */}
            <svg
              viewBox="0 0 60 36"
              fill="none"
              className="w-9 sm:w-10 h-auto mb-1.5 drop-shadow-[0_2px_4px_rgba(176,123,26,0.28)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="whyChooseCrownGold" x1="30" y1="3" x2="30" y2="33" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF0B8" />
                  <stop offset="50%" stopColor="#DFA93C" />
                  <stop offset="100%" stopColor="#B07A18" />
                </linearGradient>
              </defs>
              <path
                d="M11 27L6.5 11.5L18.5 19L24 8.5L30 17.5L36 8.5L41.5 19L53.5 11.5L49 27H11Z"
                fill="url(#whyChooseCrownGold)"
                stroke="#A87416"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
              <rect x="11.5" y="28.5" width="37" height="3.5" rx="1.75" fill="url(#whyChooseCrownGold)" />
              <circle cx="6.5" cy="9.5" r="1.9" fill="#E8BF5B" />
              <circle cx="24" cy="6.8" r="2" fill="#F2CE72" />
              <circle cx="30" cy="5.5" r="2.3" fill="#FAE296" />
              <circle cx="36" cy="6.8" r="2" fill="#F2CE72" />
              <circle cx="53.5" cy="9.5" r="1.9" fill="#E8BF5B" />
            </svg>

            {/* Eyebrow Flanked by Gold Hairlines & Dots */}
            <div className="flex items-center justify-center gap-3 w-full max-w-[660px]">
              <div className="hidden sm:flex items-center flex-1 gap-2.5">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D8AC4C] to-[#C8942D]" />
                <span className="w-1 h-1 rounded-full bg-[#CFA03F]" />
              </div>
              <p className="font-sans text-[11.5px] sm:text-[13.5px] font-bold uppercase tracking-[0.26em] text-[#5B0847] whitespace-nowrap">
                The Nalmara Promise
              </p>
              <div className="hidden sm:flex items-center flex-1 gap-2.5">
                <span className="w-1 h-1 rounded-full bg-[#CFA03F]" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D8AC4C] to-[#C8942D]" />
              </div>
            </div>

            {/* Dual-Font Display Heading: Playfair Bold "Why Choose" + Script "Nalmara Fashion" */}
            <h2 className="mt-2 sm:mt-2.5 flex flex-wrap items-baseline justify-center leading-none">
              <span className="font-serif font-bold text-3xl sm:text-5xl lg:text-[52px] text-[#5B0847] tracking-[-0.015em]">
                Why Choose
              </span>
              <span className="font-signature font-normal text-[44px] sm:text-[64px] lg:text-[74px] text-[#6A0852] ml-2 sm:ml-3 leading-[0.82] translate-y-1">
                Nalmara Fashion
              </span>
            </h2>

            {/* Heart-Centered Symmetrical Golden Swirl Divider */}
            <svg
              viewBox="0 0 380 34"
              fill="none"
              className="w-64 sm:w-80 lg:w-[360px] h-auto mt-1.5"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="whyHeartSwirlL" x1="10" y1="18" x2="176" y2="18" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="40%" stopColor="#D7A43E" />
                  <stop offset="100%" stopColor="#B8801C" />
                </linearGradient>
                <linearGradient id="whyHeartSwirlR" x1="370" y1="18" x2="204" y2="18" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="40%" stopColor="#D7A43E" />
                  <stop offset="100%" stopColor="#B8801C" />
                </linearGradient>
              </defs>
              {/* Sweeping Left Gold Ribbon */}
              <path
                d="M18 14 C64 26, 128 8, 174 22 C140 16, 86 30, 18 14 Z"
                fill="url(#whyHeartSwirlL)"
              />
              {/* Sweeping Right Gold Ribbon */}
              <path
                d="M362 14 C316 26, 252 8, 206 22 C240 16, 294 30, 362 14 Z"
                fill="url(#whyHeartSwirlR)"
              />
              {/* Central Metallic Gold Open Heart */}
              <path
                d="M190 27.5 C190 27.5 178.5 19.6 178.5 12.2 C178.5 8.6 181.3 6 184.7 6 C187.1 6 189 7.3 190 9.1 C191 7.3 192.9 6 195.3 6 C198.7 6 201.5 8.6 201.5 12.2 C201.5 19.6 190 27.5 190 27.5 Z"
                stroke="#B8821D"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="#FFFDF8"
              />
            </svg>
          </div>

          {/* 5 Sculpted Royal Medallion Promise Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-5 gap-y-14 lg:gap-5 xl:gap-6 pt-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="group relative flex flex-col pt-7"
              >
                {/* Soft Pearlescent Blush-Lilac Arch Halo Behind Floating Medallion */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[118px] h-[56px] rounded-t-full bg-gradient-to-b from-[#F4DFEC]/90 via-[#FAF0F6]/75 to-transparent z-0"
                />
                {/* Tiny Flanking Gold Sparkle Accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 text-[10px] text-[#E0B553] opacity-80"
                >
                  ✦
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-4 text-[10px] text-[#E0B553] opacity-80"
                >
                  ✦
                </span>

                {/* Floating Royal Purple-Magenta Circular Medallion with 24K Gold Bezel */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 w-[78px] h-[78px] sm:w-[82px] sm:h-[82px] rounded-full bg-[radial-gradient(circle_at_35%_28%,#A3137F_0%,#6B0652_58%,#3D022E_100%)] border-[3px] border-[#E7C065] ring-[2.5px] ring-white shadow-[0_10px_24px_rgba(94,8,74,0.30)] flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300">
                  <WhyChooseMedallionIcon iconKey={item.key} />
                </div>

                {/* Sculpted White Gold-Bordered Card with Bottom Royal Purple & Gold Wave */}
                <div className="relative z-10 flex-1 bg-white rounded-[22px] border-[1.4px] border-[#DFBC6D] hover:border-[#C5902A] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.14)] group-hover:shadow-[0_20px_42px_-8px_rgba(114,1,86,0.20)] group-hover:-translate-y-1.5 transition-all duration-300 pt-14 pb-11 px-4 text-center flex flex-col items-center overflow-hidden">
                  {/* Card Title */}
                  <h3 className="font-serif font-bold text-[17px] xl:text-[18.5px] text-[#4E073E] leading-snug tracking-[-0.01em]">
                    {item.title}
                  </h3>

                  {/* Mini Centered Gold Diamond Divider */}
                  <div className="flex items-center justify-center gap-2 my-2.5 w-full max-w-[110px]">
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D6A43D]" />
                    <span className="w-2 h-2 rotate-45 bg-gradient-to-br from-[#F7DE8C] via-[#D8A238] to-[#B07A18]" />
                    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D6A43D]" />
                  </div>

                  {/* Description */}
                  <p className="font-sans text-[13px] xl:text-[13.5px] font-medium text-[#3A1E30] leading-[1.48] max-w-[190px]">
                    {item.desc}
                  </p>

                  {/* Signature Bottom Sculpted Royal Purple & 24K Gold Ribbon Wave */}
                  <svg
                    viewBox="0 0 260 36"
                    preserveAspectRatio="none"
                    fill="none"
                    className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[26px]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`whyWavePurple-${idx}`} x1="0" y1="18" x2="260" y2="18" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#4A0238" />
                        <stop offset="48%" stopColor="#7A095F" />
                        <stop offset="100%" stopColor="#4A0238" />
                      </linearGradient>
                      <linearGradient id={`whyWaveGold-${idx}`} x1="0" y1="10" x2="260" y2="26" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#C48B22" />
                        <stop offset="35%" stopColor="#FCE79D" />
                        <stop offset="68%" stopColor="#D69F35" />
                        <stop offset="100%" stopColor="#F5DA87" />
                      </linearGradient>
                    </defs>
                    {/* Deep Royal Purple Satin Wave Base */}
                    <path
                      d="M 0 18 C 52 30, 92 4, 154 14 C 204 22, 234 26, 260 16 L 260 36 L 0 36 Z"
                      fill={`url(#whyWavePurple-${idx})`}
                    />
                    {/* Sweeping Gleaming Gold Ribbon Crest */}
                    <path
                      d="M 0 10 C 48 26, 94 2, 156 13 C 206 22, 236 27, 260 17 L 260 22 C 234 32, 202 28, 154 19 C 94 9, 50 32, 0 19 Z"
                      fill={`url(#whyWaveGold-${idx})`}
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 08. STYLE INSPIRATION (@nalmarafashion)                           */}
      {/* ================================================================= */}
      {visibleStyleInspiration.length > 0 && (
        <section className="bg-[#F7F3FA] border-y border-[#ECE4F3] py-14 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#A28142]">
                  Lookbook & Community
                </p>
                <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1326] mt-1.5">
                  Style <span className="italic font-normal text-[#720156]">Inspiration</span>
                </h2>
                <a
                  href="https://www.instagram.com/nalmarafashion"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#5B4E66] hover:text-[#720156] mt-1.5 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#720156]" />
                  <span>@nalmarafashion</span>
                </a>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setInstaStartIndex(
                      (prev) =>
                        (prev - 1 + Math.max(1, styleInspirationList.length)) %
                        Math.max(1, styleInspirationList.length)
                    )
                  }
                  aria-label="Previous lookbook photo"
                  className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setInstaStartIndex(
                      (prev) => (prev + 1) % Math.max(1, styleInspirationList.length)
                    )
                  }
                  aria-label="Next lookbook photo"
                  className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
              {visibleStyleInspiration.map((item) => {
                const isLiked = !!likedInspire[item.id];
                return (
                  <div
                    key={item.id}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-white border border-[#EAE2F0] shadow-subtle"
                  >
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full h-full"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </a>
                    ) : (
                      <Link href={item.href} className="block w-full h-full">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </Link>
                    )}

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#580142]/80 to-transparent" />

                    <button
                      type="button"
                      onClick={() =>
                        setLikedInspire((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      aria-label="Like lookbook style"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#720156] flex items-center justify-center shadow-xs hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isLiked ? 'fill-rose-500 text-rose-500' : ''
                        }`}
                      />
                    </button>

                    <div className="pointer-events-none absolute bottom-3 inset-x-3">
                      <p className="font-serif text-sm font-medium text-white truncate">
                        {item.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom CTA Bar: Follow Us button only on mobile; clean subtle perks on md+ */}
            <div className="mt-8 sm:mt-10 flex items-center justify-center gap-5 lg:gap-7 text-xs sm:text-sm text-[#720156]">
              <span className="hidden md:inline-flex items-center gap-1.5 font-medium text-[#5B4E66]">
                <Sparkles className="w-4 h-4 text-[#A28142]" />
                Trendy Collections
              </span>
              <span className="hidden md:block h-4 w-[1px] bg-[#DFD2EA]" />
              <span className="hidden md:inline-flex items-center gap-1.5 font-medium text-[#5B4E66]">
                <Gem className="w-4 h-4 text-[#A28142]" />
                Premium Quality
              </span>
              <span className="hidden md:block h-4 w-[1px] bg-[#DFD2EA]" />

              <a
                href="https://www.instagram.com/nalmarafashion"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] text-xs sm:text-sm font-semibold tracking-wide shadow-royal transition-all"
              >
                <Instagram className="w-4 h-4 text-[#EFE1BD]" />
                <span>Follow Us</span>
                <ArrowRight className="w-4 h-4 text-[#EFE1BD] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <span className="hidden md:block h-4 w-[1px] bg-[#DFD2EA]" />
              <span className="hidden md:inline-flex items-center gap-1.5 font-medium text-[#5B4E66]">
                <Gift className="w-4 h-4 text-[#A28142]" />
                Stylish Choices
              </span>
              <span className="hidden md:block h-4 w-[1px] bg-[#DFD2EA]" />
              <span className="hidden md:inline-flex items-center gap-1.5 font-medium text-[#5B4E66]">
                <Heart className="w-4 h-4 text-[#A28142]" />
                For Every You
              </span>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* 09. HAPPY CUSTOMERS & GOOGLE VERIFIED REVIEWS                     */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#A28142]">
              Verified Reviews
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1326] mt-1.5">
              Loved by Our Customers
            </h2>
            <div className="inline-flex items-center gap-2 mt-3 px-3.5 py-1.5 rounded-full bg-[#F7F3FA] border border-[#EAE2F0] text-xs font-semibold text-[#1E1326]">
              <div className="flex items-center gap-0.5 text-[#D6B676]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>{googleMeta.overallRating.toFixed(1)} on Google</span>
              <span className="text-[#84788F] font-normal">
                ({googleMeta.totalReviews}+ Reviews)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setReviewStartIndex(
                  (prev) =>
                    (prev - 1 + allHappyReviews.length) % allHappyReviews.length
                )
              }
              aria-label="Previous review"
              className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setReviewStartIndex((prev) => (prev + 1) % allHappyReviews.length)
              }
              aria-label="Next review"
              className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <a
              href={googleMeta.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full border border-[#DFD2EA] hover:border-[#720156] text-xs font-semibold text-[#720156] transition-colors"
            >
              Write a Review
            </a>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
          onTouchStart={(e) => setReviewTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (reviewTouchStartX === null) return;
            const delta = e.changedTouches[0].clientX - reviewTouchStartX;
            if (Math.abs(delta) > 40) {
              setReviewStartIndex((prev) =>
                delta < 0
                  ? (prev + 1) % allHappyReviews.length
                  : (prev - 1 + allHappyReviews.length) % allHappyReviews.length
              );
            }
            setReviewTouchStartX(null);
          }}
        >
          {displayHappyReviews.map((rev, idx) => {
            const fullName = `${rev.user?.firstName || 'Customer'} ${
              rev.user?.lastName || ''
            }`.trim();
            const initials = fullName
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <div
                key={`${rev._id}-${idx}`}
                className="bg-white rounded-2xl border border-[#EAE2F0] p-6 shadow-subtle flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#D6B676]">
                      {Array.from({ length: Math.round(rev.rating || 5) }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#84788F]">{rev.relativeTime}</span>
                  </div>
                  <p className="text-sm text-[#3E2F4C] leading-relaxed line-clamp-5">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-[#F3EDF8]">
                  <div className="w-10 h-10 rounded-full bg-[#F3EDF8] border border-[#E5DBEE] text-[#720156] font-semibold text-xs flex items-center justify-center shrink-0 overflow-hidden">
                    {rev.user?.avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={rev.user.avatar}
                        alt={fullName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      initials
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1E1326] truncate">
                      {fullName}
                    </p>
                    <p className="text-[11px] text-[#84788F] truncate">
                      {rev.authorBadge || 'Verified Customer'}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 10. FREQUENTLY ASKED QUESTIONS (CLEAN 2-COLUMN ACCORDION)         */}
      {/* ================================================================= */}
      <section className="bg-[#F7F3FA] border-t border-[#ECE4F3] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#A28142]">
                Help & Support
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1326] leading-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-[#5B4E66] leading-relaxed">
                Everything you need to know about our custom tailoring, saree finishing, and pan-India delivery.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href="/contact"
                  className="px-5 py-2.5 rounded-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="https://wa.me/916383163609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-white border border-[#DFD2EA] hover:border-[#720156] text-[#720156] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Clean Accordion */}
            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl bg-white border transition-colors ${
                      isOpen
                        ? 'border-[#720156]/45 shadow-subtle'
                        : 'border-[#EAE2F0] hover:border-[#D6B676]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-base sm:text-lg font-medium text-[#1E1326]">
                        {item.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#720156] text-[#F7EED7]'
                            : 'bg-[#F7F3FA] text-[#720156]'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-0 space-y-3 border-t border-[#F3EDF8]">
                        <p className="text-sm text-[#5B4E66] leading-relaxed pt-3.5">
                          {item.answer}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full bg-[#F7F3FA] text-[#720156] text-[11px] font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
