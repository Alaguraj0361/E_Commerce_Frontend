'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  Star,
  ShoppingBag,
  ChevronRight,
  Eye,
  Share2,
  MessageCircle,
} from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useCategoryStore } from '../../store/categoryStore';
import {
  formatCurrency,
  getDiscountPercentage,
  resolveMediaUrl,
  isProductOutOfStock,
  buildWhatsAppEnquiryUrl,
  shareProductLink,
} from '../../lib/utils';
import { ProductQuickViewModal } from './ProductQuickViewModal';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
  variant?: 'default' | 'royal' | 'bestseller';
}

export const ProductCard = ({
  product,
  viewMode = 'grid',
  variant = 'default',
}: ProductCardProps) => {
  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { categories } = useCategoryStore();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const isLiked = isInWishlist(product._id);
  const outOfStock = isProductOutOfStock(product);
  const discountPercent = getDiscountPercentage(
    product.compareAtPrice || 0,
    product.price
  );

  const rawImage =
    product.images && product.images.length > 0 && product.images[0]?.url
      ? product.images[0].url
      : (product as any).image || '';
  const mainImage = resolveMediaUrl(
    rawImage,
    '/images/nalmara/hd/cat_sarees_hd.jpg'
  );

  const categoryName = React.useMemo(() => {
    const rawCat = product.category;
    if (typeof rawCat === 'object' && rawCat !== null && 'name' in rawCat && rawCat.name) {
      return rawCat.name;
    }
    if (typeof rawCat === 'string' && rawCat.trim()) {
      const val = rawCat.trim();
      const matched = categories.find(
        (c) =>
          c._id === val ||
          c.slug.toLowerCase() === val.toLowerCase() ||
          c.name.toLowerCase() === val.toLowerCase()
      );
      if (matched?.name) return matched.name;
      if (!/^[a-f\d]{24}$/i.test(val)) {
        return val.replace(/-/g, ' ');
      }
    }
    return 'Boutique Collection';
  }, [product.category, categories]);

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    name: product.name,
    slug: product.slug,
    price: product.price,
    sku: product.sku,
  });

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (outOfStock) return;

    const firstAvailableVariant =
      product.variants?.find((v) => (Number(v.stock) || 0) > 0) ||
      product.variants?.[0];

    addItem({
      productId: product._id,
      name: product.name,
      slug: product.slug,
      image: mainImage,
      price: firstAvailableVariant?.price ?? product.price,
      sku: firstAvailableVariant?.sku || product.sku || `SKU-${product._id}`,
      quantity: 1,
      variantId: firstAvailableVariant?._id,
    });
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const result = await shareProductLink({
      name: product.name,
      slug: product.slug,
      price: product.price,
    });
    if (result === 'copied') {
      toast.success('Product link copied! Ready to share.');
    } else if (result === 'failed') {
      toast.error('Could not copy link. Please try again.');
    }
  };

  // =========================================================================
  // LIST VIEW LAYOUT
  // =========================================================================
  if (viewMode === 'list') {
    return (
      <>
        <div className="group relative atelier-card-sheen bg-white rounded-2xl border border-[#E4C684]/85 hover:border-[#C99A3B] shadow-[0_10px_28px_-8px_rgba(128,88,32,0.12)] hover:shadow-[0_18px_40px_-8px_rgba(114,1,86,0.18)] transition-all duration-300 overflow-hidden flex flex-col sm:flex-row">
          <Link
            href={`/product/${product.slug}`}
            className="relative aspect-[3/4] sm:w-52 shrink-0 overflow-hidden bg-[#F7F3FA] block"
          >
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, 220px"
              className={`object-cover object-top group-hover:scale-105 transition-transform duration-500 ${
                outOfStock ? 'opacity-80' : ''
              }`}
              unoptimized
            />
            {outOfStock ? (
              <span className="absolute top-3 left-3 bg-[#3A1E2F]/92 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide">
                Out of Stock
              </span>
            ) : discountPercent > 0 ? (
              <span className="absolute top-3 left-3 bg-[#720156] text-[#F7EED7] text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide">
                {discountPercent}% OFF
              </span>
            ) : null}
          </Link>

          <div className="p-5 flex-1 flex flex-col justify-between gap-4 text-left">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A7A3E] text-left">
                  {categoryName}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleQuickView}
                    title="Quick View"
                    aria-label="Quick view product"
                    className="w-8 h-8 rounded-full bg-[#F7F3FA] hover:bg-[#720156] hover:text-white text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    title="Share Product"
                    aria-label="Share product"
                    className="w-8 h-8 rounded-full bg-[#F7F3FA] hover:bg-[#720156] hover:text-white text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleLike}
                    title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    aria-label="Wishlist"
                    className="w-8 h-8 rounded-full bg-[#F7F3FA] hover:bg-[#720156] hover:text-white text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isLiked ? 'fill-rose-500 text-rose-500' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              <Link href={`/product/${product.slug}`} className="block">
                <h3 className="font-serif text-lg font-semibold text-[#1E1326] hover:text-[#720156] transition-colors mt-1 text-left">
                  {product.name}
                </h3>
              </Link>

              <p className="text-sm text-[#5B4E66] line-clamp-2 mt-1.5 leading-relaxed text-left">
                {product.shortDescription || product.description}
              </p>

              {product.rating > 0 && (
                <div className="inline-flex items-center justify-start gap-1 mt-3 text-xs font-medium text-[#1E1326]">
                  <Star className="w-3.5 h-3.5 fill-[#D6B676] text-[#D6B676]" />
                  <span>{Number(product.rating).toFixed(1)}</span>
                  {product.reviewCount > 0 && (
                    <span className="text-[#84788F]">
                      ({product.reviewCount} reviews)
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#F2ECF7] gap-3">
              <div className="flex items-baseline justify-start gap-2">
                <span className="font-sans font-bold text-lg text-[#1E1326]">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice != null && product.compareAtPrice > product.price ? (
                  <span className="text-xs text-[#84788F] line-through">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                ) : null}
              </div>

              {outOfStock ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="royal-btn-shine px-5 py-2.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#1FA34F] hover:from-[#126B33] hover:to-[#188B42] text-white text-xs font-semibold tracking-wide flex items-center gap-2 shadow-sm transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>Enquiry on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="royal-btn-shine px-5 py-2.5 rounded-full bg-gradient-to-r from-[#570342] via-[#7A085E] to-[#570342] hover:from-[#6A0551] hover:via-[#900E70] hover:to-[#6A0551] text-[#FFFDF8] text-xs font-semibold tracking-wide flex items-center gap-2 shadow-[0_6px_16px_rgba(114,1,86,0.24)] transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <ProductQuickViewModal
          product={product}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
        />
      </>
    );
  }

  // =========================================================================
  // ROYAL GOLD-FRAMED GRID CARD (NEW ARRIVALS — IMAGE-FIRST HERO DESIGN)
  // =========================================================================
  if (variant === 'royal') {
    return (
      <>
        <div className="group relative atelier-card-sheen bg-white rounded-[20px] border border-[#E6CE97]/85 hover:border-[#C99A3B] shadow-[0_8px_24px_-8px_rgba(74,13,63,0.12)] hover:shadow-[0_20px_42px_-10px_rgba(114,1,86,0.20)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
          {/* Edge-to-Edge Hero Portrait Product Photo */}
          <Link
            href={`/product/${product.slug}`}
            className="relative aspect-[3/4] w-full bg-[#FAF4EF] overflow-hidden block"
          >
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                outOfStock ? 'opacity-80' : ''
              }`}
              unoptimized
            />

            {/* Subtle Bottom Edge Sheen for Photo Depth */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/15 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

            {/* Compact, Unobtrusive Top-Left Pill Badge */}
            <div className="absolute top-2.5 left-2.5 z-10">
              {outOfStock ? (
                <span className="inline-flex items-center bg-[#2B1222]/85 backdrop-blur-sm text-white text-[9.5px] sm:text-[10px] font-sans font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
                  Out of Stock
                </span>
              ) : discountPercent > 0 ? (
                <span className="inline-flex items-center bg-white/92 backdrop-blur-md text-[#720156] border border-[#E4C276]/80 text-[9.5px] sm:text-[10px] font-sans font-bold px-2.5 py-0.5 rounded-full shadow-xs tracking-wide">
                  {discountPercent}% OFF
                </span>
              ) : product.bestSeller ? (
                <span className="inline-flex items-center gap-1 bg-white/92 backdrop-blur-md text-[#720156] border border-[#E4C276]/80 text-[9.5px] sm:text-[10px] font-sans font-bold px-2.5 py-0.5 rounded-full shadow-xs tracking-wide">
                  <Star className="w-2.5 h-2.5 fill-[#D4A646] text-[#D4A646]" />
                  <span>Hot</span>
                </span>
              ) : (
                <span className="inline-flex items-center bg-white/92 backdrop-blur-md text-[#720156] border border-[#E4C276]/80 text-[9.5px] sm:text-[10px] font-sans font-bold px-2.5 py-0.5 rounded-full shadow-xs tracking-wide">
                  New
                </span>
              )}
            </div>

            {/* Delicate Translucent Top-Right Action Icons (Keep Photo Unobstructed) */}
            <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={handleLike}
                title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
                aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-white/60 text-[#4A0D3F] flex items-center justify-center shadow-xs transition-all hover:scale-105 cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                    isLiked ? 'fill-[#B81458] text-[#B81458]' : 'stroke-[1.8]'
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={handleQuickView}
                title="Quick View"
                aria-label="Quick view product"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-[#720156] backdrop-blur-md border border-white/60 text-[#4A0D3F] hover:text-white flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-105 sm:opacity-0 sm:translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.8]" />
              </button>
              <button
                type="button"
                onClick={handleShare}
                title="Share Product"
                aria-label="Share product"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-[#720156] backdrop-blur-md border border-white/60 text-[#4A0D3F] hover:text-white flex items-center justify-center shadow-xs transition-all duration-200 delay-75 hover:scale-105 sm:opacity-0 sm:translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 cursor-pointer"
              >
                <Share2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[1.8]" />
              </button>
            </div>
          </Link>

          {/* Compact, Refined Product Info (Image Remains the Visual Hero) */}
          <div className="px-3 sm:px-3.5 pt-2.5 pb-3 flex flex-col items-start text-left flex-1 justify-between">
            <div className="w-full">
              <p className="text-[10px] font-sans font-semibold uppercase tracking-[0.08em] text-[#8E617D] truncate">
                {categoryName}
              </p>

              <Link href={`/product/${product.slug}`} className="block mt-0.5 w-full text-left">
                <h3 className="font-serif font-semibold text-[13.5px] sm:text-[15px] text-[#22121D] group-hover:text-[#720156] transition-colors line-clamp-1 leading-snug text-left">
                  {product.name}
                </h3>
              </Link>
            </div>

            <div className="w-full mt-2">
              <div className="flex items-baseline justify-start gap-2 flex-wrap">
                <span className="font-sans font-extrabold text-[16px] sm:text-[18px] text-[#4A0D3F] tracking-tight leading-none">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice != null && product.compareAtPrice > product.price ? (
                  <span className="font-sans font-medium text-[11.5px] sm:text-[12.5px] text-[#9A8F99] line-through leading-none">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                ) : null}
              </div>

              {outOfStock ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-full mt-2.5 py-2 px-3 rounded-full bg-[#F2FBF5] hover:bg-[#15803D] text-[#15803D] hover:text-white border border-[#86EFAC] hover:border-[#15803D] text-[11px] sm:text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.98]"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span className="truncate">Enquiry on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="w-full mt-2.5 py-2 px-3 rounded-full bg-[#FCF8FB] hover:bg-[#720156] text-[#6A0750] hover:text-white border border-[#DEC2D3] hover:border-[#720156] text-[11.5px] sm:text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 stroke-[1.9] shrink-0" />
                  <span>Add to Cart</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <ProductQuickViewModal
          product={product}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
        />
      </>
    );
  }

  // =========================================================================
  // BEST SELLER GRID CARD (IMAGE-FIRST HERO DESIGN)
  // =========================================================================
  if (variant === 'bestseller') {
    return (
      <>
        <div className="group relative atelier-card-sheen bg-white rounded-[20px] border border-[#E6CE97]/90 hover:border-[#C8962E] shadow-[0_8px_24px_-8px_rgba(74,13,63,0.12)] hover:shadow-[0_20px_42px_-10px_rgba(98,10,76,0.22)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
          {/* Edge-to-Edge Hero Portrait Product Photo */}
          <Link
            href={`/product/${product.slug}`}
            className="relative aspect-[3/4] w-full bg-[#FAF4EB] overflow-hidden block"
          >
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
                outOfStock ? 'opacity-80' : ''
              }`}
              unoptimized
            />

            {/* Subtle Bottom Edge Sheen for Photo Depth */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/15 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

            {/* Compact Sleek Best Seller Pill (Does NOT Cover Product Photo) */}
            <div className="absolute top-2.5 left-2.5 z-10">
              {outOfStock ? (
                <span className="inline-flex items-center bg-[#2B1222]/85 backdrop-blur-sm text-white text-[9.5px] sm:text-[10px] font-sans font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
                  Out of Stock
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-white/92 backdrop-blur-md text-[#6C0653] border border-[#E4C276] text-[9.5px] sm:text-[10px] font-sans font-bold px-2.5 py-0.5 rounded-full shadow-xs tracking-wide">
                  <Star className="w-2.5 h-2.5 fill-[#D4A646] text-[#D4A646]" />
                  <span>Best Seller</span>
                </span>
              )}
            </div>

            {/* Delicate Translucent Top-Right Action Icons */}
            <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={handleLike}
                title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
                aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-white/60 text-[#5B0847] flex items-center justify-center shadow-xs transition-all hover:scale-105 cursor-pointer"
              >
                <Heart
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                    isLiked ? 'fill-[#B81458] text-[#B81458]' : 'stroke-[1.9]'
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={handleShare}
                title="Share Product"
                aria-label="Share product"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-[#720156] backdrop-blur-md border border-white/60 text-[#5B0847] hover:text-white flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-105 sm:opacity-0 sm:translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 cursor-pointer"
              >
                <Share2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[1.9]" />
              </button>
              <button
                type="button"
                onClick={handleQuickView}
                title="Quick View"
                aria-label="Quick view product"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-[#720156] backdrop-blur-md border border-white/60 text-[#5B0847] hover:text-white flex items-center justify-center shadow-xs transition-all duration-200 delay-75 hover:scale-105 sm:opacity-0 sm:translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.9]" />
              </button>
            </div>
          </Link>

          {/* Compact, Refined Luxury Product Details */}
          <div className="px-3 sm:px-3.5 pt-2.5 pb-3 flex flex-col items-start flex-1 justify-between text-left">
            <div className="w-full">
              <p className="text-[10px] font-sans font-semibold uppercase tracking-[0.08em] text-[#8E617D] truncate text-left">
                {categoryName}
              </p>
              <Link href={`/product/${product.slug}`} className="block mt-0.5 w-full text-left">
                <h3 className="font-serif font-semibold text-[13.5px] sm:text-[15px] text-[#22121D] group-hover:text-[#720156] transition-colors line-clamp-1 leading-snug text-left">
                  {product.name}
                </h3>
              </Link>
            </div>

            <div className="mt-2 w-full">
              <div className="flex items-baseline justify-start gap-2 flex-wrap">
                <span className="font-sans font-extrabold text-[16px] sm:text-[18px] text-[#4A0D3F] tracking-tight leading-none">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice != null && product.compareAtPrice > product.price ? (
                  <span className="font-sans font-medium text-[11.5px] sm:text-[12.5px] text-[#9A8F99] line-through leading-none">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                ) : null}
              </div>

              {outOfStock ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-full mt-2.5 py-2 px-3 rounded-full bg-[#F2FBF5] hover:bg-[#15803D] text-[#15803D] hover:text-white border border-[#86EFAC] hover:border-[#15803D] text-[11px] sm:text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
                  <span className="truncate">Enquiry on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="w-full mt-2.5 py-2 px-3 rounded-full bg-[#FCF8FB] hover:bg-[#720156] text-[#6A0750] hover:text-white border border-[#DEC2D3] hover:border-[#720156] text-[11.5px] sm:text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 stroke-[1.9] shrink-0" />
                  <span>Add to Cart</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <ProductQuickViewModal
          product={product}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
        />
      </>
    );
  }

  // =========================================================================
  // DEFAULT GRID CARD (SHOP, RELATED PRODUCTS — IMAGE-FIRST HERO DESIGN)
  // =========================================================================
  return (
    <>
      <div className="group relative atelier-card-sheen bg-white rounded-[20px] border border-[#E6CE97]/85 hover:border-[#C99A3B] shadow-[0_8px_24px_-8px_rgba(74,13,63,0.12)] hover:shadow-[0_20px_42px_-10px_rgba(114,1,86,0.20)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
        {/* Edge-to-Edge Hero Portrait Product Photo */}
        <Link
          href={`/product/${product.slug}`}
          className="relative aspect-[3/4] w-full bg-[#FAF4EF] overflow-hidden block"
        >
          <Image
            src={mainImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06] ${
              outOfStock ? 'opacity-80' : ''
            }`}
            unoptimized
          />

          {/* Subtle Bottom Edge Sheen for Photo Depth */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/15 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

          {/* Compact Top-Left Badge */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
            {outOfStock ? (
              <span className="bg-[#2B1222]/85 backdrop-blur-sm text-white text-[9.5px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
                Out of Stock
              </span>
            ) : discountPercent > 0 ? (
              <span className="bg-white/92 backdrop-blur-md text-[#720156] border border-[#E4C276]/80 text-[9.5px] font-bold px-2.5 py-0.5 rounded-full tracking-wide shadow-xs">
                {discountPercent}% OFF
              </span>
            ) : product.newArrival ? (
              <span className="bg-white/92 backdrop-blur-md text-[#720156] border border-[#E4C276]/80 text-[9.5px] font-bold px-2.5 py-0.5 rounded-full tracking-wide shadow-xs">
                New
              </span>
            ) : product.bestSeller ? (
              <span className="bg-white/92 backdrop-blur-md text-[#720156] border border-[#E4C276]/80 text-[9.5px] font-bold px-2.5 py-0.5 rounded-full tracking-wide shadow-xs">
                Bestseller
              </span>
            ) : null}
          </div>

          {/* Delicate Translucent Top-Right Action Icons */}
          <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleLike}
              title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
              aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border border-white/60 text-[#720156] flex items-center justify-center shadow-xs transition-all hover:scale-105 cursor-pointer"
            >
              <Heart
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  isLiked ? 'fill-rose-500 text-rose-500' : ''
                }`}
              />
            </button>
            <button
              type="button"
              onClick={handleQuickView}
              title="Quick View"
              aria-label="Quick view product"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-[#720156] backdrop-blur-md border border-white/60 text-[#720156] hover:text-white flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-105 sm:opacity-0 sm:translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              type="button"
              onClick={handleShare}
              title="Share Product"
              aria-label="Share product"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/80 hover:bg-[#720156] backdrop-blur-md border border-white/60 text-[#720156] hover:text-white flex items-center justify-center shadow-xs transition-all duration-200 delay-75 hover:scale-105 sm:opacity-0 sm:translate-x-1 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 cursor-pointer"
            >
              <Share2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>

          {/* Subtle Rating Chip */}
          {product.rating > 0 && (
            <div className="absolute bottom-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/88 backdrop-blur-sm border border-white/60 text-[10px] font-semibold text-[#1E1326] shadow-xs">
              <Star className="w-2.5 h-2.5 fill-[#D6B676] text-[#D6B676]" />
              <span>{Number(product.rating).toFixed(1)}</span>
            </div>
          )}
        </Link>

        {/* Compact, Refined Product Details */}
        <div className="px-3 sm:px-3.5 pt-2.5 pb-3 flex flex-col items-start flex-1 justify-between gap-2 text-left">
          <div className="w-full">
            <p className="text-[10px] uppercase tracking-[0.08em] text-[#8E617D] font-semibold truncate text-left">
              {categoryName}
            </p>
            <Link href={`/product/${product.slug}`} className="block w-full text-left">
              <h3 className="font-serif font-semibold text-[13.5px] sm:text-[15px] text-[#1E1326] group-hover:text-[#720156] transition-colors line-clamp-1 mt-0.5 text-left">
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="space-y-2 w-full">
            <div className="flex items-baseline justify-start gap-2 flex-wrap">
              <span className="font-sans font-extrabold text-[16px] sm:text-[18px] text-[#4A0D3F] tracking-tight leading-none">
                {formatCurrency(product.price)}
              </span>
              {product.compareAtPrice != null && product.compareAtPrice > product.price ? (
                <span className="text-[11.5px] sm:text-xs text-[#8E8299] line-through leading-none">
                  {formatCurrency(product.compareAtPrice)}
                </span>
              ) : null}
            </div>

            {outOfStock ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-full py-2 px-3 rounded-full bg-[#F2FBF5] hover:bg-[#15803D] text-[#15803D] hover:text-white border border-[#86EFAC] hover:border-[#15803D] text-[11px] sm:text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
                <span className="truncate">Enquiry on WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleQuickAdd}
                className="w-full py-2 px-3 rounded-full bg-[#FCF8FB] hover:bg-[#720156] text-[#6A0750] hover:text-white border border-[#DEC2D3] hover:border-[#720156] text-[11.5px] sm:text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <ProductQuickViewModal
        product={product}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
};
