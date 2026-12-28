'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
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
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Check,
  Images,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  STITCHING_SERVICES_CONFIG,
  STITCHING_MENU_GROUPS,
  getStitchingServiceBySlug,
} from '../../../data/stitchingServicesData';
import { InnerPageBanner } from '../../../components/layout/InnerPageBanner';

export default function IndividualStitchingServicePage() {
  const params = useParams();
  const router = useRouter();
  const rawSlug = typeof params?.slug === 'string' ? params.slug : '';

  const serviceConfig =
    getStitchingServiceBySlug(rawSlug) || STITCHING_SERVICES_CONFIG[0];

  // Hero 4-Slide Lookbook State (for this specific service)
  const slides = serviceConfig.lookbookSlides;
  const [slideIdx, setSlideIdx] = useState(0);
  const [prevSlideIdx, setPrevSlideIdx] = useState<number | null>(null);
  const [animTick, setAnimTick] = useState(0);
  const [isHeroHovered, setIsHeroHovered] = useState(false);

  // Reset form & selected service whenever user navigates to a different service page
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(serviceConfig.slug);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    pickupCity: 'Thoothukudi',
    neededByDate: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [galleryItems, setGalleryItems] = useState<
    Array<{ _id: string; modelName: string; imageUrl: string; galleryImages?: string[] }>
  >([]);
  const [isGalleryLoading, setIsGalleryLoading] = useState(false);
  const [selectedModelName, setSelectedModelName] = useState<string>('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [lightboxAngleIdx, setLightboxAngleIdx] = useState<number>(0);

  const getItemImages = (item: { imageUrl: string; galleryImages?: string[] }): string[] => {
    if (Array.isArray(item.galleryImages) && item.galleryImages.length > 0) {
      return item.galleryImages.filter(Boolean);
    }
    return item.imageUrl ? [item.imageUrl] : [];
  };

  const selectedService =
    getStitchingServiceBySlug(selectedServiceSlug) || serviceConfig;

  useEffect(() => {
    setSlideIdx(0);
    setPrevSlideIdx(null);
    setSelectedServiceSlug(serviceConfig.slug);
    setSelectedModelName('');
    setLightboxIdx(null);
  }, [serviceConfig]);

  useEffect(() => {
    let cancelled = false;
    const fetchServiceGallery = async () => {
      try {
        setIsGalleryLoading(true);
        const apiUrl =
          process.env.NEXT_PUBLIC_API_URL ||
          'https://api.nalmarafashion.com/api';
        const res = await fetch(
          `${apiUrl}/stitching/gallery?serviceSlug=${encodeURIComponent(serviceConfig.slug)}`
        );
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

    fetchServiceGallery();
    return () => {
      cancelled = true;
    };
  }, [serviceConfig.slug]);

  // Clear outgoing 3D arc-out slide after animation
  useEffect(() => {
    if (prevSlideIdx === null) return;
    const t = setTimeout(() => setPrevSlideIdx(null), 1080);
    return () => clearTimeout(t);
  }, [prevSlideIdx, animTick]);

  // Auto-advance the 4 lookbook slides for this service
  useEffect(() => {
    if (isHeroHovered || slides.length <= 1) return;
    const interval = setInterval(() => {
      setSlideIdx((curr) => {
        const next = (curr + 1) % slides.length;
        setPrevSlideIdx(curr);
        setAnimTick((tk) => tk + 1);
        return next;
      });
    }, 5600);
    return () => clearInterval(interval);
  }, [isHeroHovered, slides.length]);

  const goToLookbookSlide = (targetIdx: number) => {
    const normalized = ((targetIdx % slides.length) + slides.length) % slides.length;
    if (normalized !== slideIdx) {
      setPrevSlideIdx(slideIdx);
      setSlideIdx(normalized);
      setAnimTick((tk) => tk + 1);
    }
  };

  const activeSlide = slides[slideIdx] || slides[0];
  const displayGallery = galleryItems;

  const handleSelectGalleryModel = (modelName: string, idx: number) => {
    setSelectedModelName(modelName);
    if (slides[idx]) {
      goToLookbookSlide(idx);
    }
    setCustomerInfo((prev) => {
      const cleaned = prev.notes
        .replace(/^Reference Model:.*(\r?\n)?/im, '')
        .trim();
      return {
        ...prev,
        notes: cleaned
          ? `Reference Model: ${modelName}\n${cleaned}`
          : `Reference Model: ${modelName}`,
      };
    });
    setLightboxIdx(null);
    toast.success(`Selected model: ${modelName}`);
    const el = document.getElementById('custom-stitching-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeLightboxItem =
    lightboxIdx !== null ? displayGallery[lightboxIdx] || null : null;
  const activeLightboxImages = activeLightboxItem ? getItemImages(activeLightboxItem) : [];

  useEffect(() => {
    if (lightboxIdx === null || activeLightboxImages.length === 0) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight' && activeLightboxImages.length > 1) {
        setLightboxAngleIdx((curr) => (curr + 1) % activeLightboxImages.length);
      } else if (e.key === 'ArrowLeft' && activeLightboxImages.length > 1) {
        setLightboxAngleIdx(
          (curr) => (curr - 1 + activeLightboxImages.length) % activeLightboxImages.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, activeLightboxImages.length]);

  const galleryGridClass =
    displayGallery.length === 1
      ? 'max-w-md mx-auto grid-cols-1'
      : displayGallery.length === 2
        ? 'max-w-3xl mx-auto grid-cols-2'
        : displayGallery.length === 3
          ? 'max-w-[1140px] mx-auto grid-cols-2 sm:grid-cols-3'
          : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4';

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
          styleName: selectedModelName || activeSlide.name,
          neededByDate: customerInfo.neededByDate || undefined,
          specialInstructions: [
            selectedModelName ? `Model: ${selectedModelName}` : '',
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
        toast.success(
          `Your ${selectedService.name} booking details have been submitted!`
        );
      }
      setCustomerInfo((prev) => ({
        ...prev,
        name: '',
        phone: '',
        neededByDate: '',
        notes: '',
      }));
      setSelectedModelName('');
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
      {/* 00. DEDICATED STITCHING SERVICE ROUTE BAR (SAME-GROUP SUB-PAGES)    */}
      {/* =================================================================== */}
      <div className="bg-gradient-to-r from-[#4A0238] via-[#66044E] to-[#3D0231] border-b border-[#E7C065]/65 py-2.5 px-4 sm:px-8">
        <div className="max-w-[1380px] mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#EFE1BD]/90">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#E7C065]/60">/</span>
            <Link
              href="/stitching-services"
              className="hover:text-white transition-colors"
            >
              Stitching Services
            </Link>
            <span className="text-[#E7C065]/60">/</span>
            <Link
              href={`/stitching-services?group=${serviceConfig.groupId}`}
              className="hidden sm:inline hover:text-white transition-colors"
            >
              {serviceConfig.groupTitle}
            </Link>
            <span className="hidden sm:inline text-[#E7C065]/60">/</span>
            <span className="font-bold text-[#FFF4C2]">{serviceConfig.shortName}</span>
          </div>

          {/* Separate Sub-Page Quick Links for this Group */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            {STITCHING_SERVICES_CONFIG.filter(
              (item) => item.groupId === serviceConfig.groupId
            ).map((item) => {
              const isCurrentPage = item.slug === serviceConfig.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/stitching-services/${item.slug}`}
                  className={`px-3 py-1 rounded-full text-[10.5px] font-serif font-bold whitespace-nowrap transition-all border ${
                    isCurrentPage
                      ? 'bg-gradient-to-r from-[#FFF4C2] via-[#EFE1BD] to-[#D6B676] text-[#4D013A] border-[#FFFFFF] shadow-sm'
                      : 'bg-[#720156]/80 text-[#EFE1BD]/85 border-[#D6B676]/40 hover:border-[#EFE1BD] hover:text-white'
                  }`}
                >
                  {item.shortName}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 01. ROYAL 450PX HERO BANNER */}
      <InnerPageBanner
        title={serviceConfig.titleLine1}
        titleHighlight={serviceConfig.titleLine2}
        badge={`STITCHING SERVICES • ${serviceConfig.shortTag}`}
        image="/images/nalmara/ref/stitching_banner_full.jpg"
        subtitle={serviceConfig.description}
        breadcrumb={[
          { label: 'Stitching Services', href: '/stitching-services' },
          { label: serviceConfig.name },
        ]}
      />

      {/* =================================================================== */}
      {/* 02. BOUTIQUE PHOTO GALLERY SECTION (FULL-BLEED + LIGHTBOX)          */}
      {/* =================================================================== */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-16">
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
          <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#720156] via-[#5B0E3D] to-[#720156] border border-[#EFE1BD] text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#EFE1BD] mb-2">
            <Sparkles className="w-3 h-3" />
            <span>{serviceConfig.name.toUpperCase()} GALLERY</span>
          </span>
          <h2 className="font-serif text-[22px] sm:text-4xl font-bold text-[#4A0D3F]">
            {serviceConfig.shortName} Design Gallery
          </h2>
          <p className="text-xs sm:text-sm text-[#5B4152] mt-1">
            Tap any photo to view full-screen or select a model for your custom tailoring order
          </p>
        </div>

        {isGalleryLoading && galleryItems.length === 0 ? (
          <div className="max-w-[1140px] mx-auto grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] rounded-[22px] bg-[#FAF3E6] border-[1.5px] border-[#E2BF71]/60 overflow-hidden animate-pulse"
              />
            ))}
          </div>
        ) : displayGallery.length === 0 ? (
          <div className="max-w-lg mx-auto rounded-[24px] bg-white/90 border-[1.5px] border-[#E2BF71] p-8 sm:p-10 text-center space-y-3 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF3E6] border border-[#E2BF71] flex items-center justify-center mx-auto text-[#720156]">
              <Scissors className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#4A0D3F]">
              No Gallery Photos Uploaded Yet
            </h3>
            <p className="text-xs sm:text-sm text-[#5B4152] leading-relaxed">
              Photos added in Stitching Gallery for <strong>{serviceConfig.name}</strong> will show here automatically. You can book your custom tailoring request directly below.
            </p>
          </div>
        ) : (
          <div className={`grid gap-4 sm:gap-6 ${galleryGridClass}`}>
            {displayGallery.map((item, idx) => {
              const isSelected = selectedModelName === item.modelName;
              const itemImgs = getItemImages(item);
              const coverImg = itemImgs[0] || item.imageUrl;
              return (
                <div
                  key={item._id || `${item.modelName}-${idx}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setLightboxIdx(idx);
                    setLightboxAngleIdx(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIdx(idx);
                      setLightboxAngleIdx(0);
                    }
                  }}
                  aria-label={`View ${item.modelName} in gallery`}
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

                  {/* Delicate Inner Golden Hairline Frame */}
                  <div className="absolute inset-2.5 rounded-[14px] border border-[#FCE8A8]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Top Badges */}
                  {isSelected ? (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#720156] to-[#4A0238] border border-[#E7C065] text-[10px] font-bold uppercase tracking-wider text-[#FCE8A8] shadow-md">
                      <Check className="w-3 h-3" />
                      <span>Selected</span>
                    </span>
                  ) : null}

                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {itemImgs.length > 1 && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#24011A]/80 backdrop-blur-md border border-[#E7C065]/65 text-[10px] font-bold text-[#FCE8A8] shadow-md">
                        <Images className="w-3 h-3" />
                        <span>{itemImgs.length}</span>
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-full bg-[#24011A]/60 backdrop-blur-md border border-[#E7C065]/55 text-[#FCE8A8] flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#720156] transition-all shadow-md"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Bottom Editorial Gradient + Model Name + Quick Select Pill */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A0013]/95 via-[#2A0120]/55 to-transparent pt-16 pb-4 px-4 sm:px-5 flex flex-col justify-end">
                    <div className="w-8 group-hover:w-14 h-[1.5px] bg-gradient-to-r from-[#FCE8A8] to-[#C8942D] transition-all duration-500 mb-2" />
                    <div className="flex items-end justify-between gap-2.5">
                      <h3 className="font-serif font-bold text-sm sm:text-lg text-[#FFF9EC] leading-snug line-clamp-2 drop-shadow-sm">
                        {item.modelName}
                      </h3>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectGalleryModel(item.modelName, idx);
                        }}
                        className={`shrink-0 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10.5px] font-serif font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#E7C065] text-[#3A012C] border-[#FFF3C4]'
                            : 'bg-white/15 hover:bg-[#E7C065] text-[#FCE8A8] hover:text-[#3A012C] border-[#E7C065]/65 backdrop-blur-xs opacity-100 sm:opacity-0 sm:group-hover:opacity-100'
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

      {/* =================================================================== */}
      {/* 03. COUTURE ATELIER SPLIT BOOKING FORM                              */}
      {/* =================================================================== */}
      <section
        id="custom-stitching-booking"
        className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10 pb-16 sm:pb-24"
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
                <div className="space-y-2.5">
                  <div className="rounded-2xl bg-white/[0.07] border border-[#E7C065]/35 p-3.5 backdrop-blur-xs flex items-center gap-3.5">
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#E7C065]/70 bg-[#2E0123] shrink-0 flex items-center justify-center">
                      {galleryItems[0]?.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={
                            galleryItems.find((g) => g.modelName === selectedModelName)?.imageUrl ||
                            galleryItems[0].imageUrl
                          }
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

                  {selectedModelName ? (
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7C065]/15 border border-[#E7C065]/60 text-[11px] font-semibold text-[#FCE8A8] max-w-full">
                      <Sparkles className="w-3 h-3 shrink-0 text-[#E7C065]" />
                      <span className="truncate">Selected Model: {selectedModelName}</span>
                      <button
                        type="button"
                        onClick={() => setSelectedModelName('')}
                        aria-label="Clear selected model"
                        className="ml-0.5 p-0.5 rounded-full hover:bg-white/15 text-[#FCE8A8] transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* 3 Boutique Craft Promises */}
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
                  Fill in your details below to reserve your custom tailoring slot at our Thoothukudi atelier.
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

                {/* Row 3: Service Type (Auto-Selected from Current Page) */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#720156] mb-1.5">
                    Service Type *
                  </label>
                  <div className="relative group">
                    <Scissors className="w-4 h-4 text-[#9A7228] group-focus-within:text-[#720156] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      required
                      value={selectedServiceSlug}
                      onChange={(e) => setSelectedServiceSlug(e.target.value)}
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

      {/* =================================================================== */}
      {/* 04. EXPLORE OTHER DEDICATED STITCHING SERVICE PAGES                 */}
      {/* =================================================================== */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pb-24 lg:pb-32">
        <div className="border-t border-[#D6B676]/45 pt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8C5818]">
                EXPLORE SEPARATE TAILORING PAGES
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#4D013A]">
                Other Bespoke Stitching Services
              </h3>
            </div>
            <Link
              href="/stitching-services"
              className="inline-flex items-center gap-1.5 text-xs font-serif font-bold text-[#720156] hover:text-[#9E1946]"
            >
              <span>View All Stitching Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              ...STITCHING_SERVICES_CONFIG.filter(
                (s) => s.groupId === serviceConfig.groupId && s.slug !== serviceConfig.slug
              ),
              ...STITCHING_SERVICES_CONFIG.filter(
                (s) => s.groupId !== serviceConfig.groupId
              ),
            ]
              .slice(0, 5)
              .map(
              (other) => (
                <Link
                  key={other.slug}
                  href={`/stitching-services/${other.slug}`}
                  className="group rounded-2xl p-[2px] bg-gradient-to-b from-[#EFE1BD] via-[#D6B676] to-[#8C5818] shadow-md hover:-translate-y-1 transition-all"
                >
                  <div className="h-full rounded-[14px] bg-[#FFFFFF] p-3 flex flex-col justify-between">
                    <div>
                      <div className="h-32 rounded-xl overflow-hidden bg-[#4D013A] mb-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={other.image}
                          alt={other.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <h4 className="font-serif text-sm font-bold text-[#4D013A] group-hover:text-[#9E1946] transition-colors">
                        {other.name}
                      </h4>
                      <p className="text-[10px] text-[#7A542E] mt-0.5">
                        {other.turnaround}
                      </p>
                    </div>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#720156]">
                      <span>Open Page</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 05. FULL-SCREEN BOUTIQUE GALLERY LIGHTBOX MODAL                     */}
      {/* =================================================================== */}
      {lightboxIdx !== null && activeLightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxItem.modelName} full-screen preview`}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[100] bg-[#160011]/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between gap-4 mb-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-[#E7C065]/50 text-xs font-serif font-bold text-[#FCE8A8] shrink-0">
                {String(lightboxAngleIdx + 1).padStart(2, '0')} /{' '}
                {String(activeLightboxImages.length).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#EFE1BD]/90 truncate">
                {serviceConfig.name}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close gallery preview"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#720156] border border-[#E7C065]/60 text-[#FCE8A8] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image & Navigation Arrows (Slides All Angles of Clicked Dress) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl flex items-center justify-center gap-2 sm:gap-5"
          >
            {activeLightboxImages.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setLightboxAngleIdx(
                    (lightboxAngleIdx - 1 + activeLightboxImages.length) %
                      activeLightboxImages.length
                  )
                }
                aria-label="Previous angle"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-[#720156] border border-[#E7C065]/60 text-[#FCE8A8] flex items-center justify-center transition-all cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            ) : null}

            <div className="flex-1 flex justify-center min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeLightboxImages[lightboxAngleIdx] || activeLightboxItem.imageUrl}
                alt={`${activeLightboxItem.modelName} view ${lightboxAngleIdx + 1}`}
                className="max-h-[60vh] sm:max-h-[68vh] max-w-full object-contain rounded-2xl border border-[#E7C065]/60 shadow-[0_28px_70px_rgba(0,0,0,0.65)] bg-[#24011A]"
              />
            </div>

            {activeLightboxImages.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setLightboxAngleIdx((lightboxAngleIdx + 1) % activeLightboxImages.length)
                }
                aria-label="Next angle"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-[#720156] border border-[#E7C065]/60 text-[#FCE8A8] flex items-center justify-center transition-all cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            ) : null}
          </div>

          {/* Bottom Caption & Select Model CTA */}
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
                handleSelectGalleryModel(activeLightboxItem.modelName, lightboxIdx)
              }
              className="royal-btn-shine shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7B0A60] via-[#5B0446] to-[#3A012C] hover:brightness-110 border border-[#E7C065] text-xs font-serif font-bold uppercase tracking-wider text-[#FCE8A8] shadow-lg cursor-pointer transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Select This Model &amp; Book</span>
            </button>
          </div>

          {/* Thumbnail Strip for All Positions of This Dress */}
          {activeLightboxImages.length > 1 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-3 flex items-center gap-2.5 overflow-x-auto max-w-full py-1 px-2 no-scrollbar"
            >
              {activeLightboxImages.map((imgUrl, tIdx) => {
                const isActiveThumb = tIdx === lightboxAngleIdx;
                return (
                  <button
                    key={`${activeLightboxItem._id}-thumb-${tIdx}`}
                    type="button"
                    onClick={() => setLightboxAngleIdx(tIdx)}
                    aria-label={`View angle ${tIdx + 1}`}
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
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

