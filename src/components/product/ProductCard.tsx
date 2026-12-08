'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { formatCurrency, getDiscountPercentage, resolveMediaUrl } from '../../lib/utils';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export const ProductCard = ({ product, viewMode = 'grid' }: ProductCardProps) => {
  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const isLiked = isInWishlist(product._id);
  const discountPercent = getDiscountPercentage(product.compareAtPrice || 0, product.price);

  const rawImage =
    product.images && product.images.length > 0 && product.images[0]?.url
      ? product.images[0].url
      : (product as any).image || '';
  const mainImage = resolveMediaUrl(rawImage, '/images/nalmara/hd/cat_sarees_hd.jpg');

  const brandName =
    typeof product.brand === 'object' && product.brand !== null
      ? product.brand.name
      : '';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addItem({
      productId: product._id,
      name: product.name,
      image: mainImage,
      price: product.price,
      sku: product.sku || `SKU-${product._id}`,
      quantity: 1,
      variantId: product.variants?.[0]?._id,
    });

    toast.success(`${product.name} added to cart!`);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (viewMode === 'list') {
    return (
      <div className="group bg-white rounded-2xl border border-[#EAE2F0] hover:border-[#D6B676]/70 shadow-subtle hover:shadow-royal transition-all duration-300 overflow-hidden flex flex-col sm:flex-row">
        <Link
          href={`/product/${product.slug}`}
          className="relative aspect-[3/4] sm:w-52 shrink-0 overflow-hidden bg-[#F7F3FA] block"
        >
          <Image
            src={mainImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 220px"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            unoptimized
          />
          {discountPercent > 0 && (
            <span className="absolute top-3 left-3 bg-[#720156] text-[#F7EED7] text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wide">
              {discountPercent}% OFF
            </span>
          )}
        </Link>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A7A3E]">
                {brandName || 'Nalmara Couture'}
              </span>
              <button
                onClick={handleLike}
                className="w-8 h-8 rounded-full bg-[#F7F3FA] hover:bg-[#720156] hover:text-white text-[#720156] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>

            <Link href={`/product/${product.slug}`}>
              <h3 className="font-serif text-lg font-semibold text-[#1E1326] hover:text-[#720156] transition-colors mt-1">
                {product.name}
              </h3>
            </Link>

            <p className="text-sm text-[#5B4E66] line-clamp-2 mt-1.5 leading-relaxed">
              {product.shortDescription || product.description}
            </p>

            {product.rating > 0 && (
              <div className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-[#1E1326]">
                <Star className="w-3.5 h-3.5 fill-[#D6B676] text-[#D6B676]" />
                <span>{Number(product.rating).toFixed(1)}</span>
                {product.reviewCount > 0 && (
                  <span className="text-[#84788F]">({product.reviewCount} reviews)</span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#F2ECF7]">
            <div className="flex items-baseline gap-2">
              <span className="font-sans font-bold text-lg text-[#1E1326]">
                {formatCurrency(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="text-xs text-[#84788F] line-through">
                  {formatCurrency(product.compareAtPrice)}
                </span>
              )}
            </div>

            <button
              onClick={handleQuickAdd}
              className="px-5 py-2.5 rounded-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] text-xs font-semibold tracking-wide flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl border border-[#EAE2F0] hover:border-[#D6B676]/75 shadow-subtle card-royal-lift flex flex-col overflow-hidden">
      {/* Clean Portrait Product Photo */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] w-full bg-[#F7F3FA] overflow-hidden block"
      >
        <Image
          src={mainImage}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          unoptimized
        />

        {/* Minimal Single Top-Left Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {discountPercent > 0 ? (
            <span className="bg-[#720156]/95 text-[#F7EED7] text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
              {discountPercent}% OFF
            </span>
          ) : product.newArrival ? (
            <span className="bg-white/95 text-[#720156] border border-[#D6B676]/50 text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
              New
            </span>
          ) : product.bestSeller ? (
            <span className="bg-[#F8F1DF]/95 text-[#720156] text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide">
              Bestseller
            </span>
          ) : null}
        </div>

        {/* Clean Wishlist Icon */}
        <button
          onClick={handleLike}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#720156] flex items-center justify-center shadow-xs transition-transform hover:scale-105 z-10 cursor-pointer"
          aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>

        {/* Subtle Rating Chip (Only when live rating exists) */}
        {product.rating > 0 && (
          <div className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/92 text-[11px] font-semibold text-[#1E1326] shadow-xs">
            <Star className="w-3 h-3 fill-[#D6B676] text-[#D6B676]" />
            <span>{Number(product.rating).toFixed(1)}</span>
          </div>
        )}
      </Link>

      {/* Clean Product Details */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#9A7A3E] font-semibold truncate">
            {brandName || 'Nalmara Fashion'}
          </p>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-serif font-medium text-sm sm:text-[15px] text-[#1E1326] group-hover:text-[#720156] transition-colors line-clamp-1 mt-0.5">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-sans font-bold text-sm sm:text-base text-[#1E1326]">
              {formatCurrency(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-[#8E8299] line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            onClick={handleQuickAdd}
            className="w-full py-2 px-3 rounded-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] text-xs font-sans font-semibold tracking-wide flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};
