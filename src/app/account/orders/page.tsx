'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, ArrowRight } from 'lucide-react';
import { api } from '../../../lib/api';
import { Order } from '../../../types';
import { formatCurrency } from '../../../lib/utils';
import { InnerPageBanner } from '../../../components/layout/InnerPageBanner';
import { useAuthStore } from '../../../store/authStore';

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { isAuthenticated, checkAuth } = useAuthStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        const res = await api.get('/orders');
        if (res.data?.success && res.data.data) {
          setOrders(res.data.data);
        }
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [isAuthenticated]);

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* 1. ROYAL HERO BANNER */}
      <InnerPageBanner
        title="My"
        titleHighlight="Orders"
        badge="ORDER HISTORY • THOOTHUKUDI"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Check the status of your orders, view invoices, and track live delivery from our Thoothukudi store."
        breadcrumb={[
          { label: 'Account', href: '/account' },
          { label: `Orders (${orders.length})` },
        ]}
      />

      {/* 2. ORDERS LIST */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 lg:pb-32">
        {isLoading ? (
          <div className="text-center py-20 text-[#4A0D3F] font-serif">
            Loading your purchase history...
          </div>
        ) : orders.length === 0 ? (
          <div className="atelier-card-sheen text-center py-14 bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-8 space-y-4 max-w-md mx-auto shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
            <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] flex items-center justify-center mx-auto text-[#FFF3CC]">
              <Package className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#4A0D3F]">
              No Orders Placed Yet
            </h3>
            <p className="text-xs text-[#4A3243] max-w-xs mx-auto leading-relaxed">
              You haven&apos;t placed any orders with us yet. Discover our newest silk sarees and bridal couture.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="royal-btn-shine inline-flex items-center gap-2 bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-white border border-[#E7C065] px-7 py-3 rounded-full text-xs font-bold uppercase tracking-[0.18em] transition-all shadow-md"
              >
                Start Shopping <ArrowRight className="w-4 h-4 text-[#F6D782]" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-6 sm:p-8 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-6"
              >
                {/* Top meta row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6C574]/45">
                  <div>
                    <span className="text-xs font-mono font-extrabold text-[#4A0D3F] block">
                      #{order.orderNumber || order._id.slice(-8).toUpperCase()}
                    </span>
                    <span className="text-xs text-[#6B4A60]">
                      Placed on{' '}
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                        order.paymentStatus === 'Paid'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                          : 'bg-[#FAF3E6] text-[#9A7228] border border-[#E2BF71]'
                      }`}
                    >
                      Payment: {order.paymentStatus}
                    </span>
                    <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065]">
                      Status: {order.orderStatus}
                    </span>
                  </div>
                </div>

                {/* Items Thumbnails */}
                <div className="flex flex-wrap gap-4 items-center">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#4A0D3F] border border-[#E2BF71]"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#FCE8A8]">
                          <Package className="w-6 h-6" />
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="text-xs text-[#4A3243] pl-2">
                    <p className="font-bold text-[#4A0D3F] font-serif text-sm">
                      {order.items.length} {order.items.length === 1 ? 'Garment' : 'Garments'}
                    </p>
                    <p className="text-[#6B4A60] mt-0.5">
                      {order.items[0]?.name}
                      {order.items.length > 1 && ` + ${order.items.length - 1} more`}
                    </p>
                  </div>
                </div>

                {/* Footer Action Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E6C574]/45 text-xs">
                  <div>
                    <span className="text-[#6B4A60] block">Order Total</span>
                    <span className="font-serif text-lg font-extrabold text-[#4A0D3F]">
                      {formatCurrency(order.totalAmount ?? order.total ?? 0)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <Link
                      href={`/track-order?id=${order._id}`}
                      className="px-4 py-2 rounded-full border border-[#E2BF71] bg-[#FFFDF8] text-[#4A0D3F] hover:bg-[#FAF3E6] font-bold text-xs transition-colors"
                    >
                      Track Order
                    </Link>
                    <Link
                      href={`/account/orders/${order._id}`}
                      className="royal-btn-shine px-5 py-2 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-white border border-[#E7C065] font-bold text-xs uppercase tracking-wider transition-all"
                    >
                      View Order Details →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
