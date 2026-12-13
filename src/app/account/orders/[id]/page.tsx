'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Truck,
  CheckCircle2,
  MapPin,
  CreditCard,
} from 'lucide-react';
import { api } from '../../../../lib/api';
import { Order } from '../../../../types';
import { formatCurrency } from '../../../../lib/utils';
import { InnerPageBanner } from '../../../../components/layout/InnerPageBanner';

const STATUS_STEPS = ['Confirmed', 'Processing', 'Packed', 'Shipped', 'Delivered'];

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setIsLoading(true);
        const res = await api.get(`/orders/${orderId}`);
        if (res.data?.success && res.data.data) {
          setOrder(res.data.data);
        }
      } catch (error) {
        console.error('Failed to load order details:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  if (isLoading) {
    return (
      <div
        className="min-h-[60vh] flex items-center justify-center text-[#4A0D3F] font-serif"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        Loading order particulars...
      </div>
    );
  }

  if (!order) {
    return (
      <div
        className="min-h-[70vh] flex items-center justify-center px-4 py-20 text-center pb-24 lg:pb-32"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
        }}
      >
        <div className="atelier-card-sheen max-w-md w-full bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-8 space-y-4">
          <h2 className="text-xl font-serif font-bold text-[#4A0D3F]">Order Not Found</h2>
          <Link href="/account/orders" className="inline-block text-xs font-extrabold text-[#720156] underline">
            Return to Orders
          </Link>
        </div>
      </div>
    );
  }

  const currentStepIndex = STATUS_STEPS.indexOf(order.orderStatus);

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title={`Order #${order.orderNumber || order._id.slice(-8).toUpperCase()}`}
        badge="ORDER DETAILS • NALMARA FASHION"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle={`Placed on ${new Date(order.createdAt).toLocaleDateString('en-IN', {
          dateStyle: 'full',
        })}`}
        breadcrumb={[
          { label: 'Account', href: '/account' },
          { label: 'Orders', href: '/account/orders' },
          { label: `#${order.orderNumber || order._id.slice(-8).toUpperCase()}` },
        ]}
      >
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
          <span
            className={`text-xs font-extrabold px-3.5 py-1.5 rounded-full ${
              order.paymentStatus === 'Paid'
                ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-400/50'
                : 'bg-white/10 text-[#FCE8A8] border border-[#E7C065]'
            }`}
          >
            Payment: {order.paymentStatus}
          </span>
          <span className="text-xs font-extrabold bg-white/10 text-[#FCE8A8] border border-[#E7C065] px-3.5 py-1.5 rounded-full">
            Status: {order.orderStatus}
          </span>
        </div>
      </InnerPageBanner>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24 lg:pb-32 space-y-8">
        <div>
          <Link
            href="/account/orders"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#720156] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to All Orders
          </Link>
        </div>

        {/* 1. VISUAL ORDER TIMELINE STEPPER */}
        <div className="atelier-card-sheen bg-white p-6 sm:p-8 rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
          <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9A7228] mb-8">
            Fulfillment Progress
          </h3>

          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-2">
            {STATUS_STEPS.map((step, idx) => {
              const isCompleted = currentStepIndex >= idx;
              const isCurrent = currentStepIndex === idx;

              return (
                <div key={step} className="flex md:flex-col items-center gap-4 md:gap-2 z-10 w-full md:w-auto">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-colors shadow-sm ${
                      isCompleted
                        ? 'bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border-2 border-[#E7C065]'
                        : isCurrent
                        ? 'bg-[#720156] text-[#FCE8A8] ring-4 ring-[#DFBE76]/45'
                        : 'bg-[#FFFDF8] text-[#8E7685] border border-[#E2BF71]'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5 text-[#F6D782]" /> : idx + 1}
                  </div>
                  <div className="text-left md:text-center">
                    <span
                      className={`text-xs font-serif font-bold block ${
                        isCompleted || isCurrent ? 'text-[#4A0D3F]' : 'text-[#8E7685]'
                      }`}
                    >
                      {step}
                    </span>
                    {isCurrent && (
                      <span className="text-[10px] text-[#720156] font-bold block">
                        Current Stage
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {order.trackingNumber && (
            <div className="mt-8 p-4 bg-[#FFFDF8] border border-[#E2BF71] rounded-2xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-[#4A3243]">
                <Truck className="w-4 h-4 text-[#C8942D]" />
                <span>Courier Tracking Number:</span>
                <strong className="font-mono text-[#4A0D3F]">{order.trackingNumber}</strong>
              </div>
              <span className="text-emerald-700 font-bold">Live Transit</span>
            </div>
          )}
        </div>

        {/* 2. Order Breakdown and Shipping Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items List */}
          <div className="lg:col-span-2 atelier-card-sheen bg-white p-6 sm:p-8 rounded-[24px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-6">
            <h3 className="font-serif font-bold text-lg text-[#4A0D3F] border-b border-[#E6C574]/50 pb-3">
              Purchased Couture Ensembles
            </h3>

            <div className="divide-y divide-[#E6C574]/35">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#4A0D3F] border border-[#E2BF71] flex-shrink-0">
                      <Image
                        src={item.image || '/images/bestsellers/traditional_silk_saree.jpg'}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[#4A0D3F]">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#6B4A60] mt-0.5">
                        SKU: {item.sku} • Quantity: {item.quantity}
                      </p>
                      <p className="text-xs font-bold text-[#4A0D3F] mt-1">
                        {formatCurrency(item.price)} each
                      </p>
                    </div>
                  </div>
                  <span className="font-serif font-extrabold text-sm text-[#4A0D3F]">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#E6C574]/45 space-y-2 text-xs">
              <div className="flex justify-between text-[#4A3243]">
                <span>Subtotal</span>
                <span className="font-bold text-[#2B1726]">{formatCurrency(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Promotional Discount ({order.couponCode})</span>
                  <span>-{formatCurrency(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#4A3243]">
                <span>Shipping Fee</span>
                <span className="font-bold text-emerald-700">
                  {order.shippingFee === 0 ? 'Complimentary' : formatCurrency(order.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-[#4A3243]">
                <span>GST (5% Integrated Tax)</span>
                <span className="font-bold text-[#2B1726]">{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between text-base font-serif font-extrabold text-[#4A0D3F] pt-3 border-t border-[#E6C574]/50">
                <span>Total Paid</span>
                <span className="text-[#720156]">{formatCurrency(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Shipping & Payment Meta */}
          <div className="space-y-6">
            <div className="atelier-card-sheen bg-white p-6 rounded-[22px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9A7228]">
                <MapPin className="w-4 h-4 text-[#720156]" /> Delivery Destination
              </div>
              <div className="text-xs text-[#4A3243] space-y-1">
                <p className="font-serif font-bold text-[#4A0D3F] text-sm">
                  {order.shippingAddress.fullName}
                </p>
                <p>{order.shippingAddress.addressLine1} {order.shippingAddress.addressLine2}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
                <p>{order.shippingAddress.country}</p>
                <p className="pt-2 text-[#6B4A60] font-semibold">Contact: {order.shippingAddress.phone}</p>
              </div>
            </div>

            <div className="atelier-card-sheen bg-white p-6 rounded-[22px] border-[1.5px] border-[#E2BF71] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#9A7228]">
                <CreditCard className="w-4 h-4 text-[#720156]" /> Payment Details
              </div>
              <div className="text-xs text-[#4A3243] space-y-1">
                <p className="font-bold text-[#4A0D3F] capitalize">
                  Method: {order.paymentMethod}
                </p>
                <p className="text-emerald-700 font-bold">Payment Status: {order.paymentStatus}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
