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
      <div className="min-h-[70vh] bg-[#FCFBFD] flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-md w-full bg-white p-10 rounded-3xl border border-[#EAE2F0] shadow-card space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#F7F3FA] border border-[#EAE2F0] flex items-center justify-center text-[#720156] mx-auto">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E1326]">
            Your Bag is <span className="italic font-normal text-[#720156]">Empty</span>
          </h1>
          <p className="text-sm text-[#5B4E66] leading-relaxed">
            Explore our silk sarees, soft cotton drapes, and festive family collections.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#720156] hover:bg-[#580142] text-[#F7EED7] px-7 py-3 rounded-full text-xs font-semibold tracking-wide transition-colors"
          >
            <span>Explore Collections</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCFBFD] pb-20">
      <InnerPageBanner
        title="Shopping"
        titleHighlight="Bag"
        badge="NALMARA FASHION"
        subtitle="Review your curated selections and apply any promo code before checkout."
        breadcrumb={[{ label: 'Shopping Bag' }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => {
              const imgSrc = resolveMediaUrl(item.image, '/images/nalmara/hd/cat_sarees_hd.jpg');
              return (
                <div
                  key={item._id || item.sku}
                  className="bg-white p-4 sm:p-5 rounded-2xl border border-[#EAE2F0] flex flex-col sm:flex-row gap-5 shadow-subtle"
                >
                  <div className="relative w-full sm:w-28 h-36 rounded-xl overflow-hidden bg-[#F7F3FA] shrink-0">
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
                          <h3 className="font-serif font-semibold text-base sm:text-lg text-[#1E1326] hover:text-[#720156] transition-colors">
                            {item.name}
                          </h3>
                        </Link>
                        <button
                          onClick={() => removeItem(item._id!)}
                          className="text-[#8E8299] hover:text-rose-600 transition-colors p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.attributes && Object.keys(item.attributes).length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2 text-xs">
                          {Object.entries(item.attributes).map(([key, value]) => (
                            <span
                              key={key}
                              className="px-2.5 py-0.5 rounded-full bg-[#F7F3FA] text-[#720156] capitalize font-medium"
                            >
                              {key}: {Array.isArray(value) ? value.join(', ') : String(value)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#F2ECF7]">
                      <div className="flex items-center border border-[#E5DBEE] rounded-full overflow-hidden bg-[#FCFBFD]">
                        <button
                          onClick={() => updateQuantity(item._id!, Math.max(1, item.quantity - 1))}
                          className="p-1.5 px-3 text-[#1E1326] hover:bg-[#F3EDF8] transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold text-[#1E1326]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item._id!, item.quantity + 1)}
                          className="p-1.5 px-3 text-[#1E1326] hover:bg-[#F3EDF8] transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-sans text-lg font-bold text-[#1E1326]">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="block text-[11px] text-[#7D6E8A]">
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
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#720156] hover:underline"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-[#EAE2F0] shadow-card space-y-6 sticky top-28">
              <h2 className="font-serif text-xl font-semibold text-[#1E1326] border-b border-[#F2ECF7] pb-3">
                Order Summary
              </h2>

              <div className="space-y-2">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between bg-[#F7F3FA] border border-[#DFD2EA] p-3 rounded-xl text-xs text-[#720156]">
                    <div className="flex items-center gap-2 font-semibold">
                      <Tag className="w-3.5 h-3.5" />
                      <span>Code {appliedCoupon.code} Applied</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-[#7D6E8A] hover:text-rose-600 p-1 cursor-pointer"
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
                      className="flex-1 bg-[#FCFBFD] border border-[#E5DBEE] rounded-xl px-3.5 py-2.5 text-xs uppercase font-mono font-semibold text-[#1E1326] focus:outline-none focus:border-[#720156]"
                    />
                    <button
                      type="submit"
                      disabled={isApplying}
                      className="bg-[#720156] hover:bg-[#580142] text-[#F7EED7] px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {isApplying ? '...' : 'Apply'}
                    </button>
                  </form>
                )}
              </div>

              <div className="space-y-3 pt-4 border-t border-[#F2ECF7] text-sm">
                <div className="flex justify-between text-[#5B4E66]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1E1326]">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#5B4E66]">
                  <span>Shipping</span>
                  <span className="font-semibold text-emerald-700">
                    {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                  </span>
                </div>

                <div className="flex justify-between text-[#5B4E66]">
                  <span>GST (Included)</span>
                  <span className="font-semibold text-[#1E1326]">
                    {formatCurrency(tax)}
                  </span>
                </div>

                <div className="flex justify-between text-base font-bold text-[#1E1326] pt-3 border-t border-[#F2ECF7]">
                  <span>Total</span>
                  <span className="text-lg text-[#720156]">{formatCurrency(total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-[#720156] hover:bg-[#580142] text-[#F7EED7] py-3.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex items-center justify-center gap-2 text-xs text-[#7D6E8A] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#A28142]" />
                <span>SSL Encrypted • Insured Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
