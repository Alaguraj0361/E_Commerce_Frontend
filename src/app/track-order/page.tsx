'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  Package,
  CheckCircle2,
  MapPin,
  AlertCircle,
  ArrowRight,
  Loader2,
  Phone,
  Sparkles,
} from 'lucide-react';
import { api } from '@/lib/api';
import { Order } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { NalmaraEmblem } from '@/components/ui/BrandLogo';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import { useAuthStore } from '@/store/authStore';

const TRACKING_STEPS = [
  { label: 'Order Confirmed', key: 'Confirmed', desc: 'Order received at our Thoothukudi store' },
  { label: 'Quality Check', key: 'Processing', desc: 'Saree / dress checked & prepared' },
  { label: 'Packed in Gift Box', key: 'Packed', desc: 'Neatly packed & ready for courier' },
  { label: 'Shipped', key: 'Shipped', desc: 'Handed over to express courier' },
  { label: 'Delivered', key: 'Delivered', desc: 'Delivered safely to your address' },
];

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const urlId = searchParams.get('id') || searchParams.get('orderNumber') || '';

  const { isAuthenticated } = useAuthStore();
  const [orderId, setOrderId] = useState(urlId);
  const [contactInfo, setContactInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userOrders, setUserOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        const res = await api.get('/orders');
        if (res.data?.success && Array.isArray(res.data.data)) {
          setUserOrders(res.data.data);
        }
      } catch {
        // Guest user
      }
    };

    fetchUserOrders();
  }, [isAuthenticated]);

  const performTrack = async (searchId: string) => {
    const cleanId = searchId.trim();
    if (!cleanId) {
      setError('Please enter your Order ID or Order Number');
      return;
    }

    setLoading(true);
    setError(null);
    setOrder(null);

    if (userOrders.length > 0) {
      const normalizedSearch = cleanId.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
      const localMatch = userOrders.find((o) => {
        const normNum = (o.orderNumber || '').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        const normId = (o._id || '').toLowerCase();
        return (
          normNum === normalizedSearch ||
          normId === cleanId.toLowerCase() ||
          (cleanId.length >= 4 && normNum.includes(normalizedSearch))
        );
      });

      if (localMatch) {
        setOrder(localMatch);
        setLoading(false);
        return;
      }
    }

    try {
      let res;
      try {
        res = await api.get(`/orders/track/${encodeURIComponent(cleanId)}`);
      } catch {
        res = await api.get(`/orders/${encodeURIComponent(cleanId)}`);
      }

      if (res?.data?.success && res.data.data) {
        setOrder(res.data.data);
      } else {
        const errorMsg =
          res?.data?.message ||
          `We could not find an order matching "${cleanId}". Please verify your Order ID from your confirmation email or SMS.`;
        setError(errorMsg);
      }
    } catch (err: any) {
      const rawMsg = err.response?.data?.message || err.customMessage || '';
      if (rawMsg && !rawMsg.includes('Cast') && !rawMsg.includes('ObjectId') && !rawMsg.includes('Resource not found')) {
        setError(rawMsg);
      } else {
        setError(
          `We could not find an order matching "${cleanId}". Please verify your Order ID from your confirmation email or SMS.`
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (urlId) {
      setOrderId(urlId);
      performTrack(urlId);
    }
  }, [urlId]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performTrack(orderId);
  };

  const getStepIndex = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
        return 0;
      case 'processing':
        return 1;
      case 'packed':
        return 2;
      case 'shipped':
        return 3;
      case 'delivered':
        return 4;
      default:
        return 0;
    }
  };

  const currentStep = order ? getStepIndex(order.orderStatus) : 0;

  return (
    <div
      className="min-h-screen text-[#2B1726]"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* 1. ROYAL HERO BANNER */}
      <InnerPageBanner
        title="Track Your"
        titleHighlight="Order"
        badge="LIVE DISPATCH TRACKING • THOOTHUKUDI"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Enter your Order ID or tracking code below to check live delivery status from our Thoothukudi store to your doorstep."
        breadcrumb={[{ label: 'Track Order' }]}
      />

      {/* 2. TRACKING INPUT CARD */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="relative bg-white rounded-[24px] p-6 sm:p-8 border-[1.5px] border-[#E2BF71] shadow-[0_20px_50px_rgba(92,8,72,0.14)] space-y-6">
          <form onSubmit={handleTrackSubmit} className="relative z-10 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#4A0D3F] mb-1.5">
                  Order ID or Order Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Package className="w-4 h-4 text-[#720156] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="e.g. ORD-20260929-9377"
                    className="w-full bg-[#FFFDF8] text-[#2B1726] placeholder:text-[#8C7082] text-xs px-4 py-3 pl-10 rounded-xl border-[1.5px] border-[#DFBE76] focus:outline-none focus:ring-2 focus:ring-[#720156]/30 focus:border-[#720156]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#4A0D3F] mb-1.5">
                  Email or Mobile (Optional)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#720156] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="e.g. customer@example.com"
                    className="w-full bg-[#FFFDF8] text-[#2B1726] placeholder:text-[#8C7082] text-xs px-4 py-3 pl-10 rounded-xl border-[1.5px] border-[#DFBE76] focus:outline-none focus:ring-2 focus:ring-[#720156]/30 focus:border-[#720156]"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-gradient-to-b from-[#7B0A60] via-[#5B0446] to-[#3A012C] hover:from-[#8F0D70] hover:to-[#4B0239] text-white border-[1.5px] border-[#E7C065] text-xs font-extrabold uppercase tracking-[0.2em] transition-all shadow-[0_12px_28px_rgba(88,4,66,0.28)] flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#FCE8A8]" />
                  Locating Royal Shipment...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-[#FCE8A8]" />
                  Track Order Status
                </>
              )}
            </button>
          </form>

          {/* Quick Click-to-Track Section */}
          <div className="relative z-10 pt-3 border-t border-[#E6C574]/45 space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#720156] block">
              {userOrders.length > 0 ? 'Your Recent Orders (Click to track):' : 'Sample Orders (Click to preview live tracking):'}
            </span>
            <div className="flex flex-wrap gap-2">
              {userOrders.length > 0
                ? userOrders.slice(0, 4).map((uo) => (
                    <button
                      key={uo._id}
                      type="button"
                      onClick={() => {
                        setOrderId(uo.orderNumber || uo._id);
                        performTrack(uo.orderNumber || uo._id);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065] text-xs font-bold transition-all cursor-pointer"
                    >
                      #{uo.orderNumber} ({uo.orderStatus})
                    </button>
                  ))
                : [
                    { num: 'ORD-20260929-9377', status: 'Confirmed' },
                    { num: 'ORD-20260929-9218', status: 'Confirmed' },
                    { num: 'ORD-20260929-1974', status: 'Confirmed' },
                  ].map((sample) => (
                    <button
                      key={sample.num}
                      type="button"
                      onClick={() => {
                        setOrderId(sample.num);
                        performTrack(sample.num);
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065] text-xs font-bold transition-all inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-[#FCE8A8]" />
                      #{sample.num} ({sample.status})
                    </button>
                  ))}
            </div>
          </div>

          <div className="relative z-10 text-center pt-2 border-t border-[#E6C574]/45 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#4A3243]">
            <span>Where is my Order ID? Check your confirmation SMS or email invoice.</span>
            <Link href="/account/orders" className="text-[#720156] font-extrabold hover:underline">
              View All Account Orders →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. ERROR MESSAGE */}
      {error && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="p-5 rounded-2xl bg-white border-[1.5px] border-[#E2BF71] text-[#2B1726] text-xs flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-[#720156] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-[#4A0D3F]">Unable to Locate Order</p>
              <p className="leading-relaxed text-[#4A3243]">{error}</p>
              <p className="text-[11px] text-[#5B4454] pt-1">
                Need help? Contact our atelier concierge via{' '}
                <a
                  href="https://wa.me/916383163609"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#720156] font-bold hover:underline"
                >
                  WhatsApp Concierge (6383163609 | 7871207631)
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 4. TRACKING RESULTS (If Found) */}
      {order && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-royal-fade-up">
          <div className="relative bg-white rounded-[24px] p-6 sm:p-8 border-[1.5px] border-[#E2BF71] shadow-lg space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E6C574]/50 pb-6">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#720156] block">
                  ORDER PARTICULARS
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#4A0D3F] mt-0.5">
                  Order #{order.orderNumber || order._id.slice(-8).toUpperCase()}
                </h3>
                <p className="text-xs text-[#5B4454] mt-1">
                  Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065]">
                  {order.orderStatus}
                </span>
                <span className="text-base font-serif font-extrabold text-[#4A0D3F]">
                  {formatCurrency(order.total || order.totalAmount || 0)}
                </span>
              </div>
            </div>

            {/* Stepper Progression */}
            <div className="py-4">
              <div className="relative">
                <div className="hidden sm:block absolute top-5 left-8 right-8 h-1 bg-[#F2E5C7]">
                  <div
                    className="h-full bg-gradient-to-r from-[#720156] to-[#D69F35] transition-all duration-700"
                    style={{
                      width: `${(currentStep / (TRACKING_STEPS.length - 1)) * 100}%`,
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 sm:gap-2">
                  {TRACKING_STEPS.map((step, idx) => {
                    const isCompleted = idx <= currentStep;
                    const isCurrent = idx === currentStep;
                    return (
                      <div
                        key={step.key}
                        className="flex sm:flex-col items-center sm:items-center gap-3 sm:gap-2 text-left sm:text-center relative z-10"
                      >
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md shrink-0 ${
                            isCompleted
                              ? 'bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border-2 border-[#E7C065]'
                              : 'bg-white text-[#8C7082] border-2 border-[#DFBE76]'
                          } ${isCurrent ? 'ring-4 ring-[#E7C065]/35 scale-110' : ''}`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-5 h-5 text-[#FCE8A8]" />
                          ) : (
                            idx + 1
                          )}
                        </div>

                        <div>
                          <p
                            className={`text-xs font-serif font-bold ${
                              isCompleted ? 'text-[#4A0D3F]' : 'text-[#8C7082]'
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="text-[10px] text-[#5B4454] font-light leading-tight mt-0.5">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Items in this Order */}
            {order.items && order.items.length > 0 && (
              <div className="border-t border-[#E6C574]/45 pt-6 space-y-4">
                <h4 className="font-serif font-bold text-sm text-[#4A0D3F] uppercase tracking-wider">
                  Garments in this Consignment ({order.items.length})
                </h4>
                <div className="divide-y divide-[#E6C574]/35">
                  {order.items.map((item, i) => (
                    <div key={i} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-16 rounded-xl bg-[#4A0D3F] overflow-hidden shrink-0 border border-[#E7C065]">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <Package className="w-6 h-6 text-[#FCE8A8] m-auto mt-5" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-serif font-bold text-[#4A0D3F]">{item.name}</p>
                          <p className="text-[11px] text-[#5B4454]">
                            Qty: {item.quantity} × {formatCurrency(item.price)}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-serif font-extrabold text-[#4A0D3F]">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Delivery Destination */}
            {order.shippingAddress && (
              <div className="border-t border-[#E6C574]/45 pt-4 flex items-start gap-3 text-xs text-[#4A3243]">
                <MapPin className="w-4 h-4 text-[#720156] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#4A0D3F]">Delivery Destination: </strong>
                  {order.shippingAddress.fullName}, {order.shippingAddress.addressLine1},{' '}
                  {order.shippingAddress.city}, {order.shippingAddress.state} –{' '}
                  {order.shippingAddress.postalCode}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. LIVE SUPPORT CALLOUT */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-20 lg:pb-24">
        <div className="p-8 rounded-[24px] bg-gradient-to-r from-[#4D013A] via-[#680651] to-[#3B012C] text-white border-[1.5px] border-[#E7C065] shadow-[0_20px_50px_rgba(74,2,56,0.28)] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h4 className="font-serif text-xl font-bold text-[#FCE8A8]">
              Need Urgent Courier Support?
            </h4>
            <p className="text-xs sm:text-sm text-[#EFE1BD] font-light max-w-md leading-relaxed">
              If your parcel has been in transit longer than expected, message our dispatch manager at <strong className="text-white">6383163609 | 7871207631</strong> with your Order ID.
            </p>
          </div>
          <a
            href="https://wa.me/916383163609"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-gradient-to-b from-[#FCE69B] via-[#E2AE42] to-[#BE851E] text-[#2B0021] border border-[#FFF4C4] text-xs font-extrabold uppercase tracking-wider shrink-0 transition-all shadow-md inline-flex items-center gap-2 hover:brightness-105"
          >
            WhatsApp Support <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto py-20 text-center text-[#5C4934]">Loading tracking portal...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
