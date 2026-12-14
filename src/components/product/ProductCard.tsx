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

    toast.success(`${product.name} added to cart!`);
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
  // ROYAL GOLD-FRAMED GRID CARD (NEW ARRIVALS)
  // =========================================================================
  if (variant === 'royal') {
    return (
      <>
        <div className="group relative atelier-card-sheen bg-white rounded-[22px] border-[1.3px] border-[#E4C684] hover:border-[#C99A3B] shadow-[0_10px_28px_-6px_rgba(128,88,32,0.12)] hover:shadow-[0_22px_46px_-8px_rgba(114,1,86,0.22)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
          {/* Framed Portrait Product Photo with Crisp White Mat */}
          <div className="p-[5px] sm:p-[6px] pb-0">
            <Link
              href={`/product/${product.slug}`}
              className="relative aspect-[10/11] w-full rounded-[17px] rounded-b-[6px] bg-[#FAF4EF] overflow-hidden block"
            >
              <Image
                src={mainImage}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 ${
                  outOfStock ? 'opacity-80' : ''
                }`}
                unoptimized
              />

              {/* Top-Left Status Pill Badge */}
              <div className="absolute top-2.5 left-2.5 z-10">
                {outOfStock ? (
                  <span className="inline-flex items-center bg-[#3A1E2F]/92 text-white text-[10.5px] sm:text-[11.5px] font-sans font-semibold px-3 py-1 rounded-full shadow-[0_3px_10px_rgba(38,4,30,0.3)] tracking-[0.01em]">
                    Out of Stock
                  </span>
                ) : discountPercent > 0 ? (
                  <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#6C0652] to-[#8A0E6C] text-white text-[10.5px] sm:text-[11.5px] font-sans font-semibold px-3 py-1 rounded-full shadow-[0_3px_10px_rgba(88,4,66,0.32)] tracking-[0.01em]">
                    <svg
                      viewBox="0 0 18 18"
                      fill="none"
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    >
                      <rect x="2.5" y="7.5" width="13" height="8" rx="1.5" fill="#F6CA5E" />
                      <rect x="1.8" y="5" width="14.4" height="3" rx="1" fill="#FBE091" />
                      <path d="M9 5V15.5" stroke="#B81D4E" strokeWidth="1.8" />
                      <path
                        d="M9 5C7.4 5 5.8 3.9 6.2 2.8C6.6 1.8 8.3 2.7 9 5ZM9 5C10.6 5 12.2 3.9 11.8 2.8C11.4 1.8 9.7 2.7 9 5Z"
                        fill="#E03165"
                      />
                    </svg>
                    <span>{discountPercent}% OFF</span>
                  </span>
                ) : product.bestSeller ? (
                  <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#6C0652] to-[#8A0E6C] text-white text-[10.5px] sm:text-[11.5px] font-sans font-semibold px-3 py-1 rounded-full shadow-[0_3px_10px_rgba(88,4,66,0.32)] tracking-[0.01em]">
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="w-3.5 h-3.5 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M8.5 1.5C8.8 3.8 11.8 5.2 12.2 8.2C12.5 10.7 10.6 13.5 8 13.5C5.2 13.5 3.6 11.3 4 8.6C4.2 7.1 5.1 5.9 5.8 5.1C5.7 6.4 6.4 7.1 7.1 7.1C6.8 5.1 7.4 3.1 8.5 1.5Z"
                        fill="#FF9F2E"
                      />
                      <path
                        d="M8.2 7.2C8.9 8.2 9.8 9.2 9.6 10.7C9.4 11.9 8.6 12.6 7.8 12.6C6.8 12.6 6.2 11.7 6.3 10.6C6.4 9.5 7.4 8.6 8.2 7.2Z"
                        fill="#FFE47A"
                      />
                    </svg>
                    <span>Hot</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center bg-gradient-to-r from-[#6C0652] to-[#8A0E6C] text-white text-[10.5px] sm:text-[11.5px] font-sans font-semibold px-3.5 py-1 rounded-full shadow-[0_3px_10px_rgba(88,4,66,0.32)] tracking-[0.01em]">
                    New
                  </span>
                )}
              </div>

              {/* Top-Right Floating Action Stack: Wishlist, Quick View & Share */}
              <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={handleLike}
                  title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#FFF9FB] text-[#2A1220] flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.14)] transition-transform hover:scale-105 cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 sm:w-[17px] sm:h-[17px] ${
                      isLiked ? 'fill-[#B81458] text-[#B81458]' : 'stroke-[1.8]'
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleQuickView}
                  title="Quick View"
                  aria-label="Quick view product"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#720156] text-[#2A1220] hover:text-white flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.14)] transition-all hover:scale-105 cursor-pointer"
                >
                  <Eye className="w-4 h-4 sm:w-[17px] sm:h-[17px] stroke-[1.8]" />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  title="Share Product"
                  aria-label="Share product"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#720156] text-[#2A1220] hover:text-white flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.14)] transition-all hover:scale-105 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.8]" />
                </button>
              </div>
            </Link>
          </div>

          {/* Start-Aligned Editorial Product Info */}
          <div className="px-3 sm:px-4 pt-3 pb-4 flex flex-col items-start text-left flex-1 justify-between">
            <div className="w-full">
              {/* Category Name with Trailing Gold Hairline */}
              <div className="flex items-center justify-start gap-2 w-full">
                <span className="text-[11px] sm:text-[12px] font-sans font-semibold text-[#7A0D5E] tracking-[0.01em] truncate capitalize">
                  {categoryName}
                </span>
                <span className="h-[1px] w-6 sm:w-8 bg-gradient-to-l from-transparent via-[#DFBE76] to-[#D4A646] shrink-0" />
              </div>

              {/* Serif Product Name */}
              <Link href={`/product/${product.slug}`} className="block mt-1 w-full text-left">
                <h3 className="font-serif font-semibold text-[14px] sm:text-[16px] xl:text-[17px] text-[#22121D] group-hover:text-[#720156] transition-colors line-clamp-1 leading-snug text-left">
                  {product.name}
                </h3>
              </Link>
            </div>

            <div className="w-full mt-2.5">
              {/* Start-Aligned Bold Plum Price & Muted Compare-At Price */}
              <div className="flex items-baseline justify-start gap-2 flex-wrap">
                <span className="font-sans font-extrabold text-[18px] sm:text-[21px] text-[#6A0750] tracking-tight leading-none">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice != null && product.compareAtPrice > product.price ? (
                  <span className="font-sans font-medium text-[12.5px] sm:text-[14.5px] text-[#9A8F99] line-through leading-none">
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                ) : null}
              </div>

              {/* Full-Width CTA: Enquiry on WhatsApp when Out of Stock, Add to Cart otherwise */}
              {outOfStock ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="royal-btn-shine group/cart relative w-full mt-3 py-2.5 pl-3.5 pr-8 sm:pl-4 sm:pr-9 rounded-full bg-gradient-to-r from-[#147A3A] via-[#1FA14E] to-[#147A3A] hover:from-[#116731] hover:via-[#198E44] hover:to-[#116731] text-white text-[11.5px] sm:text-[13px] font-sans font-semibold tracking-[0.01em] shadow-[0_6px_16px_rgba(21,128,61,0.28),inset_0_1px_1px_rgba(255,255,255,0.24)] flex items-center justify-center gap-1.5 sm:gap-2 transition-all duration-200 active:scale-[0.98]"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
                  <span className="truncate">Enquiry on WhatsApp</span>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-white/75 flex items-center justify-center group-hover/cart:translate-x-0.5 transition-transform">
                    <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.2]" />
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="royal-btn-shine group/cart relative w-full mt-3 py-2.5 pl-4 pr-9 rounded-full bg-gradient-to-r from-[#570342] via-[#7A085E] to-[#570342] hover:from-[#6A0551] hover:via-[#900E70] hover:to-[#6A0551] text-white text-[12px] sm:text-[13.5px] font-sans font-semibold tracking-[0.015em] shadow-[0_6px_16px_rgba(114,1,86,0.28),inset_0_1px_1px_rgba(255,255,255,0.24)] flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.9] shrink-0" />
                  <span>Add to Cart</span>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-white/75 flex items-center justify-center group-hover/cart:translate-x-0.5 transition-transform">
                    <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.2]" />
                  </span>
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
  // BEST SELLER RIBBON-CROWN GOLD-FRAMED GRID CARD
  // =========================================================================
  if (variant === 'bestseller') {
    return (
      <>
        <div className="group relative atelier-card-sheen bg-white rounded-[22px] border-[1.4px] border-[#E4C276] hover:border-[#C8962E] shadow-[0_12px_30px_-6px_rgba(148,104,28,0.18)] hover:shadow-[0_22px_46px_-8px_rgba(98,10,76,0.24)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
          {/* Framed Portrait Product Photo with Crisp White Mat */}
          <div className="p-[5px] sm:p-[6px] pb-0">
            <Link
              href={`/product/${product.slug}`}
              className="relative aspect-[10/11] w-full rounded-[17px] rounded-b-[4px] bg-[#FAF4EB] overflow-hidden block"
            >
              <Image
                src={mainImage}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 ${
                  outOfStock ? 'opacity-80' : ''
                }`}
                unoptimized
              />

              {/* Signature Top-Left Hanging Royal Plum Crown Ribbon Badge */}
              <div className="absolute top-0 left-2.5 sm:left-3 z-10">
                {outOfStock ? (
                  <div className="flex flex-col items-center justify-center min-w-[52px] sm:min-w-[56px] px-2 pt-2 pb-2.5 rounded-b-full bg-gradient-to-b from-[#49253C] to-[#2B1222] border border-t-0 border-[#D8B460]/70 text-white shadow-[0_6px_14px_rgba(38,4,30,0.34)]">
                    <span className="text-[9.5px] sm:text-[10.5px] font-sans font-bold leading-[1.1] text-center">
                      Out of
                      <br />
                      Stock
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center min-w-[50px] sm:min-w-[56px] px-2 pt-1.5 pb-2.5 rounded-b-full bg-gradient-to-b from-[#8F0E70] via-[#6C0653] to-[#4A0238] border border-t-0 border-[#F0CD78]/85 text-white shadow-[0_6px_16px_rgba(88,4,66,0.38)]">
                    <svg
                      viewBox="0 0 28 18"
                      fill="none"
                      className="w-5 h-3.5 mb-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 14.5L2 5.5L8.5 9.5L14 2.5L19.5 9.5L26 5.5L24 14.5H4Z"
                        fill="#FCE494"
                        stroke="#C9922B"
                        strokeWidth="0.9"
                        strokeLinejoin="round"
                      />
                      <rect x="4.5" y="15.5" width="19" height="1.8" rx="0.9" fill="#F4CE6D" />
                    </svg>
                    <span className="text-[10px] sm:text-[11px] font-sans font-bold leading-[1.08] text-center tracking-[0.01em]">
                      Best
                      <br />
                      Seller
                    </span>
                  </div>
                )}
              </div>

              {/* Top-Right Floating White Circular Action Stack: Wishlist, Share & Quick View */}
              <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={handleLike}
                  title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
                  aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#FFF9FB] text-[#5B0847] flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.14)] transition-transform hover:scale-105 cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 sm:w-[17px] sm:h-[17px] ${
                      isLiked ? 'fill-[#B81458] text-[#B81458]' : 'stroke-[1.9]'
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  title="Share Product"
                  aria-label="Share product"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#720156] text-[#5B0847] hover:text-white flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.14)] transition-all hover:scale-105 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.9]" />
                </button>
                <button
                  type="button"
                  onClick={handleQuickView}
                  title="Quick View"
                  aria-label="Quick view product"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#720156] text-[#5B0847] hover:text-white flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.14)] transition-all hover:scale-105 cursor-pointer"
                >
                  <Eye className="w-4 h-4 sm:w-[17px] sm:h-[17px] stroke-[1.9]" />
                </button>
              </div>
            </Link>
          </div>

          {/* Start-Aligned Luxury Product Details */}
          <div className="px-3.5 sm:px-4 pt-3 pb-4 flex flex-col items-start flex-1 justify-between text-left">
            <div className="w-full">
              <p className="text-[10px] sm:text-[11px] font-sans font-bold uppercase tracking-[0.08em] text-[#7A0D5E] truncate text-left">
                {categoryName}
              </p>
              <Link href={`/product/${product.slug}`} className="block mt-0.5 w-full text-left">
                <h3 className="font-serif font-semibold text-[14px] sm:text-[16px] xl:text-[16.5px] text-[#22121D] group-hover:text-[#720156] transition-colors line-clamp-1 leading-snug text-left">
                  {product.name}
                </h3>
              </Link>
            </div>

            <div className="mt-2 w-full">
              <div className="flex items-baseline justify-start gap-2 flex-wrap">
                <span className="font-sans font-extrabold text-[18px] sm:text-[21px] text-[#5E084A] tracking-tight leading-none">
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice != null && product.compareAtPrice > product.price ? (
                  <span className="font-sans font-medium text-[12px] sm:text-[13.5px] text-[#9A8F99] line-through leading-none">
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
                  className="royal-btn-shine w-full mt-3 py-2.5 px-3 rounded-full bg-gradient-to-r from-[#147A3A] via-[#1FA14E] to-[#147A3A] hover:from-[#116731] hover:to-[#188B42] text-white text-[11.5px] sm:text-[13px] font-sans font-semibold tracking-[0.01em] shadow-[0_6px_16px_rgba(21,128,61,0.28)] flex items-center justify-center gap-1.5 sm:gap-2 transition-all active:scale-[0.98]"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
                  <span className="truncate">Enquiry on WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="royal-btn-shine w-full mt-3 py-2.5 px-4 rounded-full bg-gradient-to-r from-[#5B0446] via-[#75075B] to-[#5B0446] hover:from-[#6D0654] hover:via-[#8A0B6C] hover:to-[#6D0654] text-white text-[12px] sm:text-[13.5px] font-sans font-semibold tracking-[0.015em] shadow-[0_6px_16px_rgba(94,8,74,0.30),inset_0_1px_1px_rgba(255,255,255,0.22)] flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.9] shrink-0" />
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
  // DEFAULT GRID CARD (SHOP, BEST SELLERS, RELATED PRODUCTS)
  // =========================================================================
  return (
    <>
      <div className="group relative atelier-card-sheen bg-white rounded-[22px] border-[1.3px] border-[#E4C684] hover:border-[#C99A3B] shadow-[0_10px_28px_-8px_rgba(128,88,32,0.12)] hover:shadow-[0_20px_42px_-10px_rgba(114,1,86,0.20)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden">
        {/* Crisp Ivory-Matted Portrait Product Photo */}
        <div className="p-[5px] sm:p-[6px] pb-0">
          <Link
            href={`/product/${product.slug}`}
            className="relative aspect-[3/4] w-full rounded-[17px] rounded-b-[6px] bg-[#FAF4EF] overflow-hidden block"
          >
            <Image
              src={mainImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 ${
                outOfStock ? 'opacity-80' : ''
              }`}
              unoptimized
            />

            {/* Single Top-Left Badge */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {outOfStock ? (
                <span className="bg-[#3A1E2F]/92 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
                  Out of Stock
                </span>
              ) : discountPercent > 0 ? (
                <span className="bg-gradient-to-r from-[#6C0652] to-[#8A0E6C] text-[#F7EED7] text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide shadow-[0_3px_10px_rgba(88,4,66,0.28)]">
                  {discountPercent}% OFF
                </span>
              ) : product.newArrival ? (
                <span className="bg-white/95 text-[#720156] border border-[#D6B676]/60 text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
                  New
                </span>
              ) : product.bestSeller ? (
                <span className="bg-[#F8F1DF]/95 text-[#720156] border border-[#D6B676]/50 text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
                  Bestseller
                </span>
              ) : null}
            </div>

            {/* Top-Right Action Stack: Wishlist, Quick View & Share */}
            <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={handleLike}
                title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
                aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-white text-[#720156] flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.12)] transition-transform hover:scale-105 cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isLiked ? 'fill-rose-500 text-rose-500' : ''
                  }`}
                />
              </button>
              <button
                type="button"
                onClick={handleQuickView}
                title="Quick View"
                aria-label="Quick view product"
                className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#720156] text-[#720156] hover:text-white flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.12)] transition-all hover:scale-105 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleShare}
                title="Share Product"
                aria-label="Share product"
                className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm border border-[#E8C97E]/45 hover:bg-[#720156] text-[#720156] hover:text-white flex items-center justify-center shadow-[0_3px_10px_rgba(0,0,0,0.12)] transition-all hover:scale-105 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Subtle Rating Chip */}
            {product.rating > 0 && (
              <div className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/92 backdrop-blur-sm border border-[#E8C97E]/40 text-[11px] font-semibold text-[#1E1326] shadow-xs">
                <Star className="w-3 h-3 fill-[#D6B676] text-[#D6B676]" />
                <span>{Number(product.rating).toFixed(1)}</span>
              </div>
            )}
          </Link>
        </div>

        {/* Start-Aligned Product Details */}
        <div className="p-3.5 sm:p-4 flex flex-col items-start flex-1 justify-between gap-3 text-left">
          <div className="w-full">
            <div className="flex items-center justify-start gap-2 w-full">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#7A0D5E] font-semibold truncate text-left">
                {categoryName}
              </p>
              <span className="h-[1px] w-6 sm:w-8 bg-gradient-to-l from-transparent via-[#DFBE76] to-[#D4A646] shrink-0" />
            </div>
            <Link href={`/product/${product.slug}`} className="block w-full text-left">
              <h3 className="font-serif font-semibold text-sm sm:text-[15.5px] text-[#1E1326] group-hover:text-[#720156] transition-colors line-clamp-1 mt-0.5 text-left">
                {product.name}
              </h3>
            </Link>
          </div>

          <div className="space-y-2.5 w-full">
            <div className="flex items-baseline justify-start gap-2 flex-wrap">
              <span className="font-sans font-extrabold text-base sm:text-[18px] text-[#6A0750] tracking-tight">
                {formatCurrency(product.price)}
              </span>
              {product.compareAtPrice != null && product.compareAtPrice > product.price ? (
                <span className="text-xs text-[#8E8299] line-through">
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
                className="royal-btn-shine w-full py-2.5 px-3 rounded-full bg-gradient-to-r from-[#15803D] to-[#1FA34F] hover:from-[#126B33] hover:to-[#188B42] text-white text-[11.5px] sm:text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 shadow-[0_6px_14px_rgba(21,128,61,0.24)] transition-all active:scale-[0.98]"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
                <span className="truncate">Enquiry on WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleQuickAdd}
                className="royal-btn-shine w-full py-2.5 px-3 rounded-full bg-gradient-to-r from-[#570342] via-[#7A085E] to-[#570342] hover:from-[#6A0551] hover:via-[#900E70] hover:to-[#6A0551] text-white text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 shadow-[0_6px_16px_rgba(114,1,86,0.25),inset_0_1px_1px_rgba(255,255,255,0.22)] transition-all active:scale-[0.98] cursor-pointer"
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
