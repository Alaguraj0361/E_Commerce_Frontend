'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Tag,
  X,
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { formatCurrency, resolveMediaUrl } from '../../lib/utils';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    getSubtotal,
    getDiscount,
    getShippingFee,
    getTax,
    getTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCartStore();

  const [couponCode, setCouponCode] = useState('');
  const [isApplying, setIsApplying] = useState(false);

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const shippingFee = getShippingFee();
  const tax = getTax();
  const total = getTotal();

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    try {
      setIsApplying(true);
      const ok = await applyCoupon(couponCode.trim());
      if (ok) {
        setCouponCode('');
      }
    } finally {
      setIsApplying(false);
    }
  };

  if (items.length === 0) {
    return (
      <div
        className="min-h-screen text-[#2B1726] overflow-x-clip"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        <InnerPageBanner
          title="Shopping"
          titleHighlight="Bag"
          badge="NALMARA FASHION • BAG"
          image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
          subtitle="Your curated silk sarees and boutique garments ready for checkout."
          breadcrumb={[{ label: 'Shopping Bag' }]}
        />

        <div className="max-w-lg mx-auto px-4 py-14 sm:py-20 pb-24 lg:pb-32">
          <div className="atelier-card-sheen bg-white p-10 rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] flex items-center justify-center text-[#FFF3CC] mx-auto shadow-sm">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A0D3F]">
              Your Bag is <span className="italic font-semibold text-[#5E0E4F]">Empty</span>
            </h1>
            <p className="text-sm text-[#4A3243] leading-relaxed">
              Explore our silk sarees, soft cotton drapes, and festive family collections.
            </p>
            <Link
              href="/shop"
              className="royal-btn-shine inline-flex items-center gap-2 bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] hover:brightness-110 text-white px-7 py-3 rounded-full text-xs font-semibold tracking-wide transition-all shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)]"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4 text-[#F6D782]" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Shopping"
        titleHighlight="Bag"
        badge="NALMARA FASHION"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Review your curated selections and apply any promo code before checkout."
        breadcrumb={[{ label: 'Shopping Bag' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => {
              const imgSrc = resolveMediaUrl(item.image, '/images/nalmara/hd/cat_sarees_hd.jpg');
              return (
                <div
                  key={item._id || item.sku}
                  className="atelier-card-sheen bg-white p-4 sm:p-5 rounded-[22px] border-[1.5px] border-[#E2BF71] flex flex-col sm:flex-row gap-5 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]"
                >
                  <div className="relative w-full sm:w-28 h-36 rounded-2xl overflow-hidden bg-[#4A0D3F] border border-[#E6C57B]/75 shrink-0">
                    <Image
                      src={imgSrc}
                      alt={item.name}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link href={item.slug ? `/product/${item.slug}` : '/shop'}>
                          <h3 className="font-serif font-bold text-base sm:text-lg text-[#4A0D3F] hover:text-[#720156] transition-colors">
                            {item.name}
                          </h3>
                        </Link>
                        <button
                          onClick={() => removeItem(item._id!)}
                          className="text-[#8E7685] hover:text-rose-600 transition-colors p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.attributes && Object.keys(item.attributes).length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2 text-xs">
                          {Object.entries(item.attributes)
                            .filter(([key]) => key.toLowerCase() !== 'colorhex' && key !== '_id')
                            .map(([key, value]) => (
                              <span
                                key={key}
                                className="px-2.5 py-0.5 rounded-full bg-[#FAF3E6] border border-[#E2BF71] text-[#720156] capitalize font-semibold"
                              >
                                {key}: {Array.isArray(value) ? value.join(', ') : String(value)}
                              </span>
                            ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#E6C574]/45">
                      <div className="flex items-center border border-[#DFBE76] rounded-full overflow-hidden bg-[#FFFDF8]">
                        <button
                          onClick={() => updateQuantity(item._id!, Math.max(1, item.quantity - 1))}
                          className="p-1.5 px-3 text-[#4A0D3F] hover:bg-[#FAF3E6] transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#4A0D3F]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item._id!, item.quantity + 1)}
                          className="p-1.5 px-3 text-[#4A0D3F] hover:bg-[#FAF3E6] transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-sans text-lg font-bold text-[#4A0D3F]">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="block text-[11px] text-[#7A556E]">
                            {formatCurrency(item.price)} each
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#720156] hover:underline"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="atelier-card-sheen bg-white p-6 sm:p-7 rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.16)] space-y-6 sticky top-28">
              <h2 className="font-serif text-xl font-bold text-[#4A0D3F] border-b border-[#E6C574]/50 pb-3">
                Order Summary
              </h2>

              <div className="space-y-2">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-[#FAF3E6] border border-[#E2BF71] p-3 rounded-xl text-xs text-[#720156]">
                    <div className="flex items-center gap-2 font-bold">
                      <Tag className="w-3.5 h-3.5 text-[#C8942D]" />
                      <span>Code {appliedCoupon.code} Applied</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-[#7A556E] hover:text-rose-600 p-1 cursor-pointer"
                      aria-label="Remove coupon"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Promo code"
                      className="flex-1 bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl px-3.5 py-2.5 text-xs uppercase font-mono font-bold text-[#2B1726] focus:outline-none focus:border-[#720156]"
                    />
                    <button
                      type="submit"
                      disabled={isApplying}
                      className="bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] hover:brightness-110 text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {isApplying ? '...' : 'Apply'}
                    </button>
                  </form>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E6C574]/45 text-sm">
                <div className="flex justify-between text-[#4A3243]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#2B1726]">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#4A3243]">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald-700">
                    {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                  </span>
                </div>

                <div className="flex justify-between text-[#4A3243]">
                  <span>GST (5%)</span>
                  <span className="font-semibold text-[#2B1726]">
                    {formatCurrency(tax)}
                  </span>
                </div>

                <div className="flex justify-between text-base font-bold text-[#4A0D3F] pt-3 border-t border-[#E6C574]/50">
                  <span>Total</span>
                  <span className="text-lg text-[#720156]">{formatCurrency(total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="royal-btn-shine w-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] hover:brightness-110 text-white py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-all shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#F6D782]" />
              </Link>

              <div className="flex items-center justify-center gap-2 text-xs text-[#6B4A60] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#C8942D]" />
                <span>SSL Encrypted • Insured Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
