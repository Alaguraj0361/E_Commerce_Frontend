'use client';

import React, { useState, useEffect } from 'react';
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
    title: 'Blouse Varieties',
    image: '/images/nalmara/hd/stitching_blouse_hd.jpg',
    href: '/stitching-services/saree-blouse-stitching',
    items: [
      'Normal Blouse',
      'Trending Blouse',
      'Bridal Blouse',
      'Embroidery & Aariwork Blouse',
    ],
  },
  {
    title: 'Traditional & Party Wear',
    image: '/images/nalmara/hd/prod_party_wear_gown_hd.jpg',
    href: '/stitching-services/lehenga-choli-half-saree',
    items: [
      'Long Top',
      'Chudithar',
      'Maxi',
      'Gown',
      'Lehenga',
      'Saree Converted Long Top & Chudithar',
      'Western Dress',
    ],
  },
  {
    title: "Children's Wear",
    image: '/images/nalmara/hd/cat_kidswear_hd.jpg',
    href: '/stitching-services/girls-frocks-gowns',
    items: [
      'Gown',
      'Pattu Pavadai',
      'Lehenga',
      'Western Dress',
    ],
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Sparkles,
    title: 'Handpicked Styles',
    desc: 'Curated ethnic and contemporary pieces selected for timeless elegance.',
  },
  {
    icon: Gem,
    title: 'Premium Fabrics',
    desc: '100% quality-checked silks, cottons, and breathable linings built for comfort.',
  },
  {
    icon: Scissors,
    title: 'Master Tailoring',
    desc: 'Precision boutique stitching by experienced artisans for a flattering fit.',
  },
  {
    icon: Headphones,
    title: 'Personal Stylist Care',
    desc: 'Friendly WhatsApp and in-store guidance for sizing, fabrics, and custom orders.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest Value',
    desc: 'Direct boutique craftsmanship with transparent pricing and safe delivery.',
  },
];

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

  const { addItem, setIsCartOpen } = useCartStore();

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
      {/* 03. OUR STITCHING SERVICES (EXACT REFERENCE ELEMENTOR LOOK)       */}
      {/* ================================================================= */}
      <section
        className="relative w-full py-9 sm:py-12 lg:py-14 overflow-hidden border-y border-[#E9D6B0]/70"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, #FFFDF8 0%, #FEF5E6 48%, #FCECD4 100%)',
        }}
      >
        {/* Subtle Ambient Warm Light-Gold Bokeh Glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 22% 18%, rgba(255,255,255,0.72) 0%, transparent 24%), radial-gradient(circle at 78% 22%, rgba(255,255,255,0.68) 0%, transparent 26%), radial-gradient(circle at 50% 90%, rgba(214,182,118,0.14) 0%, transparent 45%)',
          }}
        />

        {/* 4 Photorealistic Tailoring Studio Corner Props (Exact Reference Framing) */}
        {/* Top-Left: Draped Purple & Gold Mannequin */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/stitching_corner_tl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute top-0 left-0 z-0 w-32 lg:w-44 xl:w-48 h-auto object-contain"
        />
        {/* Top-Right: Vintage Sewing Machine, Spools & Purple Silk */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/stitching_corner_tr.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute top-0 right-0 z-0 w-44 lg:w-56 xl:w-64 h-auto object-contain"
        />
        {/* Bottom-Left: Golden Measuring Tape */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/stitching_corner_bl.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute bottom-0 left-0 z-0 w-32 lg:w-44 xl:w-48 h-auto object-contain"
        />
        {/* Bottom-Right: Velvet Pincushion, Spools & Purple Silk */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/stitching_corner_br.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none hidden md:block absolute bottom-0 right-0 z-0 w-44 lg:w-52 xl:w-64 h-auto object-contain"
        />

        <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-14">
          {/* Centered Editorial Header */}
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-9 sm:mb-11">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-none">
              <span className="text-[#38032B]">Our Stitching </span>
              <span className="italic font-semibold text-[#720156]">Services</span>
            </h2>

            <p className="font-serif text-sm sm:text-base text-[#2A1422] mt-2 leading-relaxed max-w-xl">
              Your design, our craft — custom-stitched to your exact measurements with pure premium finishing.
            </p>

            {/* Delicate Gold Diamond Divider */}
            <div className="flex items-center justify-center gap-2 mt-2.5 w-full max-w-[200px]">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C99A3B]" />
              <span className="w-1 h-1 rounded-full bg-[#C99A3B]" />
              <span className="w-2 h-2 rotate-45 bg-[#C99A3B]" />
              <span className="w-1 h-1 rounded-full bg-[#C99A3B]" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C99A3B]" />
            </div>
          </div>

          {/* 3 Warm-Ivory Cards with Overlapping #720156 Pill Headers & Bottom-Left Purple/Gold Corner Swoosh */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-6 xl:gap-x-7 gap-y-10 items-stretch pt-1">
            {STITCHING_SERVICE_GROUPS.map((group, groupIdx) => (
              <div
                key={group.title}
                className="group relative rounded-[24px] bg-gradient-to-b from-[#FFFDF9] via-[#FFF9EE] to-[#FAF0DC] border-[1.5px] border-[#DFB966] ring-1 ring-inset ring-white/80 hover:border-[#720156]/60 shadow-[0_14px_34px_rgba(114,1,86,0.10)] hover:shadow-[0_22px_46px_rgba(114,1,86,0.16)] transition-all duration-300 pt-9 pb-4 px-4 sm:px-5 flex flex-col justify-between"
              >
                {/* Overlapping Floating Royal #720156 Glossy Pill Header */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 w-[86%] rounded-full bg-gradient-to-b from-[#A00E7D] via-[#720156] to-[#4D013A] border-[1.5px] border-[#F0D384] shadow-[0_10px_24px_rgba(114,1,86,0.34),inset_0_1px_1px_rgba(255,255,255,0.35)] px-4 py-2.5 flex items-center justify-center gap-2.5">
                  <span className="text-white shrink-0">
                    {groupIdx === 0 ? (
                      <svg viewBox="0 0 36 28" fill="none" className="w-6 h-5">
                        <path d="M5 23H31V25.5H5V23Z" fill="currentColor" />
                        <path d="M9 22V11C9 9 10.5 7.5 12.5 7.5H23.5C26 7.5 27.5 9.5 27.5 12V22H22V13.5H14.5V17.5H11.5V22H9Z" fill="currentColor" />
                        <circle cx="29" cy="13.5" r="2.8" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    ) : groupIdx === 1 ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path d="M9.8 2.5L12 4.6L14.2 2.5L15.8 4.8L14.4 9.2L17.4 21.5H6.6L9.6 9.2L8.2 4.8L9.8 2.5Z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                        <path d="M9.5 3L12 5L14.5 3L16 5.5L14.3 10L19.2 20.5H4.8L9.7 10L8 5.5L9.5 3Z" />
                      </svg>
                    )}
                  </span>
                  <span className="h-5 w-[1px] bg-[#EFE1BD]/45 shrink-0" />
                  <h3 className="font-serif text-[15px] sm:text-[17px] font-semibold text-white tracking-wide truncate">
                    {group.title}
                  </h3>
                </div>

                {/* Signature Bottom-Left #720156 + Gold Curved Ribbon Accent */}
                <svg
                  viewBox="0 0 180 70"
                  fill="none"
                  className="pointer-events-none absolute bottom-0 left-0 w-40 h-16 z-0 rounded-bl-[22px] overflow-hidden"
                  aria-hidden="true"
                >
                  <path
                    d="M0 12 C28 42, 74 56, 152 68 L0 68 Z"
                    fill={`url(#stitchCornerPurple-${groupIdx})`}
                  />
                  <path
                    d="M0 10 C30 40, 76 55, 156 68"
                    stroke="#E6C265"
                    strokeWidth="2.8"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id={`stitchCornerPurple-${groupIdx}`} x1="0" y1="12" x2="140" y2="68" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#9A0C78" />
                      <stop offset="100%" stopColor="#580142" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Card Body: Left Framed Portrait + Right Clean Checkmark List */}
                <div className="relative z-10 grid grid-cols-12 gap-3.5 items-center flex-1">
                  <div className="col-span-5">
                    <div className="relative aspect-[3/4] w-full rounded-[16px] overflow-hidden bg-[#F7EFF5] border border-[#E2C274]/80 shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={group.image}
                        alt={group.title}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <ul className="col-span-7 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] font-sans font-medium text-[#2A0E22] leading-snug"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#720156] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom-Right "Book Now →" Cream Gold-Bordered Pill */}
                <div className="relative z-10 mt-3.5 flex justify-end">
                  <Link
                    href={group.href}
                    className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-gradient-to-b from-[#FFFDF8] to-[#FBF0DA] hover:from-[#8C086C] hover:to-[#63014B] text-[#720156] hover:text-white border border-[#D8B460] hover:border-[#720156] text-xs font-sans font-semibold shadow-sm transition-all"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Centered Dual Pill CTAs (Exact Reference Style) */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/stitching-services"
              className="group px-7 py-3 rounded-full bg-gradient-to-b from-[#9A0C78] via-[#720156] to-[#52013E] hover:from-[#A60F82] hover:to-[#450133] border-[1.5px] border-[#E8CA78] text-white text-xs sm:text-sm font-sans font-semibold inline-flex items-center gap-2.5 shadow-[0_12px_28px_rgba(114,1,86,0.34),inset_0_1px_1px_rgba(255,255,255,0.3)] transition-all hover:-translate-y-0.5"
            >
              <span>Explore All Stitching Services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <a
              href="https://wa.me/916383163609?text=Hi%20Nalmara%20Fashion%2C%20I%20would%20like%20to%20book%20a%20custom%20stitching%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-gradient-to-b from-[#FFFDF8] to-[#FBF0DA] hover:from-[#8C086C] hover:to-[#63014B] border-[1.5px] border-[#D6B676] hover:border-[#720156] text-[#580142] hover:text-white text-xs sm:text-sm font-sans font-semibold inline-flex items-center gap-2 shadow-sm transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat with Tailor</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 04. NEW ARRIVALS                                                  */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#A28142]">
              Fresh Arrivals
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1326] mt-1.5">
              New Arrivals
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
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
                  className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setProdStartIndex((prev) => (prev + 1) % newArrivalProducts.length)
                  }
                  aria-label="Next new arrivals"
                  className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#720156] hover:text-[#580142] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {isProductsLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] rounded-2xl bg-[#F3EDF8] animate-pulse"
              />
            ))}
          </div>
        ) : visibleNewArrivals.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {visibleNewArrivals.map((prod) => (
              <ProductCard key={prod._id} product={prod} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-[#F7F3FA] rounded-2xl border border-[#EAE2F0]">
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
      </section>

      {/* ================================================================= */}
      {/* 05. CLEAN FESTIVE COLLECTION EDITORIAL BANNER                     */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-[#720156] text-white border border-[#D6B676]/25 shadow-royal">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-14 space-y-5 relative z-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/8 border border-[#D6B676]/35 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#EFE1BD]">
                Celebrate in Style
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.12]">
                Festive{' '}
                <span className="italic font-normal text-[#EFE1BD]">Collection</span>
              </h2>

              <p className="text-sm sm:text-base text-[#DCD0E6] leading-relaxed max-w-md">
                Luminous silk sarees, bridal lehengas, and festive silhouettes curated to make every wedding and celebration unforgettable.
              </p>

              <div className="pt-1">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EFE1BD] hover:bg-[#F7EED7] text-[#580142] text-xs sm:text-sm font-semibold tracking-wide transition-colors"
                >
                  <span>Explore Festive Edit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-[420px] w-full">
              <Image
                src="/images/nalmara/hd/festive_panoramic_master.jpg"
                alt="Nalmara Festive Collection"
                fill
                unoptimized
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#720156] via-[#720156]/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 06. BEST SELLERS                                                  */}
      {/* ================================================================= */}
      <section className="bg-[#F7F3FA] border-y border-[#ECE4F3] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#A28142]">
                Customer Favorites
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1326] mt-1.5">
                Best Sellers
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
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
                    className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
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
                    className="w-9 h-9 rounded-full border border-[#E5DBEE] bg-white hover:border-[#720156] text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#720156] hover:text-[#580142] transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {isProductsLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] rounded-2xl bg-white/80 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {visibleBestSellers.map((prod) => (
                <ProductCard key={prod._id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* 07. WHY CHOOSE NALMARA FASHION                                    */}
      {/* ================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#A28142]">
            The Nalmara Promise
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1E1326] mt-1.5">
            Why Choose Nalmara Fashion
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-[#EAE2F0] hover:border-[#D6B676] p-6 text-center flex flex-col items-center shadow-subtle transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F7F3FA] border border-[#E7DCF0] text-[#720156] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-semibold text-[#1E1326]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#685A75] mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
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
