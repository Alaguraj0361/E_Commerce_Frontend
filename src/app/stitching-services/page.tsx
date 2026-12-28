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
  ZoomIn,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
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

  // Live Stitching Gallery items from Admin Console (no static fallback images)
  const [galleryItems, setGalleryItems] = useState<
    Array<{
      _id: string;
      serviceSlug: string;
      serviceName: string;
      modelName: string;
      imageUrl: string;
      galleryImages?: string[];
    }>
  >([]);
  const [isGalleryLoading, setIsGalleryLoading] = useState(true);
  const [selectedModelName, setSelectedModelName] = useState('');
  const [selectedModelImage, setSelectedModelImage] = useState('');
  const [activeLightboxItem, setActiveLightboxItem] = useState<{
    _id: string;
    serviceSlug: string;
    serviceName: string;
    modelName: string;
    imageUrl: string;
    galleryImages?: string[];
  } | null>(null);
  const [lightboxSlideIdx, setLightboxSlideIdx] = useState(0);

  const getItemImages = (item: { imageUrl: string; galleryImages?: string[] }): string[] => {
    if (Array.isArray(item.galleryImages) && item.galleryImages.length > 0) {
      return item.galleryImages.filter(Boolean);
    }
    return item.imageUrl ? [item.imageUrl] : [];
  };

  const activeLightboxImages = activeLightboxItem ? getItemImages(activeLightboxItem) : [];

  const openGalleryLightbox = (item: {
    _id: string;
    serviceSlug: string;
    serviceName: string;
    modelName: string;
    imageUrl: string;
    galleryImages?: string[];
  }) => {
    setActiveLightboxItem(item);
    setLightboxSlideIdx(0);
  };

  useEffect(() => {
    let cancelled = false;
    const fetchAllGallery = async () => {
      try {
        setIsGalleryLoading(true);
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL || 'https://api.nalmarafashion.com/api';
        const res = await fetch(`${apiUrl}/stitching/gallery`);
        if (!res.ok) {
          if (!cancelled) setGalleryItems([]);
          return;
        }
        const json = await res.json();
        if (!cancelled && json?.success && Array.isArray(json.data)) {
          setGalleryItems(json.data);
        }
      } catch {
        if (!cancelled) setGalleryItems([]);
      } finally {
        if (!cancelled) setIsGalleryLoading(false);
      }
    };
    fetchAllGallery();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredGalleryItems = galleryItems.filter((item) => {
    if (activeGroupFilter === 'all') return true;
    const srv = getStitchingServiceBySlug(item.serviceSlug);
    return srv?.groupId === activeGroupFilter;
  });

  const handleSelectGalleryModel = (item: {
    serviceSlug: string;
    modelName: string;
    imageUrl: string;
  }) => {
    setSelectedModelName(item.modelName);
    setSelectedModelImage(item.imageUrl);
    const matchedIdx = STITCHING_SERVICES_CONFIG.findIndex(
      (s) => s.slug === item.serviceSlug
    );
    if (matchedIdx >= 0) {
      selectServiceSlide(matchedIdx);
      setSelectedServiceSlug(item.serviceSlug);
    }
    setCustomerInfo((prev) => {
      const cleaned = prev.notes
        .replace(/^Reference Model:.*(\r?\n)?/im, '')
        .trim();
      return {
        ...prev,
        notes: cleaned
          ? `Reference Model: ${item.modelName}\n${cleaned}`
          : `Reference Model: ${item.modelName}`,
      };
    });
    setActiveLightboxItem(null);
    toast.success(`Selected model: ${item.modelName}`);
    const el = document.getElementById('custom-stitching-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!activeLightboxItem || activeLightboxImages.length === 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLightboxItem(null);
      else if (e.key === 'ArrowRight' && activeLightboxImages.length > 1) {
        setLightboxSlideIdx((curr) => (curr + 1) % activeLightboxImages.length);
      } else if (e.key === 'ArrowLeft' && activeLightboxImages.length > 1) {
        setLightboxSlideIdx(
          (curr) => (curr - 1 + activeLightboxImages.length) % activeLightboxImages.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeLightboxItem, activeLightboxImages.length]);

  const selectedServiceGalleryThumb =
    selectedModelImage ||
    galleryItems.find((g) => g.serviceSlug === selectedService.slug)?.imageUrl ||
    '';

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
        'https://api.nalmarafashion.com/api';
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
      {/* 02. LIVE STITCHING GALLERY (ONLY UPLOADED GALLERY PHOTOS)           */}
      {/* =================================================================== */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-8">
          <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-[#FCE8A8] mb-1.5 sm:mb-2.5">
            <Sparkles className="w-3 h-3" />
            <span>LIVE ATELIER STITCHING GALLERY</span>
          </span>
          <h2 className="font-serif text-[22px] sm:text-4xl font-bold text-[#4A0D3F]">
            Bespoke Tailoring{' '}
            <span className="italic font-semibold text-[#5E0E4F]">Gallery</span>
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#4A3243] mt-1 sm:mt-1.5 line-clamp-2 sm:line-clamp-none">
            Browse real stitched designs from our Thoothukudi boutique. Tap any photo to zoom or select for your custom order.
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
            All Designs ({galleryItems.length})
          </button>
          {STITCHING_MENU_GROUPS.map((grp) => {
            const count = galleryItems.filter(
              (item) => getStitchingServiceBySlug(item.serviceSlug)?.groupId === grp.groupId
            ).length;
            return (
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
                {grp.badgeNum}. {grp.title} ({count})
              </button>
            );
          })}
        </div>

        {isGalleryLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] rounded-[22px] bg-[#FAF3E6] border-[1.5px] border-[#E2BF71]/60 animate-pulse"
              />
            ))}
          </div>
        ) : filteredGalleryItems.length === 0 ? (
          <div className="max-w-lg mx-auto rounded-[24px] bg-white/90 border-[1.5px] border-[#E2BF71] p-8 sm:p-10 text-center space-y-3 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF3E6] border border-[#E2BF71] flex items-center justify-center mx-auto text-[#720156]">
              <Scissors className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#4A0D3F]">
              No Stitching Gallery Photos Yet
            </h3>
            <p className="text-xs sm:text-sm text-[#5B4152] leading-relaxed">
              Photos uploaded in Stitching Gallery will appear here automatically. You can still book your custom stitching order directly below.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredGalleryItems.map((item) => {
              const isSelected = selectedModelName === item.modelName;
              const itemImgs = getItemImages(item);
              const coverImg = itemImgs[0] || item.imageUrl;
              return (
                <div
                  key={item._id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openGalleryLightbox(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openGalleryLightbox(item);
                    }
                  }}
                  aria-label={`View ${item.modelName} gallery (${itemImgs.length} photo${itemImgs.length > 1 ? 's' : ''})`}
                  className={`aspect-[3/4] rounded-[22px] overflow-hidden relative group cursor-pointer bg-[#2B0120] transition-all duration-500 ${
                    isSelected
                      ? 'border-2 border-[#720156] ring-2 ring-[#E7C065] shadow-[0_22px_45px_-12px_rgba(114,1,86,0.38)] -translate-y-1'
                      : 'border-[1.5px] border-[#E2BF71]/85 hover:border-[#C8942D] shadow-[0_16px_36px_-10px_rgba(88,52,20,0.22)] hover:-translate-y-1'
                  }`}
                >
                  {/* First Photo as Cover */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverImg}
                    alt={item.modelName}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.08] transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-2.5 rounded-[14px] border border-[#FCE8A8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <span className="absolute top-3 left-3 max-w-[65%] truncate px-2.5 py-1 rounded-full bg-gradient-to-b from-[#7B0A60]/95 to-[#4A0238]/95 border border-[#E7C065] text-[9.5px] font-bold uppercase tracking-wider text-[#FCE8A8] shadow-md">
                    {item.serviceName}
                  </span>

                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {itemImgs.length > 1 && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#24011A]/80 backdrop-blur-md border border-[#E7C065]/65 text-[10px] font-bold text-[#FCE8A8] shadow-md">
                        <Images className="w-3 h-3" />
                        <span>{itemImgs.length}</span>
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full bg-[#24011A]/60 backdrop-blur-md border border-[#E7C065]/55 text-[#FCE8A8] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#720156] transition-all shadow-md"
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0013]/95 via-[#2A0120]/55 to-transparent pt-16 pb-3.5 px-3.5 sm:px-4 flex flex-col justify-end">
                    <div className="w-8 group-hover:w-14 h-[1.5px] bg-gradient-to-r from-[#FCE8A8] to-[#C8942D] transition-all duration-500 mb-1.5" />
                    <div className="flex items-end justify-between gap-2">
                      <h3 className="font-serif font-bold text-xs sm:text-base text-[#FFF9EC] leading-snug line-clamp-2 drop-shadow-sm">
                        {item.modelName}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectGalleryModel({
                            serviceSlug: item.serviceSlug,
                            modelName: item.modelName,
                            imageUrl: coverImg,
                          });
                        }}
                        className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-serif font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#E7C065] text-[#3A012C] border-[#FFF3C4]'
                            : 'bg-white/15 hover:bg-[#E7C065] text-[#FCE8A8] hover:text-[#3A012C] border-[#E7C065]/65 backdrop-blur-xs'
                        }`}
                      >
                        {isSelected ? <Check className="w-3 h-3" /> : null}
                        <span>{isSelected ? 'Selected' : 'Select'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Gallery-Style Slider Lightbox Modal (All Angles of Clicked Dress) */}
      {activeLightboxItem && activeLightboxImages.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxItem.modelName} gallery slider`}
          className="fixed inset-0 z-[100] bg-[#160011]/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveLightboxItem(null)}
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between gap-4 mb-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-[#E7C065]/50 text-xs font-serif font-bold text-[#FCE8A8] shrink-0">
                {String(lightboxSlideIdx + 1).padStart(2, '0')} /{' '}
                {String(activeLightboxImages.length).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#EFE1BD]/90 truncate">
                {activeLightboxItem.serviceName}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveLightboxItem(null)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#720156] text-[#FCE8A8] border border-[#E7C065]/60 flex items-center justify-center cursor-pointer shrink-0"
              aria-label="Close gallery slider"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Main Slide + Prev / Next Slider Arrows */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl flex items-center justify-center gap-2 sm:gap-5"
          >
            {activeLightboxImages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxSlideIdx(
                    (lightboxSlideIdx - 1 + activeLightboxImages.length) %
                      activeLightboxImages.length
                  )
                }
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-[#720156] text-[#FCE8A8] border border-[#E7C065]/60 flex items-center justify-center cursor-pointer shrink-0 transition-all"
                aria-label="Previous angle"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}

            <div className="flex-1 flex justify-center min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeLightboxImages[lightboxSlideIdx] || activeLightboxImages[0]}
                alt={`${activeLightboxItem.modelName} view ${lightboxSlideIdx + 1}`}
                className="max-h-[58vh] sm:max-h-[65vh] max-w-full object-contain rounded-2xl border border-[#E7C065]/60 shadow-[0_28px_70px_rgba(0,0,0,0.65)] bg-[#24011A]"
              />
            </div>

            {activeLightboxImages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxSlideIdx((lightboxSlideIdx + 1) % activeLightboxImages.length)
                }
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-[#720156] text-[#FCE8A8] border border-[#E7C065]/60 flex items-center justify-center cursor-pointer shrink-0 transition-all"
                aria-label="Next angle"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            )}
          </div>

          {/* Caption + Select for Booking */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[#2A0120]/90 border border-[#E7C065]/45"
          >
            <h3 className="font-serif text-base sm:text-xl font-bold text-[#FFF9EC] text-center sm:text-left">
              {activeLightboxItem.modelName}
            </h3>
            <button
              type="button"
              onClick={() =>
                handleSelectGalleryModel({
                  serviceSlug: activeLightboxItem.serviceSlug,
                  modelName: activeLightboxItem.modelName,
                  imageUrl: activeLightboxImages[0] || activeLightboxItem.imageUrl,
                })
              }
              className="royal-btn-shine shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7B0A60] via-[#5B0446] to-[#3A012C] hover:brightness-110 border border-[#E7C065] text-xs font-serif font-bold uppercase tracking-wider text-[#FCE8A8] shadow-lg cursor-pointer transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Select for Booking</span>
            </button>
          </div>

          {/* Clickable Thumbnail Slider Strip for All Positions of This Dress */}
          {activeLightboxImages.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-3 flex items-center gap-2.5 overflow-x-auto max-w-full py-1 px-2 no-scrollbar"
            >
              {activeLightboxImages.map((imgUrl, tIdx) => {
                const isActiveThumb = tIdx === lightboxSlideIdx;
                return (
                  <button
                    key={`${activeLightboxItem._id}-angle-${tIdx}`}
                    type="button"
                    onClick={() => setLightboxSlideIdx(tIdx)}
                    aria-label={`View photo ${tIdx + 1}`}
                    className={`w-12 h-14 sm:w-14 sm:h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                      isActiveThumb
                        ? 'border-[#E7C065] scale-105 ring-2 ring-[#E7C065]/45'
                        : 'border-white/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgUrl}
                      alt={`${activeLightboxItem.modelName} angle ${tIdx + 1}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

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
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#E7C065]/70 bg-[#2E0123] shrink-0 flex items-center justify-center">
                    {selectedServiceGalleryThumb ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={selectedServiceGalleryThumb}
                        alt={selectedModelName || selectedService.name}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <Scissors className="w-6 h-6 text-[#FCE8A8]" />
                    )}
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
