'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import { CheckCircle2, Package, Home } from 'lucide-react';
import { api } from '../../../lib/api';
import { Order } from '../../../types';
import { formatCurrency } from '../../../lib/utils';
import { useCartStore } from '../../../store/cartStore';
import { useAuthStore } from '../../../store/authStore';
import { InnerPageBanner } from '../../../components/layout/InnerPageBanner';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id');
  const [order, setOrder] = useState<Order | null>(null);
  const { clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    clearCart();

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    const fetchOrder = async () => {
      if (!orderId) return;
      if (isAuthenticated) {
        try {
          const res = await api.get(`/orders/${orderId}`);
          if (res.data?.success && res.data.data) {
            setOrder(res.data.data);
            return;
          }
        } catch {
          // Fall back to public track lookup below
        }
      }
      try {
        const trackRes = await api.get(`/orders/track/${orderId}`);
        if (trackRes.data?.success && trackRes.data.data) {
          setOrder(trackRes.data.data);
        }
      } catch {
        // Ignore
      }
    };

    fetchOrder();
  }, [orderId, clearCart, isAuthenticated]);

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Thank You For Your"
        titleHighlight="Order!"
        badge={
          order?.paymentMethod === 'cod'
            ? 'ORDER CONFIRMED • CASH ON DELIVERY'
            : 'PAYMENT CONFIRMED • VERIFIED ONLINE'
        }
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="We have received your order at our Thoothukudi store and our team is packing your parcel for fast Tamil Nadu & India delivery."
        breadcrumb={[{ label: 'Order Confirmed' }]}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 lg:pb-32 space-y-8 text-center">
        <div className="inline-flex p-5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FFF3CC] border-2 border-[#E7C065] shadow-[0_14px_34px_rgba(128,88,32,0.28)]">
          <CheckCircle2 className="w-12 h-12 text-[#F6D782]" />
        </div>

        <div>
          <span className="inline-block bg-white border-[1.5px] border-[#E2BF71] text-[#4A0D3F] px-6 py-2 rounded-full font-mono text-xs font-extrabold shadow-xs">
            Order #{order?.orderNumber || 'NAL-2026-CONFIRMED'}
          </span>
        </div>

        {/* Order Details Card */}
        {order && (
          <div className="atelier-card-sheen relative bg-white p-6 sm:p-8 rounded-[24px] border-[1.5px] border-[#E2BF71] text-left space-y-6 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
            <h3 className="font-serif font-bold text-lg text-[#4A0D3F] border-b border-[#E6C574]/50 pb-3">
              Order Summary
            </h3>

            <div className="divide-y divide-[#E6C574]/35">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-16 rounded-xl overflow-hidden bg-[#4A0D3F] border border-[#E2BF71] shrink-0">
                      <Image
                        src={item.image || '/images/bestsellers/traditional_silk_saree.jpg'}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-[#4A0D3F] line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-[#6B4A60]">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-serif font-extrabold text-xs sm:text-sm text-[#4A0D3F]">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E6C574]/45 space-y-2 text-xs">
              <div className="flex justify-between text-[#4A3243]">
                <span>Subtotal</span>
                <span className="font-bold text-[#2B1726]">{formatCurrency(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Discount ({order.couponCode})</span>
                  <span>-{formatCurrency(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#4A3243]">
                <span>Shipping</span>
                <span className="font-bold text-emerald-700">
                  {order.shippingFee === 0 ? 'FREE' : formatCurrency(order.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#4A3243]">
                <span>GST</span>
                <span className="font-bold text-[#2B1726]">{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between text-sm font-serif font-extrabold text-[#4A0D3F] pt-2 border-t border-[#E6C574]/50">
                <span>{order.paymentMethod === 'cod' ? 'Total (Due on Delivery)' : 'Total Paid'}</span>
                <span className="text-[#720156]">{formatCurrency(order.total)}</span>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="pt-4 border-t border-[#E6C574]/45 text-xs text-[#4A3243]">
              <p className="font-bold text-[#9A7228] mb-1 uppercase tracking-wider">Shipping To:</p>
              <p className="font-bold text-[#4A0D3F]">{order.shippingAddress.fullName}</p>
              <p>
                {order.shippingAddress.addressLine1} {order.shippingAddress.addressLine2}
              </p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                {order.shippingAddress.postalCode}, {order.shippingAddress.country}
              </p>
            </div>
          </div>
        )}

        {/* Guest Tracking Tip */}
        {order && !isAuthenticated && (
          <div className="max-w-xl mx-auto px-5 py-3.5 rounded-2xl bg-white border border-[#E2BF71] text-xs text-[#4A3243] shadow-xs">
            Save your Order Number <strong className="font-mono text-[#720156]">#{order.orderNumber}</strong> to track your parcel status anytime.
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          {order && (
            <Link
              href={isAuthenticated ? `/account/orders/${order._id}` : `/track-order?id=${order.orderNumber}`}
              className="royal-btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all shadow-md"
            >
              <Package className="w-4 h-4 text-[#F6D782]" />{' '}
              {isAuthenticated ? 'View Order Details' : 'Track Your Order'}
            </Link>
          )}
          <Link
            href="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#E2BF71] px-8 py-3.5 rounded-full text-xs font-extrabold uppercase tracking-[0.18em] shadow-md transition-all hover:brightness-105"
          >
            <Home className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center text-[#4A0D3F] font-serif"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
          }}
        >
          Loading royal order status...
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
