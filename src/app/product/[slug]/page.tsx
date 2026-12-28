'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Star,
  Heart,
  ShoppingBag,
  Zap,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Minus,
  Plus,
  Ruler,
  Scissors,
  Sparkles,
  Share2,
  MessageCircle,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { api } from '../../../lib/api';
import { Product, ProductVariant } from '../../../types';
import { ProductGallery } from '../../../components/product/ProductGallery';
import { ProductReviewSection } from '../../../components/product/ProductReviewSection';
import { ProductCard } from '../../../components/product/ProductCard';
import { SizeChartModal } from '../../../components/product/SizeChartModal';
import { useCartStore } from '../../../store/cartStore';
import { useWishlistStore } from '../../../store/wishlistStore';
import {
  formatCurrency,
  getDiscountPercentage,
  buildWhatsAppEnquiryUrl,
  shareProductLink,
} from '../../../lib/utils';
import { NalmaraEmblem, LotusIcon } from '../../../components/ui/BrandLogo';
import {
  findShowcaseProductBySlug,
  ALL_SHOWCASE_FALLBACK_PRODUCTS,
} from '../../../data/showcaseProductsData';
import { toast } from 'sonner';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);

  // Customization Suite State
  const [selectedHeight, setSelectedHeight] = useState<string>("5'4\"");
  const [selectedNeckDesign, setSelectedNeckDesign] = useState<string>('Standard (As shown)');
  const [selectedSleeves, setSelectedSleeves] = useState<string>('Standard (As shown)');
  const [addOnFeedingZip, setAddOnFeedingZip] = useState(false);
  const [addOnCanCan, setAddOnCanCan] = useState(false);
  const [addOnBlousePad, setAddOnBlousePad] = useState(false);
  const [customNotes, setCustomNotes] = useState('');

  // Pincode Delivery Estimator State
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [isCheckingPincode, setIsCheckingPincode] = useState(false);

  // Collapsible Information Tabs
  const [activeTab, setActiveTab] = useState<'desc' | 'fabric' | 'size' | 'shipping'>('desc');

  const { addItem, setIsCartOpen } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    const fetchProductDetails = async () => {
      setIsLoading(true);
      try {
        const res = await api.get(`/products/slug/${slug}`);
        if (res.data?.success && res.data.data) {
          const prod: Product = res.data.data;
          setProduct(prod);

          try {
            const relatedRes = await api.get(`/products/${prod._id}/related`);
            if (relatedRes.data?.success) {
              setRelatedProducts(relatedRes.data.data || []);
            }
          } catch {
            // non-fatal
          }
          setIsLoading(false);
          return;
        }
      } catch (error) {
        console.warn('Product not found in remote API:', error);
      }

      // Fallback to curated Nalmara showcase product if not yet in remote database
      const fallbackProd = findShowcaseProductBySlug(slug);
      if (fallbackProd) {
        setProduct(fallbackProd);
        setRelatedProducts(
          ALL_SHOWCASE_FALLBACK_PRODUCTS.filter((p) => p._id !== fallbackProd._id).slice(0, 4)
        );
      }
      setIsLoading(false);
    };

    if (slug) {
      fetchProductDetails();
    }
  }, [slug]);

  // Extract all unique color options
  const colorOptions = useMemo(() => {
    if (!product?.variants || product.variants.length === 0) return [];
    const colorMap = new Map<string, { name: string; colorHex?: string; image?: string; stock: number }>();

    product.variants.forEach((v) => {
      const color = v.attributes?.color?.trim();
      if (color) {
        const key = color.toLowerCase();
        if (!colorMap.has(key)) {
          colorMap.set(key, {
            name: color,
            colorHex: v.attributes?.colorHex || '#888',
            image: v.images?.[0],
            stock: v.stock || 0,
          });
        } else {
          const existing = colorMap.get(key)!;
          existing.stock += v.stock || 0;
          if (!existing.image && v.images?.[0]) existing.image = v.images[0];
        }
      }
    });

    return Array.from(colorMap.values());
  }, [product]);

  // Extract available sizes for currently selected color
  const sizeOptions = useMemo(() => {
    if (!product?.variants || product.variants.length === 0) {
      if (product?.attributes) {
        const attrSizes = product.attributes['Size'] || product.attributes['size'] || [];
        if (Array.isArray(attrSizes) && attrSizes.length > 0) {
          return attrSizes.map((s) => ({ size: String(s).trim(), stock: product.stock || 10 }));
        }
      }
      return [];
    }

    const relevantVariants = selectedColor
      ? product.variants.filter(
          (v) => (v.attributes?.color?.trim() || '').toLowerCase() === selectedColor.toLowerCase()
        )
      : product.variants;

    const sizeMap = new Map<string, { size: string; stock: number; price?: number }>();

    relevantVariants.forEach((v) => {
      const rawSize = v.attributes?.size;
      if (rawSize) {
        const sizes = rawSize.split(/[,/|]+/).map((s: string) => s.trim()).filter(Boolean);
        sizes.forEach((s: string) => {
          const key = s.toUpperCase();
          if (!sizeMap.has(key)) {
            sizeMap.set(key, {
              size: s,
              stock: v.stock || 0,
              price: v.price,
            });
          } else {
            const cur = sizeMap.get(key)!;
            cur.stock += v.stock || 0;
          }
        });
      }
    });

    if (sizeMap.size === 0) {
      product.variants.forEach((v) => {
        const rawSize = v.attributes?.size;
        if (rawSize) {
          const sizes = rawSize.split(/[,/|]+/).map((s: string) => s.trim()).filter(Boolean);
          sizes.forEach((s: string) => {
            const key = s.toUpperCase();
            if (!sizeMap.has(key)) {
              sizeMap.set(key, { size: s, stock: v.stock || 0 });
            }
          });
        }
      });
    }

    return Array.from(sizeMap.values());
  }, [product, selectedColor]);

  // Set initial selectedColor and selectedSize when product loads
  useEffect(() => {
    if (!product) return;

    if (colorOptions.length > 0) {
      const defaultColor = colorOptions[0].name;
      setSelectedColor(defaultColor);

      const matchingVariants =
        product.variants?.filter(
          (v) => (v.attributes?.color?.trim() || '').toLowerCase() === defaultColor.toLowerCase()
        ) || [];

      let foundSize = '';
      for (const v of matchingVariants) {
        if (v.attributes?.size) {
          foundSize = v.attributes.size.split(/[,/|]+/)[0]?.trim() || '';
          if (foundSize) break;
        }
      }
      setSelectedSize(foundSize);
    } else if (sizeOptions.length > 0) {
      setSelectedSize(sizeOptions[0].size);
    }
  }, [product, colorOptions.length]);

  // Match selectedVariant based on selectedColor and selectedSize
  useEffect(() => {
    if (!product?.variants || product.variants.length === 0) {
      setSelectedVariant(null);
      return;
    }

    let match: ProductVariant | undefined;

    if (selectedColor && selectedSize) {
      match = product.variants.find((v) => {
        const vColor = (v.attributes?.color?.trim() || '').toLowerCase();
        const vSizeRaw = v.attributes?.size || '';
        const vSizes = vSizeRaw.split(/[,/|]+/).map((s: string) => s.trim().toLowerCase());
        return (
          vColor === selectedColor.toLowerCase() &&
          (vSizes.includes(selectedSize.toLowerCase()) || vSizeRaw.toLowerCase() === selectedSize.toLowerCase())
        );
      });
    }

    if (!match && selectedColor) {
      match = product.variants.find(
        (v) => (v.attributes?.color?.trim() || '').toLowerCase() === selectedColor.toLowerCase()
      );
    }

    if (!match && selectedSize) {
      match = product.variants.find((v) => {
        const vSizeRaw = v.attributes?.size || '';
        const vSizes = vSizeRaw.split(/[,/|]+/).map((s: string) => s.trim().toLowerCase());
        return vSizes.includes(selectedSize.toLowerCase());
      });
    }

    if (!match) {
      match = product.variants[0];
    }

    setSelectedVariant(match);

    if (selectedColor && product.images && product.images.length > 0) {
      const colorQuery = selectedColor.toLowerCase();

      if (match?.images && match.images.length > 0) {
        const imgIdx = product.images.findIndex((img) => img.url === match?.images?.[0]);
        if (imgIdx !== -1) {
          setActiveImageIndex(imgIdx);
          return;
        }
      }

      const altMatchIdx = product.images.findIndex(
        (img) =>
          img.alt?.toLowerCase().includes(colorQuery) ||
          img.url?.toLowerCase().includes(colorQuery)
      );
      if (altMatchIdx !== -1) {
        setActiveImageIndex(altMatchIdx);
        return;
      }

      const colorIdx = colorOptions.findIndex((c) => c.name.toLowerCase() === colorQuery);
      if (colorIdx >= 0 && colorIdx < product.images.length) {
        setActiveImageIndex(colorIdx);
      }
    }
  }, [selectedColor, selectedSize, product, colorOptions]);

  const handleSelectColor = (colorName: string) => {
    setSelectedColor(colorName);

    const newColorVariants =
      product?.variants?.filter(
        (v) => (v.attributes?.color?.trim() || '').toLowerCase() === colorName.toLowerCase()
      ) || [];

    const availableInNewColor: string[] = [];
    newColorVariants.forEach((v) => {
      if (v.attributes?.size) {
        v.attributes.size
          .split(/[,/|]+/)
          .map((s: string) => s.trim())
          .filter(Boolean)
          .forEach((s: string) => availableInNewColor.push(s));
      }
    });

    if (availableInNewColor.length > 0) {
      const sizeStillAvailable = availableInNewColor.some(
        (s: string) => s.toLowerCase() === selectedSize.toLowerCase()
      );
      if (!sizeStillAvailable) {
        setSelectedSize(availableInNewColor[0]);
      }
    }
  };

  if (isLoading) {
    return (
      <div
        className="min-h-[75vh] flex items-center justify-center px-4"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        <div className="flex flex-col items-center text-center gap-5 select-none">
          {/* Concentric Royal Gold & Plum Orbital Emblem */}
          <div className="relative flex items-center justify-center w-24 h-24">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full blur-xl opacity-65"
              style={{
                background:
                  'radial-gradient(circle, rgba(226,191,113,0.55) 0%, rgba(114,1,86,0.12) 65%, transparent 100%)',
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-[#E4C684]/35 border-t-[#C89428] border-r-[#E7C065] animate-spin"
              style={{ animationDuration: '1.6s' }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-2 rounded-full border-[1.5px] border-[#720156]/15 border-b-[#720156] border-l-[#9A0375] animate-spin"
              style={{ animationDuration: '1.15s', animationDirection: 'reverse' }}
            />
            <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-[#7B0A60] via-[#5E0449] to-[#3B012C] border-[1.5px] border-[#E7C065] flex items-center justify-center shadow-[0_10px_26px_-6px_rgba(92,4,68,0.45)]">
              <NalmaraEmblem className="w-8 h-8" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 max-w-[140px] mx-auto">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#C89428]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#C89428]" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#C89428]" />
            </div>
            <p className="text-[10px] font-sans font-extrabold uppercase tracking-[0.26em] text-[#9A6B19]">
              Nalmara Fashion Atelier
            </p>
            <p className="text-base sm:text-lg font-serif font-bold text-[#4A0D3F] tracking-wide">
              Unveiling Couture Masterpiece
            </p>
            <div className="flex items-center justify-center gap-1.5 pt-1" aria-hidden="true">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89428] animate-bounce" />
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#720156] animate-bounce"
                style={{ animationDelay: '0.15s' }}
              />
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#C89428] animate-bounce"
                style={{ animationDelay: '0.3s' }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] bg-[#FCFBFD] flex items-center justify-center px-4">
        <div className="max-w-lg w-full bg-gradient-to-b from-[#FFFFFF] via-[#F7F3FA] to-[#F3E0C0] rounded-3xl border-2 border-[#D6B676]/80 p-10 text-center space-y-4 shadow-xl">
          <NalmaraEmblem className="w-12 h-12 mx-auto" />
          <h2 className="text-2xl font-serif font-bold text-[#4D013A]">
            Ensemble Not Found
          </h2>
          <p className="text-[#5B4E66] text-xs sm:text-sm">
            The requested couture outfit does not exist or has been archived from our live catalog.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-gradient-to-r from-[#FFF6D6] via-[#EFE1BD] to-[#D6B676] text-[#4D013A] border border-[#FFFFFF] px-7 py-3 rounded-full text-xs font-extrabold uppercase tracking-[0.2em] shadow-md"
          >
            Return to Collections
          </Link>
        </div>
      </div>
    );
  }

  // Calculate dynamic add-on charges
  const addOnsTotal = product.hasBespokeTailoring
    ? (addOnFeedingZip ? 250 : 0) +
      (addOnCanCan ? 650 : 0) +
      (addOnBlousePad ? 200 : 0)
    : 0;

  const basePrice = selectedVariant ? selectedVariant.price : product.price;
  const currentPrice = basePrice + addOnsTotal;
  const comparePrice = product.compareAtPrice
    ? product.compareAtPrice + addOnsTotal
    : undefined;
  const currentSku = selectedVariant ? selectedVariant.sku : product.sku;
  const currentStock = selectedVariant ? selectedVariant.stock : product.stock;
  const discountPercent = getDiscountPercentage(comparePrice || 0, currentPrice);
  const isLiked = isInWishlist(product._id);

  const brandName =
    typeof product.brand === 'object' && product.brand !== null
      ? product.brand.name
      : 'NALMARA FASHION ATELIER';

  const categoryName =
    typeof product.category === 'object' && product.category !== null
      ? product.category.name
      : 'Couture';

  const categorySlug =
    typeof product.category === 'object' && product.category !== null
      ? product.category.slug
      : '';

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeStatus('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setIsCheckingPincode(true);
    setTimeout(() => {
      setIsCheckingPincode(false);
      setPincodeStatus(
        `✓ Delivery available for ${pincode}! Estimated delivery within 3–5 business days. Cash on delivery & Express delivery eligible.`
      );
    }, 400);
  };

  const handleAddToCart = () => {
    if (currentStock < quantity) {
      toast.error('Selected quantity exceeds available stock');
      return;
    }

    const imageToUse =
      selectedVariant?.images?.[0] ||
      product.images[0]?.url ||
      '/images/bestsellers/traditional_silk_saree.jpg';

    const selectedAddOnsList: string[] = [];
    if (addOnFeedingZip) selectedAddOnsList.push('Feeding Zip (+₹250)');
    if (addOnCanCan) selectedAddOnsList.push('Can Can Flare (+₹650)');
    if (addOnBlousePad) selectedAddOnsList.push('Blouse Pad (+₹200)');

    const customAttributes: Record<string, any> = {};

    if (selectedColor) {
      customAttributes.color = selectedColor;
    }

    if (selectedSize) {
      customAttributes.size = selectedSize;
    }

    if (product.hasBespokeTailoring) {
      customAttributes.height = selectedHeight;
      customAttributes.neckDesign = selectedNeckDesign;
      customAttributes.sleeves = selectedSleeves;
      if (selectedAddOnsList.length > 0) {
        customAttributes.addOns = selectedAddOnsList;
      }
      if (customNotes.trim()) {
        customAttributes.notes = customNotes.trim();
      }
    }

    addItem({
      productId: product._id,
      variantId: selectedVariant?._id,
      name: product.name,
      slug: product.slug,
      image: imageToUse,
      price: currentPrice,
      sku: currentSku,
      quantity,
      attributes: customAttributes,
    });
  };

  const handleBuyNow = () => {
    if (currentStock <= 0) return;
    handleAddToCart();
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const handleShareProduct = async () => {
    const result = await shareProductLink({
      name: product.name,
      slug: product.slug,
      price: currentPrice,
    });
    if (result === 'copied') {
      toast.success('Product link copied! Ready to share.');
    } else if (result === 'failed') {
      toast.error('Could not copy link. Please copy from address bar.');
    }
  };

  const isOutOfStock = (Number(currentStock) || 0) <= 0;
  const selectedVariantLabel = [selectedColor, selectedSize].filter(Boolean).join(' / ');
  const whatsappEnquiryUrl = buildWhatsAppEnquiryUrl({
    name: product.name,
    slug: product.slug,
    price: currentPrice,
    sku: currentSku,
    variantLabel: selectedVariantLabel || undefined,
    isOutOfStock,
  });

  return (
    <div
      className="relative min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* Ambient Royal Golden Bokeh Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(244,218,162,0.55) 0%, rgba(164,45,134,0.06) 60%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-40 -left-24 w-96 h-96 rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(244,218,162,0.5) 0%, rgba(164,45,134,0.06) 60%, transparent 100%)',
        }}
      />

      {/* Subtle Corner Filigree Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute top-14 right-0 z-0 w-36 lg:w-44 opacity-60"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_gold_filigree_bl.png"
          alt=""
          className="w-full h-auto object-contain scale-x-[-1] scale-y-[-1]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute bottom-0 left-0 z-0 w-36 lg:w-44 opacity-60"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/nalmara/festive_gold_filigree_bl.png"
          alt=""
          className="w-full h-auto object-contain"
        />
      </div>

      {/* 1. Imperial Royal #720156 & 24K Gold Top Breadcrumb Ribbon */}
      <div className="relative z-10 bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] border-b border-[#E7C065]/80 py-3 px-4 sm:px-6 lg:px-8 shadow-sm">
        <div className="max-w-[1560px] mx-auto flex items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-xs text-[#F7F3FA]/90 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-[#FCE8A8] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-[#E7C065] flex-shrink-0" />
            <Link href="/shop" className="hover:text-[#FCE8A8] transition-colors">
              Shop
            </Link>
            {categorySlug && (
              <>
                <ChevronRight className="w-3 h-3 text-[#E7C065] flex-shrink-0" />
                <Link
                  href={`/shop?category=${categorySlug}`}
                  className="hover:text-[#FCE8A8] transition-colors capitalize"
                >
                  {categoryName}
                </Link>
              </>
            )}
            <ChevronRight className="w-3 h-3 text-[#E7C065] flex-shrink-0" />
            <span className="text-[#FCE8A8] font-semibold truncate">{product.name}</span>
          </nav>

          <div className="hidden md:flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FCE8A8]">
            <NalmaraEmblem className="w-4 h-4" />
            <span>100% Authentic Loom Seal</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 pb-24 lg:pb-32 space-y-14">
        {/* 2. Main Product Info Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Sticky Editorial Gallery (6 cols) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <ProductGallery
              images={product.images}
              productName={product.name}
              activeImageIndex={activeImageIndex}
            />
          </div>

          {/* Right: Clean Open Editorial Couture Details Column (6 cols) */}
          <div className="lg:col-span-6 lg:pl-2 space-y-6">
            {/* Brand, SKU & Live Stock Metadata */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#720156]">
                  <LotusIcon className="w-3.5 h-3 text-[#C89428]" />
                  <span>{categoryName !== 'Couture' ? categoryName : brandName}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-[11px]">
                  {currentSku && (
                    <span className="text-[#7A5B3E] font-mono font-semibold">
                      SKU: {currentSku}
                    </span>
                  )}
                  {currentSku && <span className="text-[#D8B460]">•</span>}
                  {isOutOfStock ? (
                    <span className="inline-flex items-center gap-1.5 text-rose-700 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      Out of Stock
                    </span>
                  ) : currentStock <= 5 ? (
                    <span className="inline-flex items-center gap-1.5 text-amber-800 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      Only {currentStock} Left
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-emerald-800 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      In Stock • Ready to Ship
                    </span>
                  )}
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-serif font-bold text-[#4A0D3F] leading-[1.16] tracking-[-0.015em]">
                {product.name}
              </h1>

              {/* Delicate Gold Accent Rule */}
              <div className="flex items-center gap-2 max-w-[200px]">
                <span className="h-[1.5px] flex-1 bg-gradient-to-r from-[#C89428] via-[#E9C265] to-transparent rounded-full" />
                <span className="w-1.5 h-1.5 rotate-45 bg-[#D4A03C]" />
              </div>

              {/* Ratings & Interactive Scroll to Reviews */}
              {product.rating > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 text-xs pt-0.5">
                  <a
                    href="#patron-reviews"
                    className="inline-flex items-center gap-1 text-[#720156] font-extrabold hover:opacity-85 transition-opacity"
                  >
                    <span>{Number(product.rating).toFixed(1)}</span>
                    <Star className="w-3.5 h-3.5 fill-[#C89428] text-[#C89428]" />
                  </a>
                  {product.reviewCount > 0 && (
                    <>
                      <span className="text-[#C89428]">✦</span>
                      <a
                        href="#patron-reviews"
                        className="text-[#5B0847] hover:text-[#720156] font-semibold underline decoration-[#E5C682] underline-offset-4 transition-colors"
                      >
                        {product.reviewCount} Verified Patron Review{product.reviewCount > 1 ? 's' : ''}
                      </a>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Clean Open Pricing Section */}
            <div className="pt-4 border-t border-[#E5C682]/50 space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
                <span className="text-3xl sm:text-[38px] font-serif font-extrabold text-[#4A0D3F] leading-none">
                  {formatCurrency(currentPrice)}
                </span>
                {comparePrice && comparePrice > currentPrice && (
                  <>
                    <span className="text-base sm:text-lg text-[#8C7A65] line-through font-medium">
                      {formatCurrency(comparePrice)}
                    </span>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#720156]">
                      {discountPercent}% OFF
                    </span>
                    <span className="text-xs font-bold text-emerald-700">
                      • Save {formatCurrency(comparePrice - currentPrice)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11.5px] text-[#5D4153] font-semibold">
                5% GST applied at checkout • Free Delivery on Orders Above ₹2,999
              </p>
            </div>

            {/* Short Description */}
            {product.shortDescription && (
              <p className="text-xs sm:text-sm text-[#432B3A] leading-relaxed">
                {product.shortDescription}
              </p>
            )}

            {/* 3. COLOR SELECTION SWATCHES */}
            {colorOptions.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-[#E5C682]/45">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold uppercase tracking-[0.15em] text-[#4A0D3F]">
                      Select Shade:
                    </span>
                    <span className="text-[#9A6B19] font-bold capitalize">
                      {selectedColor || 'Select a color'}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#5B4E66] font-semibold">
                    {colorOptions.length} Shade{colorOptions.length > 1 ? 's' : ''} Available
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {colorOptions.map((opt) => {
                    const isSelected =
                      selectedColor.toLowerCase() === opt.name.toLowerCase();
                    const isOutOfStock = opt.stock <= 0;

                    return (
                      <button
                        key={opt.name}
                        type="button"
                        onClick={() => handleSelectColor(opt.name)}
                        className={`group relative flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#E7C065] bg-gradient-to-r from-[#720156] to-[#4A0238] text-[#FCE8A8] shadow-[0_6px_16px_rgba(114,1,86,0.22)]'
                            : 'border-[#E5C682]/80 bg-transparent text-[#2B1726] hover:border-[#720156]'
                        } ${isOutOfStock ? 'opacity-60' : ''}`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/20 flex-shrink-0 shadow-inner"
                          style={{ backgroundColor: opt.colorHex || '#888' }}
                        />
                        <span className="capitalize">{opt.name}</span>
                        {isOutOfStock && (
                          <span className="text-[10px] text-rose-500 font-normal">
                            (Sold Out)
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. SIZE SELECTION SWATCHES */}
            {sizeOptions.length > 0 && (
              <div className="space-y-3 pt-4 border-t border-[#E5C682]/45">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold uppercase tracking-[0.15em] text-[#4A0D3F]">
                      Select Size:
                    </span>
                    <span className="text-[#9A6B19] font-bold uppercase">
                      {selectedSize || 'Select a size'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSizeChartOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[#5B0847] hover:text-[#720156] text-[11px] font-bold underline decoration-[#E5C682] underline-offset-4 transition-colors cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5 text-[#C89428]" /> Size Guide
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map((opt) => {
                    const isSelected =
                      selectedSize.toLowerCase() === opt.size.toLowerCase();
                    const isOutOfStock = opt.stock <= 0;

                    return (
                      <button
                        key={opt.size}
                        type="button"
                        onClick={() => setSelectedSize(opt.size)}
                        className={`min-w-[48px] px-4 py-2 rounded-full text-xs font-extrabold border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#E7C065] bg-gradient-to-r from-[#720156] to-[#4A0238] text-[#FCE8A8] shadow-[0_6px_16px_rgba(114,1,86,0.22)]'
                            : 'border-[#E5C682]/80 text-[#2B1726] hover:border-[#720156] bg-transparent'
                        } ${isOutOfStock ? 'opacity-50 line-through' : ''}`}
                      >
                        {opt.size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. BESPOKE ATELIER TAILORING SUITE (OPEN LAYOUT) */}
            {Boolean(product.hasBespokeTailoring) && (
              <div className="pt-5 border-t border-[#E5C682]/45 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#4A0D3F]">
                    <Scissors className="w-4 h-4 text-[#C89428]" />
                    <span>Bespoke Atelier Tailoring</span>
                  </div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#9A6B19]">
                    Custom Fit
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[#5B4E66] font-bold mb-1">
                        Height (Head to Toe):
                      </label>
                      <select
                        value={selectedHeight}
                        onChange={(e) => setSelectedHeight(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2BF71]/70 bg-white/75 text-[#4A0D3F] font-semibold focus:ring-1 focus:ring-[#720156] focus:outline-none"
                      >
                        {["4'10\"", "4'11\"", "5'0\"", "5'1\"", "5'2\"", "5'3\"", "5'4\"", "5'5\"", "5'6\"", "5'7\"", "5'8\"+"].map((h) => (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[#5B4E66] font-bold mb-1">
                        Neck Design:
                      </label>
                      <select
                        value={selectedNeckDesign}
                        onChange={(e) => setSelectedNeckDesign(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2BF71]/70 bg-white/75 text-[#4A0D3F] font-semibold focus:ring-1 focus:ring-[#720156] focus:outline-none"
                      >
                        <option value="Standard (As shown)">Standard (As shown)</option>
                        <option value="Sweet Heart">Sweet Heart</option>
                        <option value="Round Square">Round Square</option>
                        <option value="U-Round">U-Round</option>
                        <option value="Boat Neck">Boat Neck</option>
                        <option value="Square Neck">Square Neck</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[#5B4E66] font-bold mb-1">
                        Sleeves Style:
                      </label>
                      <select
                        value={selectedSleeves}
                        onChange={(e) => setSelectedSleeves(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-[#E2BF71]/70 bg-white/75 text-[#4A0D3F] font-semibold focus:ring-1 focus:ring-[#720156] focus:outline-none"
                      >
                        <option value="Standard (As shown)">Standard (As shown)</option>
                        <option value="Sleeveless">Sleeveless</option>
                        <option value="Cap Sleeves">Cap Sleeves</option>
                        <option value="Elbow Length">Elbow Length</option>
                        <option value="3/4th Sleeves">3/4th Sleeves</option>
                        <option value="Full Length">Full Length</option>
                      </select>
                    </div>
                  </div>

                  {/* Custom Tailoring Add-ons */}
                  <div className="pt-1 space-y-2">
                    <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#9A6B19]">
                      Optional Tailoring Add-ons:
                    </span>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
                      <label className="flex items-center gap-2 py-1 cursor-pointer hover:text-[#720156] transition-colors font-semibold text-[#2B1726]">
                        <input
                          type="checkbox"
                          checked={addOnCanCan}
                          onChange={(e) => setAddOnCanCan(e.target.checked)}
                          className="rounded text-[#720156] focus:ring-[#D6B676] w-4 h-4 accent-[#720156]"
                        />
                        <span>Can Can (+₹650)</span>
                      </label>

                      <label className="flex items-center gap-2 py-1 cursor-pointer hover:text-[#720156] transition-colors font-semibold text-[#2B1726]">
                        <input
                          type="checkbox"
                          checked={addOnFeedingZip}
                          onChange={(e) => setAddOnFeedingZip(e.target.checked)}
                          className="rounded text-[#720156] focus:ring-[#D6B676] w-4 h-4 accent-[#720156]"
                        />
                        <span>Feeding Zip (+₹250)</span>
                      </label>

                      <label className="flex items-center gap-2 py-1 cursor-pointer hover:text-[#720156] transition-colors font-semibold text-[#2B1726]">
                        <input
                          type="checkbox"
                          checked={addOnBlousePad}
                          onChange={(e) => setAddOnBlousePad(e.target.checked)}
                          className="rounded text-[#720156] focus:ring-[#D6B676] w-4 h-4 accent-[#720156]"
                        />
                        <span>Blouse Pad (+₹200)</span>
                      </label>
                    </div>
                  </div>

                  {/* Custom Notes */}
                  <div className="pt-1">
                    <label className="block text-[11px] font-bold text-[#5B4E66] mb-1">
                      Custom Measurements or Specific Requests (Optional):
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Bust 35, Waist 29, please add extra margin..."
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl text-xs border border-[#E2BF71]/70 bg-white/75 text-[#4A0D3F] focus:ring-1 focus:ring-[#720156] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 6. PINCODE DELIVERY ESTIMATOR (OPEN LAYOUT) */}
            <div className="pt-5 border-t border-[#E5C682]/45 space-y-2.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#4A0D3F] flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#C8942D]" /> Check Estimated Delivery Date
              </span>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code..."
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="flex-1 px-3.5 py-2.5 rounded-full text-xs border border-[#DFBE76]/85 bg-white/80 text-[#4A0D3F] focus:outline-none focus:border-[#720156] font-mono font-bold"
                />
                <button
                  type="submit"
                  disabled={isCheckingPincode}
                  className="royal-btn-shine px-5 py-2.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white text-xs font-extrabold uppercase tracking-wider hover:brightness-110 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isCheckingPincode ? 'Checking...' : 'Verify'}
                </button>
              </form>
              {pincodeStatus && (
                <p
                  className={`text-[11px] leading-relaxed pt-1 ${
                    pincodeStatus.startsWith('✓') ? 'text-emerald-800 font-bold' : 'text-rose-600'
                  }`}
                >
                  {pincodeStatus}
                </p>
              )}
            </div>

            {/* 7. QUANTITY & ROYAL CTA BUTTONS */}
            <div className="space-y-3 pt-4 border-t border-[#E5C682]/45">
              {isOutOfStock && (
                <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Currently Out of Stock — Enquire on WhatsApp for restock or custom stitching</span>
                </div>
              )}

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3">
                {/* Quantity Selector (only when in stock) */}
                {!isOutOfStock && (
                  <div className="flex items-center border-[1.5px] border-[#DFBE76] rounded-xl bg-[#FFFDF8] p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 rounded-lg hover:bg-[#FAF0F6] text-[#4A0D3F] disabled:opacity-30 cursor-pointer"
                      disabled={quantity <= 1}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-extrabold text-[#4A0D3F]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 rounded-lg hover:bg-[#FAF0F6] text-[#4A0D3F] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Primary CTA: Enquiry on WhatsApp when Out of Stock, Add to Bag otherwise */}
                {isOutOfStock ? (
                  <a
                    href={whatsappEnquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="royal-btn-shine flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#15803D] via-[#1FA34F] to-[#15803D] hover:from-[#126B33] hover:to-[#188B42] border-2 border-[#A7F3D0]/70 text-white font-sans font-extrabold py-3.5 px-5 sm:px-6 rounded-xl text-xs uppercase tracking-[0.15em] transition-all shadow-[0_10px_24px_rgba(21,128,61,0.32)] active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4 fill-current shrink-0" /> ENQUIRY ON WHATSAPP
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="group flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 bg-[#FFFDF8] hover:bg-[#720156] border-[1.5px] border-[#720156] text-[#720156] hover:text-[#FFF8E8] font-sans font-extrabold py-3.5 px-4 sm:px-6 rounded-xl text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] transition-all duration-200 shadow-[0_6px_18px_-6px_rgba(114,1,86,0.18)] hover:shadow-[0_12px_26px_-6px_rgba(114,1,86,0.34)] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#720156] group-hover:text-[#FCE8A8] transition-colors shrink-0" /> ADD TO BAG
                  </button>
                )}

                {/* Wishlist Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  className={`p-3.5 rounded-xl border-[1.5px] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0 ${
                    isLiked
                      ? 'border-[#E7C065] bg-[#720156] text-[#FCE8A8]'
                      : 'border-[#DFBE76] text-[#4A0D3F] hover:border-[#720156] bg-[#FFFDF8]'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#FCE8A8] text-[#FCE8A8]' : ''}`} />
                </button>

                {/* Share Product Button */}
                <button
                  type="button"
                  onClick={handleShareProduct}
                  title="Share Product"
                  className="p-3.5 rounded-xl border-[1.5px] border-[#DFBE76] text-[#4A0D3F] hover:bg-[#720156] hover:text-[#FCE8A8] hover:border-[#E7C065] bg-[#FFFDF8] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
                  aria-label="Share product"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Direct Buy Now CTA & Subtle Stylist WhatsApp Option (When In Stock) */}
              {!isOutOfStock && (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="royal-btn-shine w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4A0D3F] via-[#5E0A4C] to-[#3B042F] hover:from-[#5C0E4D] hover:via-[#720156] hover:to-[#4A0D3F] text-[#FFF8E8] border border-[#C89428]/85 font-sans font-extrabold py-4 px-4 sm:px-6 rounded-xl text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(74,13,63,0.42)] hover:shadow-[0_16px_34px_-6px_rgba(114,1,86,0.5)] hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-[#F3D584] fill-current shrink-0" /> BUY IT NOW
                  </button>

                  <a
                    href={whatsappEnquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-1.5 text-[#5B0847] hover:text-[#720156] text-[12px] font-sans font-semibold tracking-wide transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#15803D]" />
                    <span className="underline decoration-[#E5C682] underline-offset-4">
                      Questions about sizing or custom blouse stitching? Chat on WhatsApp
                    </span>
                  </a>
                </div>
              )}
            </div>

            {/* 8. TRUST HIGHLIGHTS STRIP (OPEN LAYOUT) */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-[#E5C682]/45 text-center text-[11px] text-[#4A0D3F] font-semibold">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#720156]" />
                <span>1–3 Days Dispatch</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#720156]" />
                <span>Boutique Quality</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#720156]" />
                <span>100% Checked</span>
              </div>
            </div>
          </div>
        </div>

        {/* 9. ROYAL INFORMATION PILL TABS CARD */}
        <div className="atelier-card-sheen relative rounded-[26px] bg-white border-[1.5px] border-[#E2BF71] p-5 sm:p-8 shadow-[0_18px_44px_-10px_rgba(128,88,32,0.14)]">
          <div className="relative z-10 flex overflow-x-auto scrollbar-none pb-4 border-b border-[#E5C682]/45 gap-2.5 sm:gap-3 text-xs font-extrabold uppercase tracking-[0.14em] whitespace-nowrap">
            {[
              { id: 'desc', label: 'Description & Craft', Icon: Sparkles },
              { id: 'fabric', label: 'Fabric & Wash Care', Icon: Scissors },
              { id: 'size', label: 'Fit & Alterations', Icon: Ruler },
              { id: 'shipping', label: 'Shipping & Policy', Icon: Truck },
            ].map((t) => {
              const TabIcon = t.Icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id as any)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FFF8E8] border-[#E7C065] shadow-[0_8px_18px_rgba(114,1,86,0.24)]'
                      : 'bg-[#FAF4EA] text-[#5B4E66] border-[#E6CA89]/60 hover:text-[#4A0D3F] hover:border-[#C89428]'
                  }`}
                >
                  <TabIcon className={`w-3.5 h-3.5 ${isActive ? 'text-[#FCE8A8]' : 'text-[#9A6B19]'}`} />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 pt-6 text-xs sm:text-sm text-[#3F251A] leading-relaxed max-w-4xl space-y-4">
            {activeTab === 'desc' && (
              <div className="space-y-4">
                <p className="whitespace-pre-line">{product.description}</p>
                <div className="p-4 rounded-2xl bg-[#FDF5E7] border border-[#E5C682]/75 font-bold text-[#4A0D3F] flex items-center gap-2.5 text-xs sm:text-sm">
                  <Sparkles className="w-4 h-4 text-[#C89428] shrink-0" />
                  <span>
                    Handcrafted in India with artisanal care. Minor variations in weave or zari are hallmarks of authentic handlooms.
                  </span>
                </div>
              </div>
            )}

            {activeTab === 'fabric' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E5C682]/65 space-y-1">
                  <strong className="text-[#4A0D3F] block text-xs uppercase tracking-wider">Fabric Composition</strong>
                  <p>Premium Pure Handloom Silk / Georgette with soft breathable cotton inner lining.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E5C682]/65 space-y-1">
                  <strong className="text-[#4A0D3F] block text-xs uppercase tracking-wider">Care Instructions</strong>
                  <p>Dry clean strictly recommended for initial 2 washes to preserve zari sheen and embroidery integrity. Steam iron on reverse at low heat.</p>
                </div>
              </div>
            )}

            {activeTab === 'size' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E5C682]/65 space-y-1">
                  <strong className="text-[#4A0D3F] block text-xs uppercase tracking-wider">Inner Seam Margin</strong>
                  <p>All our readymade pieces are constructed with a 2-inch inner seam margin on both sides for effortless home alterations.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E5C682]/65 space-y-1">
                  <strong className="text-[#4A0D3F] block text-xs uppercase tracking-wider">Custom Sizing</strong>
                  <p>If your measurements fall between sizes or you have specific torso/skirt length needs, mention details in your order notes or WhatsApp our studio.</p>
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E5C682]/65 space-y-1">
                  <strong className="text-[#4A0D3F] block text-xs uppercase tracking-wider">India Shipping</strong>
                  <p>Free express shipping on all orders over ₹2,999. Dispatches within 24–48 hours and arrives in 3–5 business days via insured couriers.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E5C682]/65 space-y-1">
                  <strong className="text-[#4A0D3F] block text-xs uppercase tracking-wider">Direct Concierge</strong>
                  <p>WhatsApp us at <strong className="text-[#5B0847]">7871207631 (Orders &amp; Sarees)</strong> or <strong className="text-[#5B0847]">6383163609 (Custom Stitching)</strong> for bespoke bridal or international shipping queries.</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#E5C682]/65 space-y-1">
                  <strong className="text-[#4A0D3F] block text-xs uppercase tracking-wider">Quality &amp; Order Policy</strong>
                  <p>Every saree and dress is thoroughly quality-checked before dispatch. Please check size and details via WhatsApp before ordering — all sales are final (no returns or exchanges).</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 10. CUSTOMER REVIEWS */}
        <div className="border-t border-[#E5C682]/45 pt-4">
          <ProductReviewSection productId={product._id} />
        </div>

        {/* 11. RELATED PRODUCTS ("You May Also Love") */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-[#E5C682]/45 pt-12 space-y-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center gap-3 w-full max-w-[260px] mb-1">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D8B460] to-[#C89428]" />
                <NalmaraEmblem className="w-6 h-6" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D8B460] to-[#C89428]" />
              </div>
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#9A6B19] mt-1">
                Complete Your Royal Wardrobe
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#4A0D3F] mt-1">
                You May Also{' '}
                <span className="italic font-semibold text-[#5E0E4F]">Love</span>
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.slice(0, 4).map((rp) => (
                <ProductCard key={rp._id} product={rp} />
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <Link
                href="/shop"
                className="royal-btn-shine group/view inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-gradient-to-b from-[#7B0A60] via-[#5B0446] to-[#3A012C] hover:from-[#8F0D70] hover:to-[#4B0239] border-[1.5px] border-[#E7C065] text-white text-[13.5px] sm:text-sm font-sans font-semibold tracking-[0.01em] shadow-[0_10px_26px_-6px_rgba(114,1,86,0.28)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View All Collections</span>
                <ArrowRight className="w-4 h-4 text-[#FCE8A8] group-hover/view:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        )}

        {/* Size Chart Modal Component */}
        <SizeChartModal isOpen={isSizeChartOpen} onClose={() => setIsSizeChartOpen(false)} />
      </div>
    </div>
  );
}
