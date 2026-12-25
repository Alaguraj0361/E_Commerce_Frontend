'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Heart,
  ShoppingCart,
  User as UserIcon,
  Menu,
  X,
  LogOut,
  ChevronDown,
  ChevronRight,
  Search,
  Sparkles,
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';
import { useCategoryStore } from '../../store/categoryStore';
import {
  STITCHING_MENU_GROUPS,
  type StitchingGroupId,
} from '../../data/stitchingServicesData';
import { SearchModal } from '../search/SearchModal';

const STITCHING_GROUP_VISUALS: Record<
  StitchingGroupId,
  { image: string; objectPos: string }
> = {
  'blouse-varieties': {
    image: '/images/nalmara/stitching_card_blouse.jpg',
    objectPos: 'object-[center_18%]',
  },
  'traditional-party-wear': {
    image: '/images/nalmara/stitching_card_ethnic.jpg',
    objectPos: 'object-[center_14%]',
  },
  'childrens-wear': {
    image: '/images/nalmara/stitching_card_kids.jpg',
    objectPos: 'object-[center_12%]',
  },
};

const ANNOUNCEMENTS = [
  'Free Pan-India Delivery Above ₹2,999 • Express Tamil Nadu Shipping',
  'Custom Boutique Stitching, Bridal Aari & Designer Blouses',
  'Handpicked Saree Collections, Festive Lehengas & Kids Pattu Wear',
  '100% Quality Checked Fabrics • Crafted with Love in Thoothukudi',
];

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSearchQuery, setMobileSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && pathname === '/shop') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('search');
      if (q !== null) {
        setMobileSearchQuery(q);
      }
    }
  }, [pathname]);

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = mobileSearchQuery.trim();
    if (!trimmed) {
      router.push('/shop');
      return;
    }
    router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
  };

  const { setIsCartOpen, getTotalItemsCount, fetchCart, mergeGuestCart } =
    useCartStore();
  const { products: wishlistProducts, fetchWishlist } = useWishlistStore();
  const { user, isAuthenticated, checkAuth, logout } = useAuthStore();
  const { categories, fetchCategories } = useCategoryStore();

  useEffect(() => {
    checkAuth();
    fetchCart();
    fetchWishlist();
    fetchCategories();
  }, [checkAuth, fetchCart, fetchWishlist, fetchCategories]);

  useEffect(() => {
    if (isAuthenticated) {
      mergeGuestCart();
    }
  }, [isAuthenticated, mergeGuestCart]);

  useEffect(() => {
    let rafId: number | null = null;
    const syncScroll = () => {
      rafId = null;
      const scrollTop = window.scrollY;
      const nextScrolled = scrollTop > 12;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const bar = scrollProgressRef.current;
      if (bar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncScroll);
    };

    syncScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isUserMenuOpen]);

  const totalCartCount = getTotalItemsCount();
  const wishlistCount = wishlistProducts.length;

  const shopDropdownItems = [
    { label: 'All Collections', href: '/shop' },
    ...categories.map((cat) => ({
      label: cat.name,
      href: `/shop?category=${cat.slug}`,
    })),
  ];

  return (
    <>
      {/* 01. Top Marquee Announcement Bar */}
      <div className="w-full bg-[linear-gradient(90deg,#3B012E_0%,#720156_50%,#3B012E_100%)] border-b border-[#E5C169]/55 text-white text-[11px] sm:text-xs py-2 overflow-hidden select-none">
        <div className="animate-marquee flex items-center">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((text, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-6 whitespace-nowrap font-sans font-medium tracking-wide"
            >
              <Sparkles className="w-3 h-3 text-[#F3D482] shrink-0" />
              <span className="text-[#FFFDFB]">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 02. Sticky Editorial Header (Mobile & Desktop) */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 bg-[#FFFDF9]/95 backdrop-blur-lg border-b ${
          isScrolled
            ? 'border-[#E9D7B0]/70 shadow-[0_10px_32px_rgba(92,4,68,0.12)] py-2.5'
            : 'border-[#EFE2EA] py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Mobile Menu Button + Clean Brand Logo */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                setIsUserMenuOpen(false);
                setIsMobileMenuOpen(true);
              }}
              className="lg:hidden p-2 -ml-1 rounded-lg text-[#720156] hover:bg-[#FAF5F8] transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full p-[2px] bg-gradient-to-br from-[#FFF1B8] via-[#DDA63A] to-[#9E6B12] shadow-[0_4px_12px_rgba(114,1,86,0.2)] shrink-0 transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#2A0021]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/nalmara-logo.jpg"
                    alt="NALMARA FASHION"
                    className="w-full h-full object-cover scale-[1.35] rounded-full"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center leading-none">
                <span className="font-serif text-lg sm:text-[23px] font-semibold tracking-[0.12em] text-[#720156] uppercase leading-none">
                  NALMARA
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2 mt-1">
                  <span className="w-3.5 sm:w-5 h-[1px] bg-gradient-to-r from-transparent to-[#C99B3B]" />
                  <span className="text-[8.5px] sm:text-[9.5px] font-sans font-semibold tracking-[0.32em] text-[#A28142] uppercase">
                    FASHION
                  </span>
                  <span className="w-3.5 sm:w-5 h-[1px] bg-gradient-to-l from-transparent to-[#C99B3B]" />
                </div>
              </div>
            </Link>
          </div>

          {/* Center: Clean Editorial Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8 text-[13.5px] font-sans font-medium text-[#2A1B24]">
            <Link
              href="/"
              className={`relative py-1 transition-colors hover:text-[#720156] ${
                pathname === '/'
                  ? 'text-[#720156] font-semibold after:content-[""] after:absolute after:-bottom-0.5 after:inset-x-0 after:h-[2px] after:bg-[#720156] after:rounded-full'
                  : ''
              }`}
            >
              Home
            </Link>

            {/* Shop Dropdown */}
            <div className="relative group py-1">
              <Link
                href="/shop"
                className={`inline-flex items-center gap-1 hover:text-[#720156] transition-colors ${
                  pathname.startsWith('/shop')
                    ? 'text-[#720156] font-semibold after:content-[""] after:absolute after:-bottom-0.5 after:inset-x-0 after:h-[2px] after:bg-[#720156] after:rounded-full'
                    : ''
                }`}
              >
                <span>Shop</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8A7582] group-hover:text-[#720156] group-hover:rotate-180 transition-all" />
              </Link>
              <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="w-64 rounded-[20px] bg-[#FFFDF8] border border-[#E5C682]/85 shadow-[0_24px_60px_-14px_rgba(72,2,54,0.24)] overflow-hidden">
                  <div className="bg-[linear-gradient(100deg,#4A0238_0%,#720156_55%,#560241_100%)] px-4 py-2.5 flex items-center justify-between border-b border-[#E5C169]/60">
                    <span className="font-serif text-[13px] font-semibold tracking-wide text-[#FFF8E8]">
                      Collections
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#F4D584]" />
                  </div>
                  <div className="p-2 space-y-0.5">
                    {shopDropdownItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="group/shopitem flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-[#2A1B24] hover:bg-[#FAF1E4] hover:text-[#720156] transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-1.5 h-1.5 rotate-45 bg-[#D4A84E] group-hover/shopitem:bg-[#720156] transition-colors shrink-0" />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#C79B42] opacity-0 -translate-x-1 group-hover/shopitem:opacity-100 group-hover/shopitem:translate-x-0 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stitching Services Grouped Mega Dropdown */}
            <div className="relative group py-1">
              <Link
                href="/stitching-services"
                className={`inline-flex items-center gap-1 hover:text-[#720156] transition-colors ${
                  pathname.startsWith('/stitching-services')
                    ? 'text-[#720156] font-semibold after:content-[""] after:absolute after:-bottom-0.5 after:inset-x-0 after:h-[2px] after:bg-[#720156] after:rounded-full'
                    : ''
                }`}
              >
                <span>Custom Stitching</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8A7582] group-hover:text-[#720156] group-hover:rotate-180 transition-all" />
              </Link>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div
                  className="w-[780px] xl:w-[860px] rounded-[26px] border-[1.6px] border-[#DFB968] shadow-[0_28px_70px_-10px_rgba(61,2,49,0.34)] overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(180deg, #FFFDF9 0%, #FAF1DF 100%)',
                  }}
                >
                  {/* Royal Plum Velvet Top Header Bar */}
                  <div
                    className="flex items-center justify-between px-6 py-4 text-white"
                    style={{
                      background:
                        'linear-gradient(135deg, #3D0231 0%, #5E044B 52%, #3D0231 100%)',
                    }}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-white/10 border border-[#E7C065]/75 flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
                        <svg viewBox="0 0 60 34" fill="none" className="w-6 h-auto" aria-hidden="true">
                          <defs>
                            <linearGradient id="navStitchCrownGold" x1="30" y1="3" x2="30" y2="31" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor="#FFF4C4" />
                              <stop offset="50%" stopColor="#E6B84C" />
                              <stop offset="100%" stopColor="#B57E1A" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M11 26L6.5 11.5L18.5 18.5L24 8.5L30 17L36 8.5L41.5 18.5L53.5 11.5L49 26H11Z"
                            fill="url(#navStitchCrownGold)"
                          />
                          <rect x="11.5" y="27.5" width="37" height="3.2" rx="1.6" fill="url(#navStitchCrownGold)" />
                          <circle cx="30" cy="5.5" r="2.2" fill="#FFF4C4" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-serif text-[17px] font-bold tracking-wide text-white leading-tight">
                          Bespoke Custom Stitching{' '}
                          <span className="italic font-semibold text-[#F6D782]">Atelier</span>
                        </h3>
                        <p className="text-[11px] font-sans text-[#EFE1BD] mt-0.5 tracking-wide">
                          15 Tailoring Studios • Precision Fit Guaranteed
                        </p>
                      </div>
                    </div>

                    <Link
                      href="/stitching-services"
                      className="royal-btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#FFFDF9] text-[11px] font-sans font-extrabold uppercase tracking-wider shadow-[0_6px_18px_rgba(226,191,113,0.4)] hover:brightness-105 transition-all"
                    >
                      <span>Explore All</span>
                      <ChevronRight className="w-3.5 h-3.5 stroke-[2.6]" />
                    </Link>
                  </div>

                  {/* Gleaming 24K Gold Header Divider */}
                  <div className="h-[2px] w-full bg-gradient-to-r from-[#B8801C] via-[#FFF0B5] to-[#B8801C]" />

                  {/* 3 Illustrated Studio Cards */}
                  <div className="grid grid-cols-3 gap-4 p-4 xl:p-5">
                    {STITCHING_MENU_GROUPS.map((grp) => {
                      const visual = STITCHING_GROUP_VISUALS[grp.groupId];
                      return (
                        <div
                          key={grp.groupId}
                          className="rounded-[20px] bg-white border-[1.3px] border-[#E2BF71]/85 shadow-[0_10px_26px_-8px_rgba(128,88,32,0.14)] overflow-hidden flex flex-col"
                        >
                          {/* Illustrated Top Studio Header */}
                          <Link
                            href={grp.defaultHref}
                            className="relative h-[92px] w-full overflow-hidden block group/studio"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={visual.image}
                              alt={grp.title}
                              className={`w-full h-full object-cover ${visual.objectPos} group-hover/studio:scale-105 transition-transform duration-500`}
                            />
                            <div
                              className="absolute inset-0"
                              style={{
                                background:
                                  'linear-gradient(180deg, rgba(61,2,49,0.28) 0%, rgba(61,2,49,0.68) 48%, rgba(43,0,33,0.95) 100%)',
                              }}
                            />
                            <span className="absolute top-2.5 left-3 inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-b from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] border border-[#FFFDF9] text-[#3D0231] text-[10px] font-sans font-extrabold shadow-sm">
                              {grp.badgeNum}
                            </span>
                            <div className="absolute inset-x-3 bottom-2.5">
                              <span className="block font-serif text-[14.5px] font-bold text-white leading-tight drop-shadow-xs">
                                {grp.title}
                              </span>
                              <span className="block text-[9px] font-sans font-bold tracking-[0.18em] text-[#FCE8A8] uppercase mt-0.5">
                                {grp.subtitle}
                              </span>
                            </div>
                          </Link>

                          {/* Tailoring Service Links */}
                          <div className="p-2.5 space-y-1 flex-1 bg-white">
                            {grp.items.map((item) => {
                              const isItemActive = pathname === item.href;
                              return (
                                <Link
                                  key={item.slug}
                                  href={item.href}
                                  className={`group/item flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[12px] font-medium transition-all border ${
                                    isItemActive
                                      ? 'bg-gradient-to-r from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border-[#E7C065]/80 font-semibold shadow-xs'
                                      : 'text-[#2B1726] border-transparent hover:bg-[#FAF3E6] hover:text-[#720156] hover:border-[#E2BF71]/55'
                                  }`}
                                >
                                  <span className="flex items-center gap-2 min-w-0">
                                    <span
                                      className={`w-1.5 h-1.5 rotate-45 shrink-0 transition-colors ${
                                        isItemActive
                                          ? 'bg-[#FCE8A8]'
                                          : 'bg-[#D6A43D] group-hover/item:bg-[#720156]'
                                      }`}
                                    />
                                    <span className="leading-snug">{item.label}</span>
                                  </span>
                                  <ChevronRight
                                    className={`w-3.5 h-3.5 shrink-0 transition-all ${
                                      isItemActive
                                        ? 'text-[#FCE8A8] opacity-100'
                                        : 'text-[#C8942D] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0'
                                    }`}
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Royal Tailoring Assurance Strip */}
                  <div className="bg-[#F7EBD5] border-t border-[#E2BF71]/70 px-5 py-2.5 flex items-center justify-between gap-4 text-[11px]">
                    <div className="flex items-center gap-2.5 font-sans font-semibold text-[#5B2E48]">
                      <span>Custom Measurements</span>
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#C8942D]" />
                      <span>Pure Mulmul Lining</span>
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#C8942D]" />
                      <span>WhatsApp Fit Support</span>
                    </div>
                    <Link
                      href="/stitching-services"
                      className="inline-flex items-center gap-1 font-sans font-bold text-[#6B0652] hover:text-[#3D0231] transition-colors shrink-0"
                    >
                      <span>Book Stitching Consultation</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/about"
              className={`relative py-1 hover:text-[#720156] transition-colors ${
                pathname === '/about'
                  ? 'text-[#720156] font-semibold after:content-[""] after:absolute after:-bottom-0.5 after:inset-x-0 after:h-[2px] after:bg-[#720156] after:rounded-full'
                  : ''
              }`}
            >
              About
            </Link>

            <Link
              href="/faq"
              className={`relative py-1 hover:text-[#720156] transition-colors ${
                pathname === '/faq'
                  ? 'text-[#720156] font-semibold after:content-[""] after:absolute after:-bottom-0.5 after:inset-x-0 after:h-[2px] after:bg-[#720156] after:rounded-full'
                  : ''
              }`}
            >
              FAQ
            </Link>

            <Link
              href="/contact"
              className={`relative py-1 hover:text-[#720156] transition-colors ${
                pathname === '/contact'
                  ? 'text-[#720156] font-semibold after:content-[""] after:absolute after:-bottom-0.5 after:inset-x-0 after:h-[2px] after:bg-[#720156] after:rounded-full'
                  : ''
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Clean Minimal Action Bar (Search | Sign In | Wishlist | Cart) */}
          <div className="flex items-center gap-3.5 sm:gap-5 text-[#2A1B24]">
            {/* Search */}
            <button
              type="button"
              onClick={() => {
                setIsUserMenuOpen(false);
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="hidden sm:inline-flex w-9 h-9 rounded-full items-center justify-center hover:bg-[#FAF1F6] hover:text-[#720156] transition-colors cursor-pointer"
              aria-label="Search collections or SKU"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>

            {/* Sign In / Account */}
            <div className="relative" ref={userMenuRef}>
              {isAuthenticated ? (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsUserMenuOpen(!isUserMenuOpen);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium hover:text-[#720156] transition-colors cursor-pointer"
                  aria-label="User account"
                >
                  <UserIcon className="w-[18px] h-[18px] stroke-[1.75]" />
                  <span className="hidden sm:inline">{user?.firstName || 'Account'}</span>
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsUserMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium hover:text-[#720156] transition-colors"
                  aria-label="Sign in"
                >
                  <UserIcon className="w-[18px] h-[18px] stroke-[1.75]" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              )}

              {isUserMenuOpen && isAuthenticated && (
                <div className="absolute right-0 top-full mt-3 w-56 bg-white border border-[#EFE4EB] rounded-2xl shadow-[0_16px_40px_rgba(114,1,86,0.12)] py-2 z-50 text-xs">
                  <div className="px-4 py-2.5 border-b border-[#F5EBF1]">
                    <p className="font-semibold text-[#1E1326] truncate">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="text-[11px] text-[#7D6E8A] truncate">{user?.email}</p>
                  </div>
                  <Link
                    href="/account"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="block px-4 py-2.5 text-[#2A1B24] hover:bg-[#FAF5F8] hover:text-[#720156] font-medium"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/account/orders"
                    onClick={() => setIsUserMenuOpen(false)}
                    className="block px-4 py-2.5 text-[#2A1B24] hover:bg-[#FAF5F8] hover:text-[#720156] font-medium"
                  >
                    Order History
                  </Link>
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      setShowLogoutConfirm(true);
                    }}
                    className="w-full text-left px-4 py-2.5 text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Logout
                  </button>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative inline-flex w-9 h-9 rounded-full items-center justify-center hover:bg-[#FAF1F6] hover:text-[#720156] transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.75]" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-gradient-to-br from-[#8A0368] to-[#560140] text-[#FFF4D4] ring-2 ring-[#FFFDF9] text-[9.5px] font-bold min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center leading-none shadow-[0_2px_8px_rgba(114,1,86,0.3)]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => {
                setIsUserMenuOpen(false);
                setIsMobileMenuOpen(false);
                setIsCartOpen(true);
              }}
              className="relative inline-flex w-9 h-9 rounded-full items-center justify-center hover:bg-[#FAF1F6] hover:text-[#720156] transition-colors cursor-pointer"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-[18px] h-[18px] stroke-[1.75]" />
              <span className="absolute top-0.5 right-0 bg-gradient-to-br from-[#8A0368] to-[#560140] text-[#FFF4D4] ring-2 ring-[#FFFDF9] text-[9.5px] font-bold min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center leading-none shadow-[0_2px_8px_rgba(114,1,86,0.3)]">
                {totalCartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Mobile Search Bar */}
        <div className="block lg:hidden px-4 pt-2.5 pb-0.5 w-full max-w-7xl mx-auto">
          <form onSubmit={handleMobileSearchSubmit} className="relative w-full flex items-center">
            <div className="w-full bg-[#FAF5F8] border border-[#EFE4EB] focus-within:border-[#720156] focus-within:bg-white rounded-full flex items-center pl-3.5 pr-1.5 py-1.5 transition-colors">
              <Search className="w-4 h-4 text-[#8A7582] shrink-0 mr-2" />
              <input
                type="search"
                value={mobileSearchQuery}
                onChange={(e) => setMobileSearchQuery(e.target.value)}
                placeholder="Search sarees, blouses, or SKU..."
                className="w-full bg-transparent text-xs text-[#1E1326] placeholder:text-[#8A7582] focus:outline-none font-sans"
                enterKeyHint="search"
              />
              {mobileSearchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileSearchQuery('');
                    if (pathname === '/shop') {
                      router.push('/shop');
                    }
                  }}
                  className="p-1 text-[#8A7582] hover:text-[#1E1326] mr-1 shrink-0"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                className="px-3.5 py-1 rounded-full bg-[#720156] text-white text-[11px] font-sans font-semibold shrink-0 active:scale-95 transition-transform"
                aria-label="Search"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* 24K Gold Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#EEDBB3]/35 overflow-hidden"
        >
          <div
            ref={scrollProgressRef}
            className="h-full w-full origin-left will-change-transform"
            style={{
              transform: 'scaleX(0)',
              background: 'linear-gradient(90deg, #A4731E 0%, #ECC972 52%, #720156 100%)',
            }}
          />
        </div>
      </header>

      {/* Mobile Slideout Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#2E0023]/45 backdrop-blur-xs animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-[#FFFDF9] text-[#1E1326] shadow-2xl flex flex-col justify-between overflow-y-auto border-r border-[#E6CA89]/80">
            <div>
              <div className="flex items-center justify-between px-5 py-4 bg-[linear-gradient(105deg,#4A0238_0%,#720156_60%,#580242_100%)] border-b border-[#E5C169]/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-br from-[#FFF1B8] via-[#DDA63A] to-[#9E6B12] shadow-sm shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#2A0021]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/nalmara-logo.jpg"
                        alt="NALMARA FASHION"
                        className="w-full h-full object-cover scale-[1.35] rounded-full"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col items-center leading-none">
                    <span className="font-serif font-semibold text-lg tracking-[0.12em] text-white uppercase leading-none">
                      NALMARA
                    </span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-4 h-[1px] bg-gradient-to-r from-transparent to-[#EBC46B]" />
                      <span className="text-[8.5px] font-sans font-semibold tracking-[0.32em] text-[#EBC46B] uppercase">
                        FASHION
                      </span>
                      <span className="w-4 h-[1px] bg-gradient-to-l from-transparent to-[#EBC46B]" />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-white/15 text-[#FFF6DE] border border-[#E8C778]/50 hover:bg-white/25 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-4 space-y-1">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-[#1E1326] hover:text-[#720156] py-2.5 border-b border-[#F5EBF1]"
                >
                  Home
                </Link>
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-[#1E1326] hover:text-[#720156] py-2.5 border-b border-[#F5EBF1]"
                >
                  Shop All Collections
                </Link>
                <div className="pl-3 space-y-1 py-2 border-b border-[#F5EBF1]">
                  {shopDropdownItems.slice(1).map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-xs font-medium text-[#5B4E66] hover:text-[#720156] py-1.5"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
                <Link
                  href="/stitching-services"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-[#1E1326] hover:text-[#720156] py-2.5 border-b border-[#F5EBF1]"
                >
                  Custom Stitching
                </Link>
                <div className="pl-3 space-y-2.5 py-2.5 border-b border-[#F5EBF1]">
                  {STITCHING_MENU_GROUPS.map((grp) => (
                    <div key={grp.groupId} className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7228]">
                        {grp.badgeNum}. {grp.title}
                      </p>
                      {grp.items.map((item) => (
                        <Link
                          key={item.slug}
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block text-xs font-medium text-[#5B4E66] hover:text-[#720156] py-1 pl-2"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
                <Link
                  href="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-[#1E1326] hover:text-[#720156] py-2.5 border-b border-[#F5EBF1]"
                >
                  About
                </Link>
                <Link
                  href="/faq"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-[#1E1326] hover:text-[#720156] py-2.5 border-b border-[#F5EBF1]"
                >
                  FAQ
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-[#1E1326] hover:text-[#720156] py-2.5"
                >
                  Contact
                </Link>
              </div>
            </div>

            <div className="border-t border-[#F3E9EF] pt-4 text-xs">
              {isAuthenticated ? (
                <div className="space-y-2.5">
                  <p className="text-[#5B4E66]">
                    Signed in as <strong className="text-[#1E1326]">{user?.firstName}</strong>
                  </p>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setShowLogoutConfirm(true);
                    }}
                    className="text-rose-600 font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full py-2.5 text-center bg-[#720156] hover:bg-[#580142] text-white rounded-full font-sans font-semibold tracking-wide transition-colors"
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2E0023]/45 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-[#EFE4EB]">
            <h3 className="font-serif text-xl font-semibold text-[#1E1326]">Sign Out</h3>
            <p className="text-sm text-[#5B4E66]">
              Are you sure you want to sign out of your NALMARA FASHION account?
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-2.5 text-xs font-semibold rounded-full border border-[#E5D4DF] text-[#2A1B24] hover:bg-[#FAF5F8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  logout();
                  setShowLogoutConfirm(false);
                }}
                className="flex-1 py-2.5 text-xs font-semibold rounded-full bg-[#720156] text-white hover:bg-[#580142] transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};
