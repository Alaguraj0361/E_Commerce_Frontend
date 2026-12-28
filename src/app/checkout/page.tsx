'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Lock,
  CreditCard,
  Truck,
  ShieldCheck,
  ArrowRight,
  Loader2,
  AlertCircle,
  QrCode,
  Smartphone,
  Banknote,
} from 'lucide-react';
import { api } from '../../lib/api';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import { formatCurrency, resolveMediaUrl } from '../../lib/utils';
import { loadRazorpayScript } from '../../lib/razorpay';
import { RazorpayTestModal } from '../../components/checkout/RazorpayTestModal';
import { LotusIcon, NalmaraEmblem } from '../../components/ui/BrandLogo';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';
import { toast } from 'sonner';

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, appliedCoupon, getSubtotal, getDiscount, getShippingFee, getTax, getTotal, clearCart } =
    useCartStore();
  const { user, isAuthenticated, checkAuth } = useAuthStore();

  const [isLoading, setIsLoading] = useState(false);
  const [guestEmail, setGuestEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState({
    fullName: user ? `${user.firstName} ${user.lastName}` : '',
    phone: user?.phone || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: 'Tamil Nadu',
    postalCode: '',
    country: 'India',
  });

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (user) {
      setGuestEmail((prev) => prev || user.email || '');
      setShippingAddress((prev) => ({
        ...prev,
        fullName: `${user.firstName} ${user.lastName}`,
        phone: user.phone || prev.phone,
      }));
    }
  }, [user]);

  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [razorpaySimulator, setRazorpaySimulator] = useState<{
    isOpen: boolean;
    orderId: string;
    orderNumber: string;
    razorpayOrderId: string;
    amount: number;
    currency: string;
  } | null>(null);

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
          title="Complete Your"
          titleHighlight="Order"
          badge="SAFE & FAST CHECKOUT • THOOTHUKUDI"
          image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
          subtitle="Fast 1–3 day delivery across Tamil Nadu & India directly from our Thoothukudi store."
          breadcrumb={[
            { label: 'Shopping Bag', href: '/cart' },
            { label: 'Checkout' },
          ]}
        />
        <div className="max-w-lg mx-auto px-4 py-14 sm:py-20 pb-24 lg:pb-32">
          <div className="atelier-card-sheen bg-white p-10 rounded-[24px] border-[1.5px] border-[#E2BF71] text-center space-y-4 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
            <NalmaraEmblem className="w-12 h-12 mx-auto" />
            <h2 className="text-2xl font-serif font-bold text-[#4A0D3F]">
              Your Bag is Empty
            </h2>
            <p className="text-xs sm:text-sm text-[#4A3243]">
              Add your favorite sarees and couture ensembles to your bag before proceeding to checkout.
            </p>
            <Link
              href="/shop"
              className="royal-btn-shine inline-block bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white px-7 py-3 rounded-full text-xs font-bold uppercase tracking-[0.18em] shadow-md"
            >
              Explore Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const shippingFee = getShippingFee();
  const tax = getTax();
  const total = getTotal();

  const handleSimulatorSuccess = async () => {
    if (!razorpaySimulator) return;
    try {
      const verifyRes = await api.post('/payments/razorpay/verify-payment', {
        orderId: razorpaySimulator.orderId,
        razorpayOrderId: razorpaySimulator.razorpayOrderId,
        razorpayPaymentId: `pay_test_${Date.now()}`,
        razorpaySignature: 'sig_test_verified',
      });

      if (verifyRes.data?.success) {
        clearCart();
        setRazorpaySimulator(null);
        toast.success('Payment verified! Your order has been placed.');
        router.push(`/checkout/success?order_id=${razorpaySimulator.orderId}&method=upi`);
      }
    } catch {
      toast.error('Payment verification failed. Please try again.');
    }
  };

  const handleSimulatorFailure = (reason?: string) => {
    setRazorpaySimulator(null);
    setIsLoading(false);
    toast.error(reason || 'Payment failed or declined. Your cart items are saved.');
  };

  const handleProcessCheckout = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !shippingAddress.fullName ||
      !shippingAddress.phone ||
      !shippingAddress.addressLine1 ||
      !shippingAddress.city ||
      !shippingAddress.state ||
      !shippingAddress.postalCode
    ) {
      toast.error('Please complete all required shipping address fields');
      return;
    }

    setIsLoading(true);

    try {
      const checkoutItems = items.map((i) => ({
        productId: i.product && typeof i.product === 'object' ? (i.product as any)._id : i.product,
        variantId: i.variantId,
        quantity: i.quantity,
      }));

      const contactEmail = guestEmail.trim() || user?.email || '';
      const shippingPayload = {
        ...shippingAddress,
        ...(contactEmail ? { email: contactEmail } : {}),
      };

      if (paymentMethod === 'cod') {
        const res = await api.post('/payments/cod/create-order', {
          items: checkoutItems,
          shippingAddress: shippingPayload,
          guestEmail: contactEmail || undefined,
          couponCode: appliedCoupon?.code,
        });

        if (res.data?.success && res.data.data) {
          clearCart();
          toast.success('Order placed successfully with Cash on Delivery!');
          router.push(`/checkout/success?order_id=${res.data.data.orderId}&method=cod`);
        }
        return;
      }

      if (paymentMethod === 'razorpay') {
        const res = await api.post('/payments/razorpay/create-order', {
          items: checkoutItems,
          shippingAddress: shippingPayload,
          guestEmail: contactEmail || undefined,
          couponCode: appliedCoupon?.code,
        });

        if (res.data?.success && res.data.data) {
          const { orderId, orderNumber, razorpayOrderId, amount, currency, keyId, customer } =
            res.data.data;

          const isRealKey = Boolean(
            keyId &&
              !keyId.includes('placeholder') &&
              (keyId.startsWith('rzp_test_') || keyId.startsWith('rzp_live_'))
          );

          if (isRealKey) {
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
              toast.error('Payment gateway script failed to load. Please check your internet connection.');
              setIsLoading(false);
              return;
            }

            const options = {
              key: keyId,
              amount,
              currency: currency || 'INR',
              name: 'NALMARA FASHION • Luxury Ethnic Wear',
              description: `Order #${orderNumber}`,
              image: typeof window !== 'undefined' ? `${window.location.origin}/images/nalmara-logo.jpg` : undefined,
              order_id: razorpayOrderId,
              prefill: {
                name: customer?.name || shippingAddress.fullName,
                email: customer?.email || guestEmail.trim() || undefined,
                contact: customer?.phone || shippingAddress.phone,
              },
              theme: {
                color: '#D6B676',
              },
              modal: {
                ondismiss: () => {
                  toast.info('Payment window closed. Your items remain saved in cart.');
                  setIsLoading(false);
                },
              },
              handler: async (response: any) => {
                try {
                  const verifyRes = await api.post('/payments/razorpay/verify-payment', {
                    orderId,
                    razorpayOrderId: response.razorpay_order_id,
                    razorpayPaymentId: response.razorpay_payment_id,
                    razorpaySignature: response.razorpay_signature,
                  });

                  if (verifyRes.data?.success) {
                    clearCart();
                    toast.success('Payment verified! Your order is placed.');
                    router.push(`/checkout/success?order_id=${orderId}&method=upi`);
                  }
                } catch {
                  toast.error('Payment verification failed. Please contact support.');
                  setIsLoading(false);
                }
              },
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.on('payment.failed', (response: any) => {
              toast.error(
                response.error?.description ||
                  response.error?.reason ||
                  'Payment was declined or failed. Please try again.'
              );
              setIsLoading(false);
            });
            rzp.open();
            return;
          }

          if (process.env.NODE_ENV === 'production') {
            toast.error('Online payment gateway is currently unavailable. Please choose Cash on Delivery.');
            setIsLoading(false);
            return;
          }

          setRazorpaySimulator({
            isOpen: true,
            orderId,
            orderNumber,
            razorpayOrderId,
            amount,
            currency: currency || 'INR',
          });
          setIsLoading(false);
        }
        return;
      }
    } catch (error: any) {
      toast.error(error.customMessage || 'Checkout failed. Please review your address and items.');
    } finally {
      setIsLoading(false);
    }
  };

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
        title="Complete Your"
        titleHighlight="Order"
        badge="SAFE & FAST CHECKOUT • THOOTHUKUDI"
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Fast 1–3 day delivery across Tamil Nadu & India directly from our Thoothukudi store."
        breadcrumb={[
          { label: 'Shopping Bag', href: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-10 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Address & Payment Info */}
          <form onSubmit={handleProcessCheckout} className="lg:col-span-7 space-y-7">
            {/* Guest Checkout Notice */}
            {!isAuthenticated && (
              <div className="atelier-card-sheen bg-white border-[1.5px] border-[#E2BF71] p-4 sm:p-5 rounded-[20px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-[0_10px_26px_-8px_rgba(128,88,32,0.12)]">
                <div className="flex items-start sm:items-center gap-3 text-xs text-[#4A0D3F]">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 text-[#C8942D] mt-0.5 sm:mt-0" />
                  <div>
                    <p className="font-bold text-[#4A0D3F]">
                      Guest Checkout Enabled — No Account Needed!
                    </p>
                    <p className="text-[11px] text-[#5B4152] mt-0.5">
                      Complete your order below in seconds, or sign in for saved addresses &amp; order history.
                    </p>
                  </div>
                </div>
                <Link
                  href="/login?redirect=/checkout"
                  className="royal-btn-shine self-start sm:self-auto text-[11px] font-bold text-white bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] px-4 py-2 rounded-full uppercase tracking-wider whitespace-nowrap shrink-0"
                >
                  Sign In (Optional)
                </Link>
              </div>
            )}

            {/* 1. Shipping Address Card */}
            <div className="atelier-card-sheen relative bg-white p-6 sm:p-8 rounded-[24px] border-[1.5px] border-[#E2BF71] space-y-5 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
              <div className="relative z-10 flex items-center gap-3 pb-3 border-b border-[#E6C574]/50">
                <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center text-xs font-extrabold">
                  1
                </div>
                <h2 className="text-lg sm:text-xl font-bold font-serif text-[#4A0D3F]">
                  Delivery Address
                </h2>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-full-name"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Enter recipient full name"
                    value={shippingAddress.fullName}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, fullName: e.target.value })
                    }
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    Mobile Number (+91)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-[#9A7228]">
                      +91
                    </span>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel-national"
                      required
                      placeholder="10-digit mobile number"
                      value={shippingAddress.phone.replace(/^\+91\s*/, '')}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          phone: `+91 ${e.target.value.replace(/[^\d\s]/g, '')}`,
                        })
                      }
                      className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl pl-12 pr-3 py-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-country"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    Country
                  </label>
                  <input
                    id="checkout-country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    required
                    readOnly
                    value="India"
                    className="w-full bg-[#FAF3E6] border border-[#DFBE76]/60 rounded-xl p-3 text-sm font-bold text-[#6B4A60] cursor-not-allowed"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address-1"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    Street Address
                  </label>
                  <input
                    id="checkout-address-1"
                    name="addressLine1"
                    type="text"
                    autoComplete="address-line1"
                    required
                    placeholder="House / Flat No., Street Name, Area"
                    value={shippingAddress.addressLine1}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, addressLine1: e.target.value })
                    }
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 mb-2"
                  />
                  <input
                    id="checkout-address-2"
                    name="addressLine2"
                    aria-label="Apartment, suite, or landmark (optional)"
                    type="text"
                    autoComplete="address-line2"
                    placeholder="Apartment, suite, landmark (optional)"
                    value={shippingAddress.addressLine2}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, addressLine2: e.target.value })
                    }
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    City / Town
                  </label>
                  <input
                    id="checkout-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    placeholder="e.g. Thoothukudi, Chennai, Madurai"
                    value={shippingAddress.city}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, city: e.target.value })
                    }
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-state"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    State / Union Territory
                  </label>
                  <select
                    id="checkout-state"
                    name="state"
                    autoComplete="address-level1"
                    required
                    value={shippingAddress.state}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, state: e.target.value })
                    }
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                  >
                    <option value="">Select State...</option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="checkout-postal-code"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    PIN Code (6 digits)
                  </label>
                  <input
                    id="checkout-postal-code"
                    name="postalCode"
                    type="text"
                    autoComplete="postal-code"
                    required
                    maxLength={6}
                    pattern="[0-9]{6}"
                    placeholder="e.g. 628008"
                    value={shippingAddress.postalCode}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        postalCode: e.target.value.replace(/[^\d]/g, '').slice(0, 6),
                      })
                    }
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35 font-mono font-bold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block font-bold uppercase tracking-wider text-[#6B4A60] mb-1.5"
                  >
                    Email Address <span className="normal-case font-normal text-[#8E7785]">(Optional — for updates)</span>
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter email for order confirmation"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full bg-[#FFFDF8] border border-[#DFBE76]/80 rounded-xl p-3 text-sm text-[#2B1726] focus:outline-none focus:border-[#720156] focus:ring-2 focus:ring-[#DFBE76]/35"
                  />
                </div>
              </div>
            </div>

            {/* 2. Shipping Method Card */}
            <div className="atelier-card-sheen relative bg-white p-6 sm:p-8 rounded-[24px] border-[1.5px] border-[#E2BF71] space-y-4 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
              <div className="flex items-center gap-3 pb-3 border-b border-[#E6C574]/50">
                <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center text-xs font-extrabold">
                  2
                </div>
                <h2 className="text-lg sm:text-xl font-serif font-bold text-[#4A0D3F]">
                  Insured Dispatch Method
                </h2>
              </div>

              <div className="p-4 border-[1.5px] border-[#E2BF71] bg-[#FFFDF8] rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-[#C8942D]" />
                  <div>
                    <h4 className="font-bold text-sm text-[#4A0D3F]">
                      All-India Insured Express Delivery
                    </h4>
                    <p className="text-xs text-[#4A3243]">
                      1–3 business days in Tamil Nadu (3–5 days across India) with real-time tracking
                    </p>
                  </div>
                </div>
                <span className="font-extrabold text-sm text-emerald-700 shrink-0">
                  {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                </span>
              </div>
            </div>

            {/* 3. Payment Method Selection Card */}
            <div className="atelier-card-sheen relative bg-white p-6 sm:p-8 rounded-[24px] border-[1.5px] border-[#E2BF71] space-y-5 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]">
              <div className="flex items-center justify-between pb-3 border-b border-[#E6C574]/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FFF3CC] flex items-center justify-center text-xs font-extrabold">
                    3
                  </div>
                  <h2 className="text-lg sm:text-xl font-serif font-bold text-[#4A0D3F]">
                    Select Payment Method
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#4A0D3F] font-bold bg-[#FAF3E6] px-3 py-1 rounded-full border border-[#E2BF71]">
                  <Lock className="w-3 h-3 text-[#C8942D]" /> 256-Bit SSL
                </div>
              </div>

              <div className="space-y-3">
                {/* Option 1: Razorpay UPI, Cards, NetBanking */}
                <div
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`relative p-5 rounded-2xl border-[1.5px] cursor-pointer transition-all ${
                    paymentMethod === 'razorpay'
                      ? 'border-[#720156] bg-[#FFFDF8] shadow-md ring-2 ring-[#DFBE76]/45'
                      : 'border-[#E2BF71]/60 bg-white hover:border-[#C8942D]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          paymentMethod === 'razorpay'
                            ? 'border-[#E7C065] bg-[#720156]'
                            : 'border-[#C8942D]'
                        }`}
                      >
                        {paymentMethod === 'razorpay' && (
                          <div className="w-2 h-2 rounded-full bg-[#FCE8A8]" />
                        )}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-serif font-bold text-sm text-[#4A0D3F]">
                            UPI &amp; Instant Online Payment
                          </h4>
                          <span className="text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065] px-2.5 py-0.5 rounded-full">
                            ⚡ Instant 0% Fee
                          </span>
                        </div>
                        <p className="text-xs text-[#4A3243] mt-1">
                          Google Pay, PhonePe, Paytm, CRED, any UPI ID, QR Code scan, RuPay/Cards &amp; Net Banking.
                        </p>

                        <div className="flex flex-wrap items-center gap-1.5 mt-3">
                          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF3E6] text-[#4A0D3F] border border-[#E2BF71]/70 flex items-center gap-1">
                            <Smartphone className="w-2.5 h-2.5 text-[#C8942D]" /> GPay / PhonePe / Paytm
                          </span>
                          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF3E6] text-[#4A0D3F] border border-[#E2BF71]/70 flex items-center gap-1">
                            <QrCode className="w-2.5 h-2.5 text-[#C8942D]" /> Scan QR
                          </span>
                          <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#FAF3E6] text-[#4A0D3F] border border-[#E2BF71]/70">
                            Cards &amp; Net Banking
                          </span>
                        </div>
                      </div>
                    </div>
                    <CreditCard className="w-5 h-5 text-[#C8942D] shrink-0" />
                  </div>
                </div>

                {/* Option 2: Cash on Delivery (COD) */}
                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`relative p-5 rounded-2xl border-[1.5px] cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-[#720156] bg-[#FFFDF8] shadow-md ring-2 ring-[#DFBE76]/45'
                      : 'border-[#E2BF71]/60 bg-white hover:border-[#C8942D]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          paymentMethod === 'cod'
                            ? 'border-[#E7C065] bg-[#720156]'
                            : 'border-[#C8942D]'
                        }`}
                      >
                        {paymentMethod === 'cod' && (
                          <div className="w-2 h-2 rounded-full bg-[#FCE8A8]" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif font-bold text-sm text-[#4A0D3F]">
                            Cash on Delivery (COD)
                          </h4>
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FAF3E6] text-[#9A7228] border border-[#E2BF71] px-2 py-0.5 rounded-full">
                            Pay at Doorstep
                          </span>
                        </div>
                        <p className="text-xs text-[#4A3243] mt-1">
                          Pay with cash or scan the courier partner&apos;s UPI QR code upon arrival at your doorstep.
                        </p>
                      </div>
                    </div>
                    <Banknote className="w-5 h-5 text-[#C8942D] shrink-0" />
                  </div>
                </div>
              </div>

              {/* Action Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="royal-btn-shine w-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] hover:brightness-110 text-white py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition-all shadow-[0_12px_28px_-6px_rgba(88,1,66,0.4)] disabled:opacity-50 mt-4 group cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#F6D782]" /> Processing Royal Order...
                  </>
                ) : paymentMethod === 'cod' ? (
                  <>
                    CONFIRM ORDER WITH COD ({formatCurrency(total)}) <ArrowRight className="w-4 h-4 text-[#F6D782] group-hover:translate-x-0.5 transition-transform" />
                  </>
                ) : (
                  <>
                    PAY {formatCurrency(total)} VIA UPI / ONLINE <ArrowRight className="w-4 h-4 text-[#F6D782] group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Right: Order Review Sidebar */}
          <div className="lg:col-span-5">
            <div className="atelier-card-sheen relative bg-white p-6 sm:p-8 rounded-[24px] border-[1.5px] border-[#E2BF71] space-y-6 sticky top-28 shadow-[0_18px_40px_-10px_rgba(128,88,32,0.16)]">
              <div className="relative z-10 flex items-center justify-between pb-3 border-b border-[#E6C574]/50">
                <h2 className="text-lg font-serif font-bold text-[#4A0D3F]">
                  Order Summary ({items.reduce((acc, i) => acc + i.quantity, 0)})
                </h2>
                <LotusIcon className="w-5 h-4 text-[#C8942D]" />
              </div>

              {/* Item Thumbnails */}
              <div className="relative z-10 space-y-4 max-h-80 overflow-y-auto divide-y divide-[#E6C574]/35 pr-1">
                {items.map((item) => {
                  const imgSrc = resolveMediaUrl(item.image, '/images/nalmara/hd/cat_sarees_hd.jpg');
                  return (
                    <div key={item._id || item.sku} className="pt-4 first:pt-0 flex items-center gap-4">
                      <div className="relative w-14 h-20 rounded-xl overflow-hidden bg-[#4A0D3F] border border-[#E2BF71] flex-shrink-0">
                        <Image
                          src={imgSrc}
                          alt={item.name}
                          fill
                          unoptimized
                          className="object-cover object-top"
                        />
                        <span className="absolute top-1 right-1 bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border border-[#E7C065] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-extrabold">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif font-bold text-xs text-[#4A0D3F] truncate">
                          {item.name}
                        </h4>
                        {item.attributes && (
                          <p className="text-[11px] text-[#4A3243] truncate">
                            {Object.entries(item.attributes)
                              .filter(([k]) => k !== 'colorHex')
                              .map(([, v]) => v)
                              .join(' • ')}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-serif font-extrabold text-[#4A0D3F]">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Pricing Summary */}
              <div className="relative z-10 space-y-2.5 pt-4 border-t border-[#E6C574]/45 text-xs">
                <div className="flex justify-between text-[#4A3243]">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#2B1726]">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span>-{formatCurrency(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#4A3243]">
                  <span>Insured Shipping</span>
                  <span className="font-bold text-emerald-700">
                    {shippingFee === 0 ? 'FREE' : formatCurrency(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-[#4A3243]">
                  <span>GST (5% Integrated Tax)</span>
                  <span className="font-bold text-[#2B1726]">
                    {formatCurrency(tax)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-serif font-extrabold text-[#4A0D3F] pt-3 border-t border-[#E6C574]/50">
                  <span>Grand Total</span>
                  <span className="text-[#720156]">{formatCurrency(total)}</span>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-[11px] text-[#6B4A60] font-medium pt-2">
                <ShieldCheck className="w-4 h-4 text-[#C8942D] flex-shrink-0" />
                <span>100% quality-checked ensembles packed with care at our Thoothukudi boutique.</span>
              </div>
            </div>
          </div>
        </div>

        {razorpaySimulator && (
          <RazorpayTestModal
            isOpen={razorpaySimulator.isOpen}
            orderNumber={razorpaySimulator.orderNumber}
            amount={razorpaySimulator.amount}
            currency={razorpaySimulator.currency}
            onSuccess={handleSimulatorSuccess}
            onFailure={handleSimulatorFailure}
            onClose={() => {
              setRazorpaySimulator(null);
              setIsLoading(false);
              toast.info('Payment window closed. Your items remain saved in cart.');
            }}
          />
        )}
      </div>
    </div>
  );
}
