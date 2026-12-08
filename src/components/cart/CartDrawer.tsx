'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { formatCurrency, resolveMediaUrl } from '../../lib/utils';

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeItem, getSubtotal } =
    useCartStore();

  if (!isCartOpen) return null;

  const subtotal = getSubtotal();
  const freeShippingThreshold = 2999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-[#1B072A]/45 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-slide-up border-l border-[#EAE2F0]">
          {/* Header */}
          <div className="p-5 sm:p-6 bg-[#720156] border-b border-[#D6B676]/25 flex items-center justify-between text-white">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif font-semibold text-lg text-white leading-tight">
                Shopping Bag
              </h2>
              <span className="bg-[#EFE1BD] text-[#720156] text-xs px-2.5 py-0.5 rounded-full font-bold">
                {items.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#EFE1BD] transition-colors cursor-pointer"
              aria-label="Close bag"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-[#F7F3FA] px-5 py-3.5 border-b border-[#EAE2F0]">
            <div className="flex justify-between text-xs text-[#4C3E58] mb-1.5 font-medium">
              {remainingForFreeShipping > 0 ? (
                <span>
                  Add <strong className="text-[#720156] font-semibold">{formatCurrency(remainingForFreeShipping)}</strong> for Free Delivery
                </span>
              ) : (
                <span className="text-[#720156] font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#A28142]" />
                  <span>Free Delivery Unlocked!</span>
                </span>
              )}
              <span className="font-semibold text-[#720156]">{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full bg-[#E6DCEB] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#720156] to-[#D6B676] h-full transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3.5 bg-[#FCFBFD]">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#F7F3FA] border border-[#EAE2F0] flex items-center justify-center text-[#720156] mb-4">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h3 className="font-serif font-semibold text-lg text-[#1E1326] mb-1">
                  Your Bag is Empty
                </h3>
                <p className="text-sm text-[#685A75] max-w-xs mb-6 leading-relaxed">
                  Explore our curated silk sarees, festive wear, and custom-stitched outfits.
                </p>
                <Link
                  href="/shop"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 bg-[#720156] hover:bg-[#580142] text-[#F7EED7] px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-colors"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              items.map((item) => {
                const imgSrc = resolveMediaUrl(item.image, '/images/nalmara/hd/cat_sarees_hd.jpg');
                return (
                  <div
                    key={item._id || item.sku}
                    className="p-3.5 rounded-2xl bg-white border border-[#EAE2F0] flex gap-3.5 shadow-subtle"
                  >
                    <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#F7F3FA] shrink-0">
                      <Image
                        src={imgSrc}
                        alt={item.name}
                        fill
                        unoptimized
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <Link
                            href={item.slug ? `/product/${item.slug}` : '/shop'}
                            onClick={() => setIsCartOpen(false)}
                            className="font-serif font-medium text-sm text-[#1E1326] hover:text-[#720156] transition-colors line-clamp-1"
                          >
                            {item.name}
                          </Link>
                          <button
                            onClick={() => removeItem(item._id!)}
                            className="text-[#8E8299] hover:text-rose-600 transition-colors p-1 cursor-pointer shrink-0"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {item.attributes && Object.keys(item.attributes).length > 0 && (
                          <div className="text-[11px] text-[#685A75] mt-1 space-y-0.5">
                            {Object.entries(item.attributes)
                              .filter(([key]) => key !== 'colorHex' && key !== '_id')
                              .map(([k, v]) => (
                                <div key={k} className="flex items-center gap-1">
                                  <span className="font-semibold capitalize text-[#1E1326]">
                                    {k === 'neckDesign' ? 'Neck' : k}:
                                  </span>
                                  <span>{Array.isArray(v) ? v.join(', ') : String(v)}</span>
                                </div>
                              ))}
                          </div>
                        )}

                        <p className="text-sm font-bold text-[#1E1326] mt-1">
                          {formatCurrency(item.price)}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center border border-[#E5DBEE] bg-[#FCFBFD] rounded-full overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item._id!, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-1 px-2.5 hover:bg-[#F3EDF8] text-[#1E1326] disabled:opacity-30 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-semibold text-[#1E1326]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id!, item.quantity + 1)}
                            className="p-1 px-2.5 hover:bg-[#F3EDF8] text-[#1E1326] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-bold text-[#720156]">
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-5 sm:p-6 border-t border-[#EAE2F0] bg-white space-y-3.5">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-[#5B4E66]">Subtotal</span>
                <span className="text-lg font-sans font-bold text-[#1E1326]">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <p className="text-xs text-[#7D6E8A]">
                Shipping and coupon discounts are calculated at checkout.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="flex items-center justify-center border border-[#DFD2EA] bg-white hover:bg-[#F7F3FA] text-[#720156] py-3 rounded-full text-xs font-semibold tracking-wide transition-colors"
                >
                  View Bag
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="flex items-center justify-center bg-[#720156] hover:bg-[#580142] text-[#F7EED7] py-3 rounded-full text-xs font-semibold tracking-wide transition-colors gap-1.5 group"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#7D6E8A] pt-2 border-t border-[#F3EDF8]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A28142]" />
                <span>Quality Checked • Insured Pan-India Delivery</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
