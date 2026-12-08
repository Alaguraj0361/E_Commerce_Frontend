'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Filter,
  X,
  SlidersHorizontal,
  ChevronDown,
  LayoutGrid,
  List,
  Sparkles,
  CheckCircle2,
  Scissors,
  ArrowRight,
} from 'lucide-react';
import { api } from '../../lib/api';
import { Product, Category, Brand } from '../../types';
import { ProductCard } from '../../components/product/ProductCard';
import { LotusIcon, NalmaraEmblem } from '../../components/ui/BrandLogo';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';

const BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') ||
  'https://e-commerce-backend-4c4d.onrender.com';

function resolveCategoryImageUrl(rawUrl?: string): string {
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

function getCategoryHeroDetails(slug: string, categories: Category[]) {
  const matchedCat = categories.find((c) => c.slug === slug);
  const key = `${slug} ${matchedCat?.name || ''}`.toLowerCase();

  if (!slug) {
    return {
      badge: 'SHOP ALL COLLECTIONS • THOOTHUKUDI',
      line1: 'ALL COLLECTIONS',
      line2: 'Exclusive Edit',
      description:
        'Explore our complete catalog of handpicked Kanchipuram silk sarees, designer blouses, flared party gowns, lehengas, kurti sets, and traditional kids pattu wear.',
      pills: ['100% Quality Checked', 'Custom Stitching Available', 'Express TN Delivery'],
      image: '/images/nalmara/hd/prod_designer_saree_hd.jpg',
    };
  }

  if (key.includes('blouse') || key.includes('aari')) {
    return {
      badge: 'DESIGNER & BRIDAL BLOUSES',
      line1: matchedCat ? matchedCat.name.toUpperCase() : 'DESIGNER',
      line2: 'Blouse Atelier',
      description:
        matchedCat?.description ||
        'Handcrafted bridal Aari work blouses, zardozi embroidered silk blouses, and ready-to-stitch designer blouse pieces with custom tailoring options.',
      pills: ['Hand Aari & Zardozi', 'Pure Silk & Velvet', 'Custom Fit Tailoring'],
      image: resolveCategoryImageUrl(matchedCat?.image) || '/images/nalmara/hd/cat_blouses_hd.jpg',
    };
  }

  if (key.includes('kid') || key.includes('pattu') || key.includes('frock')) {
    return {
      badge: 'KIDS TRADITIONAL & PARTY WEAR',
      line1: matchedCat ? matchedCat.name.toUpperCase() : 'KIDSWEAR &',
      line2: 'Pattu Pavadai Edit',
      description:
        matchedCat?.description ||
        'Authentic South Indian Pattu Pavadai Sattai, festive silk frocks, and birthday party gowns crafted with ultra-soft breathable cotton lining for kids.',
      pills: ['Soft Cotton Lining', 'Pattu Pavadai & Frocks', 'Custom Kids Sizing'],
      image: resolveCategoryImageUrl(matchedCat?.image) || '/images/nalmara/hd/cat_kidswear_hd.jpg',
    };
  }

  if (key.includes('dress') || key.includes('gown') || key.includes('anarkali') || key.includes('party')) {
    return {
      badge: 'FESTIVE & PARTY WEAR COUTURE',
      line1: matchedCat ? matchedCat.name.toUpperCase() : 'DRESSES &',
      line2: 'Party Wear Gowns',
      description:
        matchedCat?.description ||
        'Floor-length flared Anarkali gowns, organza party dresses, and festive reception ensembles designed for effortless movement and royal grace.',
      pills: ['Flared Silhouette', 'Full Inner Lining', 'Custom Length Alteration'],
      image:
        resolveCategoryImageUrl(matchedCat?.image) || '/images/nalmara/hd/cat_dresses_gowns_hd.jpg',
    };
  }

  if (key.includes('lehenga') || key.includes('choli') || key.includes('bridal')) {
    return {
      badge: 'BRIDAL & FESTIVE LEHENGAS',
      line1: matchedCat ? matchedCat.name.toUpperCase() : 'LEHENGAS &',
      line2: 'Half Saree Edit',
      description:
        matchedCat?.description ||
        'Richly embroidered bridal lehenga cholis and traditional South Indian Half Saree / Dhavani sets with heavy zari borders and custom blouse stitching.',
      pills: ['Kalidar Bridal Flare', 'Matching Dupatta & Choli', 'Custom Tassel Finishing'],
      image: resolveCategoryImageUrl(matchedCat?.image) || '/images/nalmara/hd/cat_lehengas_hd.jpg',
    };
  }

  if (key.includes('kurti') || key.includes('salwar') || key.includes('suit')) {
    return {
      badge: 'EVERYDAY & FESTIVE ETHNIC SETS',
      line1: matchedCat ? matchedCat.name.toUpperCase() : 'KURTI SETS &',
      line2: 'Salwar Suits',
      description:
        matchedCat?.description ||
        'Elegant silk blend kurti sets, straight-cut salwar suits, and festive coordinate sets tailored for everyday sophistication and celebratory comfort.',
      pills: ['Breathable Silk & Cotton', 'Palazzo & Pant Sets', 'Custom Kurti Stitching'],
      image:
        resolveCategoryImageUrl(matchedCat?.image) || '/images/nalmara/hd/cat_kurti_sets_hd.jpg',
    };
  }

  return {
    badge: 'HANDPICKED SILK & ETHNIC WEAVES',
    line1: matchedCat ? matchedCat.name.toUpperCase() : slug.replace(/-/g, ' ').toUpperCase(),
    line2: 'Collection',
    description:
      matchedCat?.description ||
      'Authentic Kanchipuram silks, soft silk weaves, and festive drapes handpicked for vibrant zari luster, rich pallus, and heirloom durability.',
    pills: ['6.3m with Blouse Piece', 'Pure Zari Weave', 'Custom Blouse Stitching'],
    image: resolveCategoryImageUrl(matchedCat?.image) || '/images/nalmara/hd/cat_sarees_hd.jpg',
  };
}

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [rating, setRating] = useState(searchParams.get('rating') || '');
  const [inStock, setInStock] = useState(searchParams.get('inStock') === 'true');
  const [hasDiscount, setHasDiscount] = useState(searchParams.get('hasDiscount') === 'true');
  const [sort, setSort] = useState(searchParams.get('sort') || 'featured');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [page, setPage] = useState(parseInt(searchParams.get('page') || '1', 10));
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  // Synchronize state whenever URL search parameters change
  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || '');
    setSelectedBrand(searchParams.get('brand') || '');
    setSearchQuery(searchParams.get('search') || '');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setRating(searchParams.get('rating') || '');
    setInStock(searchParams.get('inStock') === 'true');
    setHasDiscount(searchParams.get('hasDiscount') === 'true');
    setSort(searchParams.get('sort') || 'featured');
    setPage(parseInt(searchParams.get('page') || '1', 10));
  }, [searchParams]);

  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
    setPage(1);
    const params = new URLSearchParams(searchParams.toString());
    if (slug) {
      params.set('category', slug);
    } else {
      params.delete('category');
    }
    params.set('page', '1');
    router.push(`/shop?${params.toString()}`);
  };

  const handlePricePreset = (min: string, max: string) => {
    setMinPrice(min);
    setMaxPrice(max);
    setPage(1);
    const params = new URLSearchParams(searchParams.toString());
    if (min) params.set('minPrice', min);
    else params.delete('minPrice');
    if (max) params.set('maxPrice', max);
    else params.delete('maxPrice');
    params.set('page', '1');
    router.push(`/shop?${params.toString()}`);
  };

  // Load Categories & Brands from API
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          api.get('/categories'),
          api.get('/brands'),
        ]);
        if (catRes.data?.success && Array.isArray(catRes.data.data)) {
          setCategories(catRes.data.data);
        }
        if (brandRes.data?.success && Array.isArray(brandRes.data.data)) {
          setBrands(brandRes.data.data);
        }
      } catch (error) {
        console.error('Failed to load categories/brands:', error);
      }
    };
    fetchMetadata();
  }, []);

  // Fetch Products based on live filters
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCategory) params.set('category', selectedCategory);
        if (selectedBrand) params.set('brand', selectedBrand);
        if (minPrice) params.set('minPrice', minPrice);
        if (maxPrice) params.set('maxPrice', maxPrice);
        if (rating) params.set('rating', rating);
        if (inStock) params.set('inStock', 'true');
        if (hasDiscount) params.set('hasDiscount', 'true');
        if (sort) params.set('sort', sort);
        if (searchQuery) params.set('search', searchQuery);
        if (searchParams.get('filter') === 'new-arrivals') params.set('newArrival', 'true');
        if (searchParams.get('filter') === 'best-sellers') params.set('bestSeller', 'true');
        if (searchParams.get('filter') === 'offers') params.set('hasDiscount', 'true');
        params.set('page', page.toString());
        params.set('limit', '12');

        const res = await api.get(`/products?${params.toString()}`);
        if (res.data?.success && Array.isArray(res.data.data)) {
          setProducts(res.data.data);
          if (res.data.meta) {
            setTotalPages(res.data.meta.totalPages || 1);
            setTotalProducts(res.data.meta.total || res.data.data.length);
          } else {
            setTotalProducts(res.data.data.length);
            setTotalPages(1);
          }
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [
    selectedCategory,
    selectedBrand,
    minPrice,
    maxPrice,
    rating,
    inStock,
    hasDiscount,
    sort,
    searchQuery,
    page,
    searchParams,
  ]);

  const clearAllFilters = () => {
    setSelectedCategory('');
    setSelectedBrand('');
    setMinPrice('');
    setMaxPrice('');
    setRating('');
    setInStock(false);
    setHasDiscount(false);
    setSearchQuery('');
    setSort('featured');
    setPage(1);
    router.push('/shop');
  };

  const activeFiltersCount = [
    selectedCategory,
    selectedBrand,
    minPrice,
    maxPrice,
    rating,
    inStock,
    hasDiscount,
    searchQuery,
  ].filter(Boolean).length;

  const heroProfile = getCategoryHeroDetails(selectedCategory, categories);

  return (
    <div className="min-h-screen bg-[#FCFBFD] text-[#1E1326]">
      {/* 1. CLEAN EDITORIAL BANNER */}
      <InnerPageBanner
        title={heroProfile.line1 || 'Collections'}
        titleHighlight={heroProfile.line2 || ''}
        badge={heroProfile.badge || 'NALMARA FASHION'}
        image={heroProfile.image || '/images/nalmara/hd/hero_panoramic_master.jpg'}
        subtitle={heroProfile.description}
        breadcrumb={[
          { label: 'Shop', href: '/shop' },
          ...(selectedCategory ? [{ label: selectedCategory.replace(/-/g, ' ') }] : []),
        ]}
      />

      {/* QUICK CATEGORY PILLS BAR */}
      {categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center touch-pan-x">
            <button
              type="button"
              onClick={() => handleCategorySelect('')}
              className={`px-4 py-2 rounded-full text-xs font-sans font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                !selectedCategory
                  ? 'bg-[#720156] text-[#F7EED7] border-[#720156] shadow-xs'
                  : 'bg-white text-[#2E203B] border-[#E5DBEE] hover:border-[#720156]'
              }`}
            >
              All Collections
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat._id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.slug)}
                  className={`px-4 py-2 rounded-full text-xs font-sans font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#720156] text-[#F7EED7] border-[#720156] shadow-xs'
                      : 'bg-white text-[#2E203B] border-[#E5DBEE] hover:border-[#720156]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. MAIN SHOP CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Clean Results Count & Sort Bar */}
        <div className="rounded-2xl bg-white border border-[#EAE2F0] px-4 sm:px-6 py-3.5 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#5B4E66]">
            Showing <strong className="text-[#1E1326] font-semibold">{products.length}</strong> of{' '}
            <strong className="text-[#1E1326] font-semibold">{totalProducts}</strong> pieces
          </p>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 sm:gap-3 w-full sm:w-auto">
            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-[#720156] text-[#F7EED7] px-4 py-2 rounded-full text-xs font-semibold shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>

            {/* Sort Select */}
            <div className="relative flex-1 sm:flex-initial min-w-[175px]">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="w-full appearance-none bg-[#FCFBFD] border border-[#E5DBEE] rounded-full px-4 py-2 pr-8 text-xs font-semibold text-[#1E1326] focus:outline-none focus:border-[#720156] cursor-pointer"
              >
                <option value="featured">Featured Collection</option>
                <option value="newest">Newest Releases</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#7D6E8A] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* View Mode Switcher */}
            <div className="hidden sm:flex items-center bg-[#F7F3FA] border border-[#EAE2F0] rounded-full p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-full transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#720156] text-[#F7EED7]'
                    : 'text-[#6B5A7A] hover:text-[#1E1326]'
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-full transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#720156] text-[#F7EED7]'
                    : 'text-[#6B5A7A] hover:text-[#1E1326]'
                }`}
                aria-label="List view"
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Layout: Sidebar + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 pt-7">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block space-y-6">
            <div className="bg-white rounded-2xl border border-[#EAE2F0] p-5 space-y-5 shadow-subtle">
              <div className="flex items-center justify-between pb-3 border-b border-[#F2ECF7]">
                <h3 className="font-serif font-semibold text-base text-[#1E1326] flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#720156]" />
                  <span>Filters</span>
                </h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-xs text-[#720156] hover:underline font-semibold cursor-pointer"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7A3E]">
                  Categories
                </h4>
                <div className="space-y-1">
                  <button
                    onClick={() => handleCategorySelect('')}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      !selectedCategory
                        ? 'bg-[#720156] text-[#F7EED7] font-semibold'
                        : 'text-[#2E203B] hover:bg-[#F7F3FA]'
                    }`}
                  >
                    All Collections
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c._id}
                      onClick={() => handleCategorySelect(c.slug)}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                        selectedCategory === c.slug
                          ? 'bg-[#720156] text-[#F7EED7] font-semibold'
                          : 'text-[#2E203B] hover:bg-[#F7F3FA]'
                      }`}
                    >
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter Presets */}
              <div className="space-y-2.5 pt-4 border-t border-[#F2ECF7]">
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7A3E]">
                  Shop by Price
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => handlePricePreset('', '799')}
                    className={`p-2 rounded-xl border text-center transition-colors cursor-pointer ${
                      maxPrice === '799' && !minPrice
                        ? 'border-[#720156] bg-[#720156] text-[#F7EED7] font-semibold'
                        : 'border-[#E5DBEE] bg-white text-[#2E203B] hover:border-[#720156]'
                    }`}
                  >
                    Under ₹799
                  </button>
                  <button
                    onClick={() => handlePricePreset('800', '1499')}
                    className={`p-2 rounded-xl border text-center transition-colors cursor-pointer ${
                      minPrice === '800' && maxPrice === '1499'
                        ? 'border-[#720156] bg-[#720156] text-[#F7EED7] font-semibold'
                        : 'border-[#E5DBEE] bg-white text-[#2E203B] hover:border-[#720156]'
                    }`}
                  >
                    ₹800 – ₹1,499
                  </button>
                  <button
                    onClick={() => handlePricePreset('1500', '2999')}
                    className={`p-2 rounded-xl border text-center transition-colors cursor-pointer ${
                      minPrice === '1500' && maxPrice === '2999'
                        ? 'border-[#720156] bg-[#720156] text-[#F7EED7] font-semibold'
                        : 'border-[#E5DBEE] bg-white text-[#2E203B] hover:border-[#720156]'
                    }`}
                  >
                    ₹1,500 – ₹2,999
                  </button>
                  <button
                    onClick={() => handlePricePreset('3000', '')}
                    className={`p-2 rounded-xl border text-center transition-colors cursor-pointer ${
                      minPrice === '3000' && !maxPrice
                        ? 'border-[#720156] bg-[#720156] text-[#F7EED7] font-semibold'
                        : 'border-[#E5DBEE] bg-white text-[#2E203B] hover:border-[#720156]'
                    }`}
                  >
                    ₹3,000+
                  </button>
                </div>
              </div>

              {/* Additional Options */}
              <div className="space-y-2.5 pt-4 border-t border-[#F2ECF7]">
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7A3E]">
                  Availability
                </h4>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2.5 cursor-pointer text-[#2E203B] font-medium">
                    <input
                      type="checkbox"
                      checked={inStock}
                      onChange={(e) => setInStock(e.target.checked)}
                      className="rounded w-4 h-4 accent-[#720156]"
                    />
                    <span>In Stock Only</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer text-[#2E203B] font-medium">
                    <input
                      type="checkbox"
                      checked={hasDiscount}
                      onChange={(e) => setHasDiscount(e.target.checked)}
                      className="rounded w-4 h-4 accent-[#720156]"
                    />
                    <span>Special Offers & Discounts</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid Column */}
          <main className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl border border-[#EAE2F0] p-3 space-y-3 animate-pulse"
                  >
                    <div className="aspect-[3/4] bg-[#F3EDF8] rounded-xl" />
                    <div className="h-4 bg-[#F3EDF8] rounded w-3/4" />
                    <div className="h-3 bg-[#F3EDF8] rounded w-1/2" />
                    <div className="h-8 bg-[#F3EDF8] rounded-full" />
                  </div>
                ))}
              </div>
            ) : products.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6'
                    : 'space-y-4'
                }
              >
                {products.map((prod) => (
                  <ProductCard key={prod._id} product={prod} viewMode={viewMode} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl border border-[#EAE2F0] p-12 text-center space-y-4 shadow-subtle">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#F7F3FA] border border-[#EAE2F0] flex items-center justify-center">
                  <LotusIcon className="w-6 h-6 text-[#720156]" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1E1326]">
                  No Matching Pieces Found
                </h3>
                <p className="text-sm text-[#5B4E66] max-w-sm mx-auto">
                  Try clearing your filters or exploring our other curated collections.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-7 py-2.5 rounded-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-10">
                {[...Array(totalPages)].map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => {
                        setPage(pNum);
                        const params = new URLSearchParams(searchParams.toString());
                        params.set('page', pNum.toString());
                        router.push(`/shop?${params.toString()}`);
                      }}
                      className={`w-9 h-9 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        page === pNum
                          ? 'bg-[#720156] text-[#F7EED7]'
                          : 'bg-white border border-[#E5DBEE] text-[#2E203B] hover:border-[#720156]'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Slide-over Modal */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#1B072A]/45 backdrop-blur-xs"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white border-l border-[#EAE2F0] p-6 shadow-2xl overflow-y-auto flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#F2ECF7]">
                <h3 className="font-serif font-semibold text-lg text-[#1E1326]">
                  Filters
                </h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1.5 rounded-full bg-[#F7F3FA] text-[#720156]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7A3E]">
                  Categories
                </span>
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      handleCategorySelect('');
                      setIsMobileFilterOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium ${
                      !selectedCategory
                        ? 'bg-[#720156] text-[#F7EED7] font-semibold'
                        : 'text-[#2E203B] bg-[#F7F3FA]'
                    }`}
                  >
                    All Collections
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c._id}
                      onClick={() => {
                        handleCategorySelect(c.slug);
                        setIsMobileFilterOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-medium ${
                        selectedCategory === c.slug
                          ? 'bg-[#720156] text-[#F7EED7] font-semibold'
                          : 'text-[#2E203B] bg-[#F7F3FA]'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#F2ECF7]">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7A3E]">
                  Price Range
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => {
                      handlePricePreset('', '799');
                      setIsMobileFilterOpen(false);
                    }}
                    className="p-2 rounded-xl border border-[#E5DBEE] bg-white text-[#1E1326] font-medium text-center"
                  >
                    Under ₹799
                  </button>
                  <button
                    onClick={() => {
                      handlePricePreset('800', '1499');
                      setIsMobileFilterOpen(false);
                    }}
                    className="p-2 rounded-xl border border-[#E5DBEE] bg-white text-[#1E1326] font-medium text-center"
                  >
                    ₹800 – ₹1,499
                  </button>
                  <button
                    onClick={() => {
                      handlePricePreset('1500', '2999');
                      setIsMobileFilterOpen(false);
                    }}
                    className="p-2 rounded-xl border border-[#E5DBEE] bg-white text-[#1E1326] font-medium text-center"
                  >
                    ₹1,500 – ₹2,999
                  </button>
                  <button
                    onClick={() => {
                      handlePricePreset('3000', '');
                      setIsMobileFilterOpen(false);
                    }}
                    className="p-2 rounded-xl border border-[#E5DBEE] bg-white text-[#1E1326] font-medium text-center"
                  >
                    ₹3,000+
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#F2ECF7] flex gap-3">
              <button
                onClick={() => {
                  clearAllFilters();
                  setIsMobileFilterOpen(false);
                }}
                className="flex-1 py-2.5 text-xs font-semibold rounded-full border border-[#DFD2EA] bg-white text-[#2E203B]"
              >
                Reset
              </button>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2.5 text-xs font-semibold rounded-full bg-[#720156] text-[#F7EED7]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FCFBFD] flex items-center justify-center">
          <div className="text-center space-y-3">
            <LotusIcon className="w-8 h-8 mx-auto text-[#720156] animate-pulse" />
            <p className="text-sm font-sans text-[#5B4E66]">Loading Collections...</p>
          </div>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
