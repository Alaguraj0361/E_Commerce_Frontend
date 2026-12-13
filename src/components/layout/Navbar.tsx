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
  Search,
  Sparkles,
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useAuthStore } from '../../store/authStore';
import { useCategoryStore } from '../../store/categoryStore';
import { STITCHING_MENU_GROUPS } from '../../data/stitchingServicesData';

const ANNOUNCEMENTS = [
  'Free Pan-India Delivery Above ₹2,999 • Express Tamil Nadu Shipping',
  'Custom Boutique Stitching, Bridal Aari & Designer Blouses',
  'Handpicked Kanchipuram Silks, Festive Lehengas & Kids Pattu Wear',
  '100% Quality Checked Fabrics • Crafted with Love in Thoothukudi',
];

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSearchQuery, setMobileSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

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
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
      {/* 01. Top Marquee Announcement Bar — Desktop Only */}
      <div className="hidden lg:block w-full bg-[#720156] text-white text-[11px] sm:text-xs py-2 overflow-hidden select-none">
        <div className="animate-marquee flex items-center">
          {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((text, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-6 whitespace-nowrap font-sans font-medium tracking-wide"
            >
              <Sparkles className="w-3 h-3 text-[#EFE1BD] shrink-0" />
              <span className="text-[#FFFDFB]">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 02. Sticky Desktop Editorial Header (Hidden on Mobile) */}
      <header
        className={`hidden lg:block sticky top-0 z-50 w-full transition-all duration-300 bg-[#FFFDFB]/95 backdrop-blur-md border-b ${
          isScrolled
            ? 'border-[#EFE4EB] shadow-[0_8px_28px_rgba(114,1,86,0.10)] py-2.5'
            : 'border-[#F3E9EF] py-3.5'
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

            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#D6B676]/80 bg-[#4D013A] shrink-0 transition-transform duration-300 group-hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/nalmara-logo.jpg"
                  alt="NALMARA FASHION"
                  className="w-full h-full object-cover scale-[1.34]"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-serif text-lg sm:text-[22px] font-bold tracking-[0.08em] text-[#720156] uppercase">
                  NALMARA
                </span>
                <span className="text-[8.5px] sm:text-[9px] font-sans font-semibold tracking-[0.28em] text-[#A28142] uppercase mt-0.5">
                  FASHION
                </span>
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
              <div className="absolute left-0 top-full pt-2.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="w-56 rounded-2xl bg-white border border-[#EFE4EB] shadow-[0_16px_40px_rgba(114,1,86,0.12)] py-2 px-1.5">
                  {shopDropdownItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block px-3.5 py-2 rounded-xl text-[13px] font-medium text-[#2A1B24] hover:bg-[#FAF5F8] hover:text-[#720156] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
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
                <div className="w-[690px] xl:w-[750px] rounded-[22px] bg-[#FFFDF8] border-[1.5px] border-[#E2BF71] shadow-[0_22px_50px_rgba(74,13,63,0.18)] overflow-hidden">
                  {/* Top Overview Link Bar */}
                  <Link
                    href="/stitching-services"
                    className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] border-b border-[#E7C065]/75 text-white hover:brightness-110 transition-all"
                  >
                    <span className="font-serif text-sm font-bold tracking-wide text-[#FCE8A8]">
                      All Custom Stitching Studios (15 Bespoke Pages)
                    </span>
                    <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-white bg-white/10 border border-[#E7C065]/70 px-3 py-1 rounded-full">
                      Explore All →
                    </span>
                  </Link>

                  {/* 3-Column Section-Based Stitching Sub-Pages */}
                  <div className="grid grid-cols-3 gap-4 p-4 xl:p-5">
                    {STITCHING_MENU_GROUPS.map((grp) => (
                      <div
                        key={grp.groupId}
                        className="rounded-2xl bg-white border border-[#E6C574]/65 p-3.5 space-y-2.5"
                      >
                        <div className="pb-2 border-b border-[#E6C574]/45">
                          <div className="flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FCE8A8] text-[9.5px] font-extrabold flex items-center justify-center shrink-0">
                              {grp.badgeNum}
                            </span>
                            <span className="font-serif text-[13.5px] font-bold text-[#4A0D3F] leading-tight">
                              {grp.title}
                            </span>
                          </div>
                          <p className="text-[9.5px] font-sans font-bold tracking-[0.16em] text-[#9A7228] uppercase mt-1">
                            {grp.subtitle}
                          </p>
                        </div>

                        <div className="space-y-1">
                          {grp.items.map((item) => {
                            const isItemActive = pathname === item.href;
                            return (
                              <Link
                                key={item.slug}
                                href={item.href}
                                className={`block px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${
                                  isItemActive
                                    ? 'bg-gradient-to-r from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] font-semibold'
                                    : 'text-[#2B1726] hover:bg-[#FAF3E6] hover:text-[#720156]'
                                }`}
                              >
                                {item.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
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
            <Link
              href="/shop"
              className="hidden sm:inline-flex items-center justify-center hover:text-[#720156] transition-colors"
              aria-label="Search collections"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </Link>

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
              className="relative inline-flex items-center justify-center hover:text-[#720156] transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px] stroke-[1.75]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#720156] text-white text-[10px] font-bold min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center leading-none">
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
              className="relative inline-flex items-center justify-center hover:text-[#720156] transition-colors cursor-pointer"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-[18px] h-[18px] stroke-[1.75]" />
              <span className="absolute -top-2 -right-2.5 bg-[#720156] text-white text-[10px] font-bold min-w-[17px] h-[17px] px-1 rounded-full flex items-center justify-center leading-none">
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
                placeholder="Search sarees, blouses, lehengas, gowns..."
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
      </header>

      {/* Mobile Slideout Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#2E0023]/45 backdrop-blur-xs animate-fade-in"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-full max-w-xs bg-white text-[#1E1326] p-6 shadow-2xl flex flex-col justify-between overflow-y-auto border-r border-[#EFE4EB]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#F3E9EF]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-[#D6B676]/80 bg-[#4D013A]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/nalmara-logo.jpg"
                      alt="NALMARA FASHION"
                      className="w-full h-full object-cover scale-[1.34]"
                    />
                  </div>
                  <span className="font-serif font-bold text-base tracking-[0.1em] text-[#720156]">
                    NALMARA
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-[#7D6E8A] hover:bg-[#FAF5F8] hover:text-[#1E1326]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-4 space-y-1">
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
    </>
  );
};
