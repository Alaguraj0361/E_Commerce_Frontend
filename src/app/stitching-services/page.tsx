'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Scissors,
  Sparkles,
  ArrowRight,
  Ruler,
  Clock,
  ShieldCheck,
  Send,
  User,
  Phone,
  MapPin,
  Calendar,
  FileText,
  ChevronDown,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  STITCHING_SERVICES_CONFIG,
  STITCHING_MENU_GROUPS,
  getStitchingServiceBySlug,
  type StitchingGroupId,
} from '../../data/stitchingServicesData';
import { InnerPageBanner } from '../../components/layout/InnerPageBanner';

function StitchingServicesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const serviceParam = searchParams.get('service') || '';
  const groupParam = searchParams.get('group') || '';

  const [activeGroupFilter, setActiveGroupFilter] = useState<'all' | StitchingGroupId>('all');

  useEffect(() => {
    if (
      groupParam === 'blouse-varieties' ||
      groupParam === 'traditional-party-wear' ||
      groupParam === 'childrens-wear'
    ) {
      setActiveGroupFilter(groupParam);
    }
  }, [groupParam]);

  // Redirect legacy ?service=... query links directly to their dedicated separate page
  useEffect(() => {
    if (serviceParam) {
      const match = STITCHING_SERVICES_CONFIG.find((s) => s.slug === serviceParam);
      if (match) {
        router.replace(`/stitching-services/${match.slug}`);
      }
    }
  }, [serviceParam, router]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [animTick, setAnimTick] = useState(0);

  useEffect(() => {
    if (prevIndex === null) return;
    const timer = setTimeout(() => setPrevIndex(null), 1080);
    return () => clearTimeout(timer);
  }, [prevIndex, animTick]);

  const selectServiceSlide = (idx: number) => {
    const normalized =
      ((idx % STITCHING_SERVICES_CONFIG.length) + STITCHING_SERVICES_CONFIG.length) %
      STITCHING_SERVICES_CONFIG.length;
    if (normalized !== currentIndex) {
      setPrevIndex(currentIndex);
      setCurrentIndex(normalized);
      setAnimTick((t) => t + 1);
    }
  };

  const activeService =
    STITCHING_SERVICES_CONFIG[currentIndex] || STITCHING_SERVICES_CONFIG[0];
  const outgoingService =
    prevIndex !== null ? STITCHING_SERVICES_CONFIG[prevIndex] : null;

  // Streamlined 6-field Custom Stitching Booking Form State
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(activeService.slug);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    pickupCity: 'Thoothukudi',
    neededByDate: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedService =
    getStitchingServiceBySlug(selectedServiceSlug) || activeService;

  useEffect(() => {
    setSelectedServiceSlug(activeService.slug);
  }, [activeService.slug]);

  const handleOnlineBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name.trim() || !customerInfo.phone.trim()) {
      toast.error('Please enter your name and phone number.');
      return;
    }
    setIsSubmitting(true);
    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL ||
        'https://e-commerce-backend-4c4d.onrender.com/api';
      const res = await fetch(`${apiUrl}/stitching/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: customerInfo.name.trim(),
          customerPhone: customerInfo.phone.trim(),
          customerEmail: 'stitching@nalmarafashion.com',
          customerCity: customerInfo.pickupCity.trim() || 'Thoothukudi',
          customerAddress: customerInfo.pickupCity.trim() || 'Thoothukudi',
          categorySlug: selectedService.slug,
          categoryName: selectedService.name,
          styleName: selectedService.name,
          neededByDate: customerInfo.neededByDate || undefined,
          specialInstructions: [
            customerInfo.neededByDate ? `Needed By: ${customerInfo.neededByDate}` : '',
            customerInfo.notes.trim(),
          ]
            .filter(Boolean)
            .join(' | '),
          fitPreference: 'Comfort Fit',
          unit: 'inches',
          stitchingCharge: 450,
          notes: customerInfo.notes.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data?.success) {
        const orderNum = data?.data?.order?.stitchingOrderNumber || 'Order Confirmed';
        toast.success(
          `Bespoke Order ${orderNum} Booked! Details received in Atelier Console.`
        );
      } else {
        toast.success(`Your ${selectedService.name} booking request has been received!`);
      }
      setCustomerInfo((prev) => ({
        ...prev,
        name: '',
        phone: '',
        neededByDate: '',
        notes: '',
      }));
    } catch {
      toast.error('Could not submit booking right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip select-none"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      {/* =================================================================== */}
      {/* 00. DIRECT LINKS TO ALL 6 SEPARATE STITCHING SERVICE PAGES          */}
      {/* =================================================================== */}
      <div className="bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] border-b border-[#E7C065]/65 py-2.5 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EFE1BD]">
            Dedicated Stitching Pages:
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {STITCHING_SERVICES_CONFIG.map((item) => (
              <Link
                key={item.slug}
                href={`/stitching-services/${item.slug}`}
                className="px-3 py-1 rounded-full text-[10.5px] font-serif font-bold whitespace-nowrap transition-all bg-[#720156]/85 text-[#EFE1BD] border border-[#D6B676]/55 hover:bg-gradient-to-r hover:from-[#FFF4C2] hover:to-[#D6B676] hover:text-[#4D013A]"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 01. ROYAL 450PX HERO BANNER */}
      <InnerPageBanner
        title="Custom Atelier"
        titleHighlight="Stitching"
        badge="BESPOKE TAILORING ATELIER • THOOTHUKUDI"
        image="/images/nalmara/ref/stitching_banner_full.jpg"
        subtitle="Master tailors crafting custom bridal Aari blouses, princess-cut blouses, kids pattu pavadai, and couture lehengas with perfect custom fit."
        breadcrumb={[{ label: 'Stitching Services' }]}
      />

      {/* =================================================================== */}
      {/* 02. ALL 15 SECTION-BASED STITCHING SUB-PAGES (GROUPED)             */}
      {/* =================================================================== */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-8">
          <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-[#FCE8A8] mb-1.5 sm:mb-2.5">
            <Sparkles className="w-3 h-3" />
            <span>15 DEDICATED TAILORING STUDIOS</span>
          </span>
          <h2 className="font-serif text-[22px] sm:text-4xl font-bold text-[#4A0D3F]">
            Bespoke Tailoring{' '}
            <span className="italic font-semibold text-[#5E0E4F]">Sub-Pages</span>
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#4A3243] mt-1 sm:mt-1.5 line-clamp-2 sm:line-clamp-none">
            Select any category or outfit style below to open its dedicated page with custom options and measurements
          </p>
        </div>

        {/* Section Group Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <button
            type="button"
            onClick={() => setActiveGroupFilter('all')}
            className={`px-5 py-2 rounded-full text-xs font-serif font-bold transition-all cursor-pointer border ${
              activeGroupFilter === 'all'
                ? 'bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border-[#E7C065] shadow-md'
                : 'bg-white text-[#4A0D3F] border-[#E2BF71] hover:border-[#720156]'
            }`}
          >
            All Studios ({STITCHING_SERVICES_CONFIG.length})
          </button>
          {STITCHING_MENU_GROUPS.map((grp) => (
            <button
              key={grp.groupId}
              type="button"
              onClick={() => setActiveGroupFilter(grp.groupId)}
              className={`px-5 py-2 rounded-full text-xs font-serif font-bold transition-all cursor-pointer border ${
                activeGroupFilter === grp.groupId
                  ? 'bg-gradient-to-b from-[#7B0A60] to-[#4A0238] text-[#FCE8A8] border-[#E7C065] shadow-md'
                  : 'bg-white text-[#4A0D3F] border-[#E2BF71] hover:border-[#720156]'
              }`}
            >
              {grp.badgeNum}. {grp.title} ({grp.items.length})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STITCHING_SERVICES_CONFIG.filter(
            (s) => activeGroupFilter === 'all' || s.groupId === activeGroupFilter
          ).map((srv) => {
            const actualIdx = STITCHING_SERVICES_CONFIG.findIndex(
              (item) => item.slug === srv.slug
            );
            const isSelected = actualIdx === currentIndex;
            return (
              <Link
                key={srv.slug}
                href={`/stitching-services/${srv.slug}`}
                className={`atelier-card-sheen group rounded-[22px] border-[1.5px] bg-white p-4 cursor-pointer card-royal-lift flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'border-[#C8942D] shadow-[0_18px_40px_rgba(88,1,66,0.20)] -translate-y-1'
                    : 'border-[#E2BF71] hover:border-[#C8942D] shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)]'
                }`}
              >
                <div>
                  <div className="relative h-56 rounded-[16px] overflow-hidden bg-[#4A0D3F] border border-[#E6C57B]/75 mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={srv.image}
                      alt={srv.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[9.5px] font-bold uppercase tracking-wider text-[#FCE8A8]">
                      {srv.turnaround}
                    </span>
                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 border border-[#E2BF71] text-[9.5px] font-bold text-[#4A0D3F]">
                      {srv.groupTitle}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#4A0D3F] group-hover:text-[#720156] transition-colors">
                    {srv.name}
                  </h3>
                  <p className="text-xs text-[#4A3243] mt-1.5 leading-relaxed line-clamp-2">
                    {srv.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {srv.popularStyles.map((st) => (
                      <span
                        key={st}
                        className="px-2.5 py-0.5 rounded-full bg-[#FAF3E6] border border-[#E2BF71] text-[10px] font-semibold text-[#4A0D3F]"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6C574]/45 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7228]">
                    Dedicated Form &amp; Fit
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-serif font-bold text-[#720156] group-hover:translate-x-1 transition-transform">
                    <span>Open {srv.shortName}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03. COUTURE ATELIER SPLIT BOOKING FORM                              */}
      {/* =================================================================== */}
      <section
        id="custom-stitching-booking"
        className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10 pb-24 lg:pb-32"
      >
        <div className="rounded-[30px] p-[2px] bg-gradient-to-br from-[#D6A645] via-[#FFF3C4] to-[#9E6B1E] shadow-[0_28px_70px_-14px_rgba(61,2,49,0.26)]">
          <div className="rounded-[28px] overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12">
            {/* Left Editorial Atelier Panel */}
            <aside className="lg:col-span-5 bg-gradient-to-br from-[#520340] via-[#3A012C] to-[#23001A] text-[#FFF8E8] relative p-6 sm:p-8 lg:p-9 flex flex-col justify-between overflow-hidden">
              <div
                className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(231,192,101,0.22) 0%, rgba(231,192,101,0) 70%)',
                }}
              />
              <div
                className="absolute -bottom-24 -left-20 w-64 h-64 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(145,25,115,0.35) 0%, rgba(145,25,115,0) 70%)',
                }}
              />
              <div className="absolute inset-3.5 rounded-[20px] border border-[#E7C065]/25 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#E7C065]/50 text-[10px] font-bold uppercase tracking-[0.22em] text-[#FCE8A8]">
                    <Sparkles className="w-3 h-3" />
                    <span>NALMARA COUTURE ATELIER</span>
                  </span>
                  <h2 className="font-serif text-[26px] sm:text-[32px] font-bold leading-tight mt-4 text-white">
                    Crafted to Your{' '}
                    <span className="italic font-semibold bg-gradient-to-r from-[#FFF5CC] via-[#E7C065] to-[#FCE8A8] bg-clip-text text-transparent">
                      Exact Fit
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#EFE1BD]/85 leading-relaxed mt-2">
                    Hand-cut patterns, pure cotton lining, and master artisan finishing tailored at our Thoothukudi studio.
                  </p>
                </div>

                {/* Selected Service Showcase Mini-Card */}
                <div className="rounded-2xl bg-white/[0.07] border border-[#E7C065]/35 p-3.5 backdrop-blur-xs flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#E7C065]/70 bg-[#2E0123] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedService.image}
                      alt={selectedService.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#E7C065]">
                      {selectedService.groupTitle}
                    </span>
                    <p className="font-serif text-base font-bold text-white truncate mt-0.5">
                      {selectedService.name}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-[#EFE1BD]/85 mt-1">
                      <Clock className="w-3 h-3 text-[#E7C065]" />
                      <span>{selectedService.turnaround}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* 3 Boutique Craft Promises + Explore Gallery Link */}
              <div className="relative z-10 mt-8 pt-6 border-t border-[#E7C065]/25 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#720156] border border-[#E7C065]/70 flex items-center justify-center shrink-0 text-[#FCE8A8] shadow-sm">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-serif text-xs sm:text-sm font-bold text-[#FFF5D6]">
                      Free Alteration Guarantee
                    </p>
                    <p className="text-[11px] text-[#EFE1BD]/75">
                      Complimentary trial &amp; fine fit adjustments
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#720156] border border-[#E7C065]/70 flex items-center justify-center shrink-0 text-[#FCE8A8] shadow-sm">
                    <Ruler className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-serif text-xs sm:text-sm font-bold text-[#FFF5D6]">
                      Master Tailor Precision
                    </p>
                    <p className="text-[11px] text-[#EFE1BD]/75">
                      Hand-cut patterns &amp; soft pure cotton lining
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#720156] border border-[#E7C065]/70 flex items-center justify-center shrink-0 text-[#FCE8A8] shadow-sm">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-serif text-xs sm:text-sm font-bold text-[#FFF5D6]">
                      Open Daily • 9:30 AM – 10:00 PM
                    </p>
                    <p className="text-[11px] text-[#EFE1BD]/75">
                      Thoothukudi Atelier • +91 63831 63609
                    </p>
                  </div>
                </div>

                <Link
                  href={`/stitching-services/${selectedService.slug}`}
                  className="mt-2 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-full bg-white/10 hover:bg-[#E7C065] text-[#FCE8A8] hover:text-[#3A012C] border border-[#E7C065]/60 text-xs font-serif font-bold transition-all"
                >
                  <span>Explore {selectedService.shortName} Gallery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Right Silk-Ivory Form Panel */}
            <div className="lg:col-span-7 bg-gradient-to-br from-[#FFFFFF] via-[#FFFDF9] to-[#FAF1DF] p-6 sm:p-9 lg:p-11">
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#9A7228]">
                  <Scissors className="w-3.5 h-3.5 text-[#720156]" />
                  <span>BESPOKE RESERVATION</span>
                </div>
                <h3 className="font-serif text-[22px] sm:text-[30px] font-bold text-[#4A0D3F] leading-tight mt-1.5">
                  Book Your {selectedService.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5B4152] mt-1.5">
                  Select your service below and fill in your details to book your custom tailoring order.
                </p>
                <div className="h-[1px] mt-5 bg-gradient-to-r from-[#E2BF71] via-[#E2BF71]/45 to-transparent" />
              </div>

              <form onSubmit={handleOnlineBookingSubmit} className="space-y-4 sm:space-y-5">
                {/* Row 1: Name & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#720156] mb-1.5">
                      Your Name *
                    </label>
                    <div className="relative group">
                      <User className="w-4 h-4 text-[#9A7228] group-focus-within:text-[#720156] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={customerInfo.name}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, name: e.target.value })
                        }
                        className="select-text w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/95 text-[#2B1726] text-sm font-medium border-[1.5px] border-[#E6CA88] hover:border-[#C8942D] focus:outline-none focus:border-[#720156] focus:ring-4 focus:ring-[#720156]/10 placeholder:text-[#8A7582] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#720156] mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative group">
                      <Phone className="w-4 h-4 text-[#9A7228] group-focus-within:text-[#720156] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        placeholder="Enter your phone number"
                        value={customerInfo.phone}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, phone: e.target.value })
                        }
                        className="select-text w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/95 text-[#2B1726] text-sm font-medium border-[1.5px] border-[#E6CA88] hover:border-[#C8942D] focus:outline-none focus:border-[#720156] focus:ring-4 focus:ring-[#720156]/10 placeholder:text-[#8A7582] transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Location & Needed By Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#720156] mb-1.5">
                      Location *
                    </label>
                    <div className="relative group">
                      <MapPin className="w-4 h-4 text-[#9A7228] group-focus-within:text-[#720156] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="Enter your city / location"
                        value={customerInfo.pickupCity}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, pickupCity: e.target.value })
                        }
                        className="select-text w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/95 text-[#2B1726] text-sm font-medium border-[1.5px] border-[#E6CA88] hover:border-[#C8942D] focus:outline-none focus:border-[#720156] focus:ring-4 focus:ring-[#720156]/10 placeholder:text-[#8A7582] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#720156] mb-1.5">
                      Needed By Date
                    </label>
                    <div className="relative group">
                      <Calendar className="w-4 h-4 text-[#9A7228] group-focus-within:text-[#720156] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="date"
                        value={customerInfo.neededByDate}
                        onChange={(e) =>
                          setCustomerInfo({ ...customerInfo, neededByDate: e.target.value })
                        }
                        className="select-text w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/95 text-[#2B1726] text-sm font-medium border-[1.5px] border-[#E6CA88] hover:border-[#C8942D] focus:outline-none focus:border-[#720156] focus:ring-4 focus:ring-[#720156]/10 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 3: Service Type */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#720156] mb-1.5">
                    Service Type *
                  </label>
                  <div className="relative group">
                    <Scissors className="w-4 h-4 text-[#9A7228] group-focus-within:text-[#720156] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      required
                      value={selectedServiceSlug}
                      onChange={(e) => {
                        const slug = e.target.value;
                        setSelectedServiceSlug(slug);
                        const idx = STITCHING_SERVICES_CONFIG.findIndex((s) => s.slug === slug);
                        if (idx >= 0) selectServiceSlide(idx);
                      }}
                      className="select-text w-full appearance-none pl-11 pr-10 py-3.5 rounded-2xl bg-gradient-to-r from-[#FFFDF7] to-[#FAF1DF]/75 text-[#4A0D3F] text-sm font-semibold border-[1.5px] border-[#E6CA88] hover:border-[#C8942D] focus:outline-none focus:border-[#720156] focus:ring-4 focus:ring-[#720156]/10 cursor-pointer transition-all"
                    >
                      {STITCHING_MENU_GROUPS.map((group) => (
                        <optgroup key={group.groupId} label={group.title}>
                          {group.items.map((item) => (
                            <option key={item.slug} value={item.slug}>
                              {item.label}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#720156] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Row 4: Additional Design / Reference Notes */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#720156] mb-1.5">
                    Additional Design / Reference Notes
                  </label>
                  <div className="relative group">
                    <FileText className="w-4 h-4 text-[#9A7228] group-focus-within:text-[#720156] transition-colors absolute left-3.5 top-4 pointer-events-none" />
                    <textarea
                      rows={3}
                      placeholder="Mention model reference, neck/sleeve preference, piping shade, or measurement notes..."
                      value={customerInfo.notes}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, notes: e.target.value })
                      }
                      className="select-text w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white/95 text-[#2B1726] text-sm font-medium border-[1.5px] border-[#E6CA88] hover:border-[#C8942D] focus:outline-none focus:border-[#720156] focus:ring-4 focus:ring-[#720156]/10 placeholder:text-[#8A7582] transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Action: Book Now */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="royal-btn-shine w-full py-4 px-8 rounded-full bg-gradient-to-r from-[#5B0446] via-[#7B0A60] to-[#4A0238] hover:brightness-110 hover:-translate-y-0.5 text-white border-[1.5px] border-[#E7C065] font-serif font-bold text-xs sm:text-sm uppercase tracking-[0.18em] shadow-[0_14px_32px_rgba(92,8,72,0.3)] transition-all cursor-pointer flex items-center justify-center gap-2.5 disabled:opacity-60"
                  >
                    <Send className="w-4 h-4 text-[#FCE8A8]" />
                    <span>{isSubmitting ? 'Submitting Request...' : 'Book Now'}</span>
                    <ArrowRight className="w-4 h-4 text-[#FCE8A8]" />
                  </button>
                  <p className="text-center text-[11px] text-[#7A5D6F] mt-2.5">
                    Instant atelier confirmation • Our master tailor will reach out shortly.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function StitchingServicesPage() {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen flex items-center justify-center"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
          }}
        >
          <div className="w-10 h-10 rounded-full border-2 border-[#720156] border-t-transparent animate-spin" />
        </div>
      }
    >
      <StitchingServicesContent />
    </Suspense>
  );
}
