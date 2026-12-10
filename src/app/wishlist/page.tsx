'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Eye,
  Share2,
  MessageCircle,
} from 'lucide-react';
import { useWishlistStore } from '../../store/wishlistStore';
import { useCartStore } from '../../store/cartStore';
import { Product } from '../../types';
import {
  formatCurrency,
  resolveMediaUrl,
  isProductOutOfStock,
  buildWhatsAppEnquiryUrl,
  shareProductLink,
} from '../../lib/utils';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';
import { ProductQuickViewModal } from '../../components/product/ProductQuickViewModal';
import { toast } from 'sonner';

export default function WishlistPage() {
  const { products, fetchWishlist, removeFromWishlist } = useWishlistStore();
  const { addItem } = useCartStore();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const handleMoveToCart = (product: Product) => {
    if (isProductOutOfStock(product)) return;
    const rawImg = product.images?.[0]?.url || (product as any).image || '';
    const img = resolveMediaUrl(rawImg, '/images/nalmara/hd/cat_sarees_hd.jpg');
    const firstAvailableVariant =
      product.variants?.find((v) => (Number(v.stock) || 0) > 0) ||
      product.variants?.[0];

    addItem({
      productId: product._id,
      name: product.name,
      slug: product.slug,
      image: img,
      price: firstAvailableVariant?.price ?? product.price,
      sku: firstAvailableVariant?.sku || product.sku || `SKU-${product._id}`,
      quantity: 1,
      variantId: firstAvailableVariant?._id,
    });
    removeFromWishlist(product._id);
    toast.success(`Moved "${product.name}" to your Shopping Bag`);
  };

  const handleShare = async (e: React.MouseEvent, product: Product) => {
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

  return (
    <div className="min-h-screen bg-[#FCFBFD] text-[#1E1326]">
      <InnerPageBanner
        title="Saved"
        titleHighlight="Wishlist"
        badge="NALMARA FASHION"
        subtitle={`Your saved sarees, kurtis, and couture picks ready whenever you are (${products.length} items).`}
        breadcrumb={[
          { label: 'Shop', href: '/shop' },
          { label: `Wishlist (${products.length})` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {products.length === 0 ? (
          <div className="max-w-md mx-auto py-12 text-center space-y-5 bg-white rounded-3xl p-8 border border-[#EAE2F0] shadow-card">
            <div className="w-16 h-16 rounded-full bg-[#F7F3FA] border border-[#EAE2F0] flex items-center justify-center mx-auto text-[#720156]">
              <Heart className="w-7 h-7" />
            </div>
            <h2 className="font-serif text-2xl font-semibold text-[#1E1326]">
              Your Wishlist is{' '}
              <span className="italic font-normal text-[#720156]">Empty</span>
            </h2>
            <p className="text-sm text-[#5B4E66] max-w-xs mx-auto leading-relaxed">
              Tap the heart icon on any piece you love to save it here for later.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#720156] hover:bg-[#580142] text-[#F7EED7] px-7 py-3 rounded-full text-xs font-semibold tracking-wide transition-colors"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => {
              const rawImg =
                product.images?.[0]?.url || (product as any).image || '';
              const img = resolveMediaUrl(
                rawImg,
                '/images/nalmara/hd/cat_sarees_hd.jpg'
              );
              const outOfStock = isProductOutOfStock(product);
              const whatsappUrl = buildWhatsAppEnquiryUrl({
                name: product.name,
                slug: product.slug,
                price: product.price,
                sku: product.sku,
              });

              return (
                <div
                  key={product._id}
                  className="group bg-white rounded-2xl border border-[#EAE2F0] hover:border-[#D6B676] shadow-subtle card-royal-lift flex flex-col justify-between overflow-hidden"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative aspect-[3/4] w-full bg-[#F7F3FA] overflow-hidden block"
                  >
                    <Image
                      src={img}
                      alt={product.name}
                      fill
                      unoptimized
                      className={`object-cover object-top group-hover:scale-105 transition-transform duration-700 ${
                        outOfStock ? 'opacity-80' : ''
                      }`}
                    />

                    {outOfStock && (
                      <span className="absolute top-3 left-3 bg-[#3A1E2F]/92 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full tracking-wide z-10">
                        Out of Stock
                      </span>
                    )}

                    <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          removeFromWishlist(product._id);
                        }}
                        title="Remove from Wishlist"
                        className="w-8 h-8 rounded-full bg-white/95 hover:bg-white text-[#5B4E66] hover:text-rose-600 flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setQuickViewProduct(product);
                        }}
                        title="Quick View"
                        className="w-8 h-8 rounded-full bg-white/95 hover:bg-[#720156] text-[#720156] hover:text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                        aria-label="Quick view product"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleShare(e, product)}
                        title="Share Product"
                        className="w-8 h-8 rounded-full bg-white/95 hover:bg-[#720156] text-[#720156] hover:text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                        aria-label="Share product"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </Link>

                  <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
                    <div>
                      <Link href={`/product/${product.slug}`}>
                        <h3 className="font-serif font-medium text-sm sm:text-base text-[#1E1326] hover:text-[#720156] transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="font-sans text-base font-bold text-[#1E1326] mt-1">
                        {formatCurrency(product.price)}
                      </p>
                    </div>

                    {outOfStock ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-gradient-to-r from-[#15803D] to-[#1FA34F] hover:from-[#126B33] hover:to-[#188B42] text-white py-2.5 px-3 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
                        <span className="truncate">Enquiry on WhatsApp</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleMoveToCart(product)}
                        className="w-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Move to Bag</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {quickViewProduct && (
        <ProductQuickViewModal
          product={quickViewProduct}
          isOpen={Boolean(quickViewProduct)}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
