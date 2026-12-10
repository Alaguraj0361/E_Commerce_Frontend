'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  Heart,
  Share2,
  ShoppingBag,
  MessageCircle,
  Star,
  Minus,
  Plus,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Product, ProductVariant } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import {
  formatCurrency,
  getDiscountPercentage,
  resolveMediaUrl,
  isProductOutOfStock,
  buildWhatsAppEnquiryUrl,
  shareProductLink,
} from '../../lib/utils';
import { toast } from 'sonner';

interface ProductQuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const { addItem, setIsCartOpen } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const [mounted, setMounted] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Build gallery list
  const galleryImages = useMemo(() => {
    const urls: string[] = [];
    if (Array.isArray(product.images)) {
      product.images.forEach((img) => {
        if (img?.url) {
          const resolved = resolveMediaUrl(img.url);
          if (resolved && !urls.includes(resolved)) urls.push(resolved);
        }
      });
    }
    if (urls.length === 0) {
      urls.push(
        resolveMediaUrl(
          (product as any).image || '',
          '/images/nalmara/hd/cat_sarees_hd.jpg'
        )
      );
    }
    return urls;
  }, [product]);

  // Unique colors from variants
  const colorOptions = useMemo(() => {
    if (!Array.isArray(product.variants) || product.variants.length === 0) return [];
    const map = new Map<string, { name: string; colorHex?: string; stock: number }>();
    product.variants.forEach((v) => {
      const color = v.attributes?.color?.trim();
      if (!color) return;
      const key = color.toLowerCase();
      const prev = map.get(key);
      if (!prev) {
        map.set(key, {
          name: color,
          colorHex: v.attributes?.colorHex,
          stock: Number(v.stock) || 0,
        });
      } else {
        prev.stock += Number(v.stock) || 0;
      }
    });
    return Array.from(map.values());
  }, [product]);

  // Unique sizes for selected color (or attributes fallback)
  const sizeOptions = useMemo(() => {
    if (!Array.isArray(product.variants) || product.variants.length === 0) {
      if (product.attributes) {
        const raw = product.attributes['Size'] || product.attributes['size'] || [];
        if (Array.isArray(raw) && raw.length > 0) {
          return raw.map((s) => ({
            size: String(s).trim(),
            stock: Number(product.stock) || 0,
          }));
        }
      }
      return [];
    }

    const filtered = selectedColor
      ? product.variants.filter(
          (v) =>
            (v.attributes?.color?.trim() || '').toLowerCase() ===
            selectedColor.toLowerCase()
        )
      : product.variants;

    const map = new Map<string, { size: string; stock: number }>();
    (filtered.length > 0 ? filtered : product.variants).forEach((v) => {
      const rawSize = v.attributes?.size;
      if (!rawSize) return;
      String(rawSize)
        .split(/[,/|]+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => {
          const key = s.toUpperCase();
          const prev = map.get(key);
          if (!prev) {
            map.set(key, { size: s, stock: Number(v.stock) || 0 });
          } else {
            prev.stock += Number(v.stock) || 0;
          }
        });
    });
    return Array.from(map.values());
  }, [product, selectedColor]);

  // Reset modal selections whenever opened
  useEffect(() => {
    if (!isOpen) return;
    setActiveImageIdx(0);
    setQuantity(1);

    if (colorOptions.length > 0) {
      const firstInStockColor =
        colorOptions.find((c) => c.stock > 0) || colorOptions[0];
      setSelectedColor(firstInStockColor.name);
    } else {
      setSelectedColor('');
    }
  }, [isOpen, product._id, colorOptions]);

  useEffect(() => {
    if (!isOpen) return;
    if (sizeOptions.length > 0) {
      const validCurrent = sizeOptions.some(
        (s) => s.size.toLowerCase() === selectedSize.toLowerCase()
      );
      if (!validCurrent) {
        const firstInStockSize =
          sizeOptions.find((s) => s.stock > 0) || sizeOptions[0];
        setSelectedSize(firstInStockSize.size);
      }
    } else {
      setSelectedSize('');
    }
  }, [isOpen, sizeOptions, selectedSize]);

  // Match active variant
  const selectedVariant: ProductVariant | null = useMemo(() => {
    if (!Array.isArray(product.variants) || product.variants.length === 0) return null;
    let match = product.variants.find((v) => {
      const vColor = (v.attributes?.color?.trim() || '').toLowerCase();
      const vSizeRaw = String(v.attributes?.size || '');
      const vSizes = vSizeRaw
        .split(/[,/|]+/)
        .map((s) => s.trim().toLowerCase());
      const colorOk = !selectedColor || vColor === selectedColor.toLowerCase();
      const sizeOk =
        !selectedSize ||
        vSizes.includes(selectedSize.toLowerCase()) ||
        vSizeRaw.toLowerCase() === selectedSize.toLowerCase();
      return colorOk && sizeOk;
    });
    if (!match && selectedColor) {
      match = product.variants.find(
        (v) =>
          (v.attributes?.color?.trim() || '').toLowerCase() ===
          selectedColor.toLowerCase()
      );
    }
    if (!match) {
      match =
        product.variants.find((v) => (Number(v.stock) || 0) > 0) ||
        product.variants[0];
    }
    return match || null;
  }, [product, selectedColor, selectedSize]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  const activePrice = selectedVariant?.price ?? product.price;
  const activeSku = selectedVariant?.sku || product.sku;
  const activeStock = selectedVariant
    ? Number(selectedVariant.stock) || 0
    : Number(product.stock) || 0;
  const isOutOfStock = selectedVariant
    ? activeStock <= 0
    : isProductOutOfStock(product);
  const discountPercent = getDiscountPercentage(
    product.compareAtPrice || 0,
    activePrice
  );
  const isLiked = isInWishlist(product._id);

  const brandName =
    typeof product.brand === 'object' && product.brand !== null
      ? product.brand.name
      : 'Nalmara Fashion';

  const variantLabel = [selectedColor, selectedSize].filter(Boolean).join(' / ');

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    if (activeStock > 0 && quantity > activeStock) {
      toast.error(`Only ${activeStock} left in stock.`);
      return;
    }

    const attrs: Record<string, string> = {};
    if (selectedColor) attrs.color = selectedColor;
    if (selectedSize) attrs.size = selectedSize;

    addItem({
      productId: product._id,
      variantId: selectedVariant?._id,
      name: product.name,
      slug: product.slug,
      image: galleryImages[activeImageIdx] || galleryImages[0],
      price: activePrice,
      sku: activeSku || `SKU-${product._id}`,
      quantity,
      attributes: Object.keys(attrs).length > 0 ? attrs : undefined,
    });

    toast.success(`${product.name} added to cart!`);
    onClose();
    setIsCartOpen(true);
  };

  const handleShare = async () => {
    const result = await shareProductLink({
      name: product.name,
      slug: product.slug,
      price: activePrice,
    });
    if (result === 'copied') {
      toast.success('Product link copied! Ready to share.');
    } else if (result === 'failed') {
      toast.error('Could not share link. Please copy from address bar.');
    }
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl({
    name: product.name,
    slug: product.slug,
    price: activePrice,
    sku: activeSku,
    variantLabel: variantLabel || undefined,
  });

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-[#1B0615]/65 backdrop-blur-sm animate-hero-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-[26px] border-[1.5px] border-[#DFBE76] shadow-[0_28px_70px_rgba(38,4,30,0.38)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-white/95 hover:bg-[#720156] text-[#480B3D] hover:text-white border border-[#E5C989] shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Product Image Showcase */}
          <div className="md:col-span-6 p-4 sm:p-5 bg-gradient-to-b from-[#FFFDF9] to-[#FBF3E8] border-b md:border-b-0 md:border-r border-[#EFE2C8] flex flex-col gap-3">
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#F7F3FA] border border-[#EAD5AA]">
              <Image
                src={galleryImages[activeImageIdx] || galleryImages[0]}
                alt={product.name}
                fill
                unoptimized
                className={`object-cover object-top transition-all duration-300 ${
                  isOutOfStock ? 'opacity-85' : ''
                }`}
              />

              {/* Status Badge */}
              <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
                {isOutOfStock ? (
                  <span className="px-3 py-1 rounded-full bg-[#3A1E2F]/92 text-white text-[11px] font-semibold tracking-wide shadow-sm">
                    Out of Stock
                  </span>
                ) : discountPercent > 0 ? (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#6C0652] to-[#8A0E6C] text-white text-[11px] font-semibold tracking-wide shadow-sm">
                    {discountPercent}% OFF
                  </span>
                ) : product.newArrival ? (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#6C0652] to-[#8A0E6C] text-white text-[11px] font-semibold tracking-wide shadow-sm">
                    New
                  </span>
                ) : null}
              </div>

              {/* Prev / Next Gallery Arrows */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx(
                        (prev) =>
                          (prev - 1 + galleryImages.length) % galleryImages.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-[#720156] text-[#480B3D] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx((prev) => (prev + 1) % galleryImages.length)
                    }
                    aria-label="Next image"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-[#720156] text-[#480B3D] hover:text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {galleryImages.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-14 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? 'border-[#720156] ring-2 ring-[#DFBE76]/60'
                        : 'border-[#EAE2F0] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`${product.name} view ${idx + 1}`}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info, Variants & Actions */}
          <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3.5">
              {/* Brand & Action Icons */}
              <div className="flex items-center justify-between gap-2 pr-9">
                <div className="flex items-center gap-2">
                  <span className="h-[1px] w-5 bg-[#DFBE76]" />
                  <span className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-[#7A0D5E]">
                    {brandName}
                  </span>
                </div>
                {activeSku && (
                  <span className="text-[11px] font-mono text-[#8A7786]">
                    SKU: {activeSku}
                  </span>
                )}
              </div>

              {/* Title */}
              <Link href={`/product/${product.slug}`} onClick={onClose}>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#22121D] hover:text-[#720156] transition-colors leading-snug">
                  {product.name}
                </h2>
              </Link>

              {/* Rating */}
              {product.rating > 0 && (
                <div className="inline-flex items-center gap-1.5 text-xs text-[#480B3D] font-semibold">
                  <Star className="w-3.5 h-3.5 fill-[#D9A33A] text-[#D9A33A]" />
                  <span>{Number(product.rating).toFixed(1)}</span>
                  {product.reviewCount > 0 && (
                    <span className="text-[#84788F] font-normal">
                      ({product.reviewCount} review{product.reviewCount > 1 ? 's' : ''})
                    </span>
                  )}
                </div>
              )}

              {/* Price Row */}
              <div className="flex items-baseline gap-2.5 flex-wrap pt-1">
                <span className="font-sans font-extrabold text-2xl sm:text-[28px] text-[#6A0750] leading-none">
                  {formatCurrency(activePrice)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > activePrice && (
                  <>
                    <span className="text-sm sm:text-base text-[#9A8F99] line-through font-medium">
                      {formatCurrency(product.compareAtPrice)}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FDF3E1] border border-[#E6C57D] text-[#7A0D5E] text-[11px] font-bold">
                      Save {discountPercent}%
                    </span>
                  </>
                )}
              </div>

              {/* Stock Availability Indicator */}
              <div>
                {isOutOfStock ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Out of Stock — Enquire on WhatsApp for restock / custom order</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>In Stock &amp; Ready to Dispatch</span>
                  </span>
                )}
              </div>

              {/* Short Description */}
              {(product.shortDescription || product.description) && (
                <p className="text-xs sm:text-[13px] text-[#5B4E66] leading-relaxed line-clamp-3">
                  {product.shortDescription || product.description}
                </p>
              )}

              {/* Color Swatches */}
              {colorOptions.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[#F2E9D8]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#480B3D]">
                    Color: <span className="text-[#9A7434] capitalize">{selectedColor}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((c) => {
                      const active = selectedColor.toLowerCase() === c.name.toLowerCase();
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#720156] text-white border-[#720156] shadow-xs'
                              : 'bg-white text-[#2A1120] border-[#DFBE76]/70 hover:border-[#720156]'
                          } ${c.stock <= 0 ? 'opacity-60' : ''}`}
                        >
                          {c.colorHex && (
                            <span
                              className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                              style={{ backgroundColor: c.colorHex }}
                            />
                          )}
                          <span className="capitalize">{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {sizeOptions.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[#F2E9D8]">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#480B3D]">
                    Size: <span className="text-[#9A7434] uppercase">{selectedSize}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {sizeOptions.map((s) => {
                      const active = selectedSize.toLowerCase() === s.size.toLowerCase();
                      return (
                        <button
                          key={s.size}
                          type="button"
                          onClick={() => setSelectedSize(s.size)}
                          className={`min-w-[42px] px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                            active
                              ? 'bg-[#720156] text-white border-[#720156] shadow-xs'
                              : 'bg-white text-[#2A1120] border-[#DFBE76]/70 hover:border-[#720156]'
                          } ${s.stock <= 0 ? 'opacity-50 line-through' : ''}`}
                        >
                          {s.size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="space-y-3 pt-3 border-t border-[#F2E9D8]">
              <div className="flex items-center gap-2.5">
                {!isOutOfStock && (
                  <div className="flex items-center border border-[#DFBE76] rounded-full bg-[#FFFDF9] p-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="w-7 h-7 rounded-full hover:bg-[#F7F3FA] text-[#480B3D] disabled:opacity-35 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2.5 text-xs font-bold text-[#22121D]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) =>
                          activeStock > 0 ? Math.min(activeStock, q + 1) : q + 1
                        )
                      }
                      aria-label="Increase quantity"
                      className="w-7 h-7 rounded-full hover:bg-[#F7F3FA] text-[#480B3D] flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {isOutOfStock ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-full bg-gradient-to-r from-[#15803D] via-[#1FA34F] to-[#15803D] hover:from-[#126B33] hover:to-[#188B42] text-white text-xs sm:text-sm font-sans font-semibold tracking-wide shadow-[0_8px_20px_rgba(21,128,61,0.3)] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                    <span>Enquiry on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 py-3 px-5 rounded-full bg-gradient-to-r from-[#570342] via-[#7A085E] to-[#570342] hover:from-[#6A0551] hover:via-[#900E70] hover:to-[#6A0551] text-white text-xs sm:text-sm font-sans font-semibold tracking-wide shadow-[0_8px_20px_rgba(114,1,86,0.3)] flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Add to Cart</span>
                  </button>
                )}

                {/* Wishlist */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                    isLiked
                      ? 'bg-[#720156] border-[#720156] text-white'
                      : 'bg-white border-[#DFBE76] text-[#480B3D] hover:border-[#720156]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                </button>

                {/* Share */}
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share product"
                  className="w-10 h-10 rounded-full border border-[#DFBE76] bg-white hover:bg-[#720156] hover:border-[#720156] text-[#480B3D] hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              <Link
                href={`/product/${product.slug}`}
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-full border border-[#DFBE76] bg-[#FFFDF9] hover:bg-[#720156] hover:border-[#720156] text-[#5B0847] hover:text-white text-xs font-sans font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View Full Product Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
