'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Star,
  ExternalLink,
  MessageCircle,
  ArrowRight,
  MapPin,
  Loader2,
} from 'lucide-react';
import { InnerPageBanner } from '@/components/layout/InnerPageBanner';
import type { GoogleReviewItem } from '@/app/api/google-reviews/route';

const FALLBACK_REVIEW_AVATARS = [
  '/images/nalmara/hd/avatar_vidhya_hd.jpg',
  '/images/nalmara/hd/avatar_kalai_hd.jpg',
  '/images/nalmara/hd/avatar_priya_hd.jpg',
];

const DEFAULT_GOOGLE_REVIEW_URL = 'https://g.page/r/CTOKP0LCfhhDEAE/review';

const INITIAL_GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'serp-vidhya-b',
    authorName: 'Vidhya B',
    authorBadge: 'Local Guide • 4 reviews',
    avatar: FALLBACK_REVIEW_AVATARS[0],
    rating: 5,
    relativeTime: '3 weeks ago',
    comment:
      "Thank you, Nalmara, for this beautiful saree! ❤️ I really loved it. The colour shade is exactly what I expected, and I'm so happy that I received the same colour I had in mind. The quality is really good and totally worth the price. The packaging was neat, and the delivery was also on time. Truly satisfied with the overall experience! 😊✨",
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
  {
    id: 'serp-ranjini-priya',
    authorName: 'Ranjini priya',
    authorBadge: 'Local Guide • 2 reviews',
    avatar: FALLBACK_REVIEW_AVATARS[2],
    rating: 5,
    relativeTime: 'a month ago',
    comment:
      'I had a wonderful shopping experience with Nalmara Fashion! ❤️ I purchased a saree for my mom, and the product was absolutely beautiful. The design was lovely, the quality was excellent, and the price was very reasonable. The saree was exactly what I expected, and the delivery was quick and right on time as promised. Highly recommended! 💖✨',
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
  {
    id: 'serp-kalai-selvi',
    authorName: 'Kalai Selvi',
    authorBadge: 'Verified Google Reviewer',
    avatar: FALLBACK_REVIEW_AVATARS[1],
    rating: 5,
    relativeTime: '3 weeks ago',
    comment:
      'Recently I came across Nalmara Fashion on Instagram and saw their kurti and saree collections. I ordered a kurti and the experience was beyond expectations! The material, lining, and custom stitching were tailored perfectly to my size. The fabric quality is really good and the fitting & finishing are just perfect 😍💜. Packed beautifully and shipped so quickly!',
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
  {
    id: 'serp-jayashree-s',
    authorName: 'Jayashree S',
    authorBadge: 'Local Guide • 3 reviews',
    avatar: FALLBACK_REVIEW_AVATARS[0],
    rating: 5,
    relativeTime: '3 weeks ago',
    comment:
      'Love the collection at Nalmara Fashion! Great quality, beautiful styles, and wonderful customer service. Highly recommended!',
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
  {
    id: 'serp-brindha-selvi',
    authorName: 'brindha selvi',
    authorBadge: 'Local Guide • 2 reviews',
    avatar: FALLBACK_REVIEW_AVATARS[1],
    rating: 5,
    relativeTime: '3 weeks ago',
    comment:
      "Fabric is soft, color doesn't bleed, border is neat, falls nicely when draped and delivery was on time. Value for money. Thank you! Nalmara Fashion :)",
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
  {
    id: 'serp-surya-k',
    authorName: 'Surya K',
    authorBadge: 'Local Guide • 3 reviews',
    avatar: FALLBACK_REVIEW_AVATARS[2],
    rating: 5,
    relativeTime: '3 weeks ago',
    comment:
      'I purchased this saree from Nalmara Fashion for my family. The quality is really good, and the design is elegant. The saree looks elegant and is worth the price. My family is happy with the purchase. Thank you, Nalmara Fashion! ❤️',
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
  {
    id: 'serp-muthumeena-s',
    authorName: 'Muthumeena selvaraj',
    authorBadge: 'Local Guide • 2 reviews',
    avatar: FALLBACK_REVIEW_AVATARS[0],
    rating: 5,
    relativeTime: 'a month ago',
    comment:
      "Very nice ....I didn't expect this much..the product quality was superb 👌🏻. Timely delivery and beautiful fabrics!",
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
  {
    id: 'serp-amritha-jk',
    authorName: 'AMRITHA JK',
    authorBadge: 'Local Guide • 2 reviews',
    avatar: FALLBACK_REVIEW_AVATARS[1],
    rating: 5,
    relativeTime: '3 weeks ago',
    comment:
      'Lovely collections with vibrant colours and authentic loom quality. Excellent customer support on WhatsApp!',
    reviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google',
  },
];

function GoogleColorBadge() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<GoogleReviewItem[]>(INITIAL_GOOGLE_REVIEWS);
  const [isLoading, setIsLoading] = useState(true);
  const [meta, setMeta] = useState({
    businessName: 'NALMARA FASHION',
    address: 'Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, 628008, Tamil Nadu, India',
    overallRating: 5.0,
    totalReviews: 9,
    googleMapsUrl: DEFAULT_GOOGLE_REVIEW_URL,
    googleReviewUrl: DEFAULT_GOOGLE_REVIEW_URL,
    source: 'google_business_profile_verified',
  });

  useEffect(() => {
    let isMounted = true;

    const loadGoogleReviews = async () => {
      try {
        const res = await fetch('/api/google-reviews', { cache: 'no-store' });
        const data = await res.json();
        if (isMounted && Array.isArray(data?.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
          setMeta({
            businessName: data.businessName || 'NALMARA FASHION',
            address:
              data.address ||
              'Q4R8+3FC, 3rd Mile, Near Bus Stop, Thoothukudi, 628008, Tamil Nadu, India',
            overallRating: Number(data.overallRating) || 5.0,
            totalReviews: Number(data.totalReviews) || data.reviews.length,
            googleMapsUrl: data.googleMapsUrl || DEFAULT_GOOGLE_REVIEW_URL,
            googleReviewUrl: data.googleReviewUrl || DEFAULT_GOOGLE_REVIEW_URL,
            source: data.source || 'google_business_profile_verified',
          });
        }
      } catch {
        // Keep curated verified Google reviews fallback
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadGoogleReviews();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div
      className="min-h-screen text-[#2B1726] overflow-x-clip"
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #FFFDF8 0%, #FDF5E6 56%, #F6E6C9 100%)',
      }}
    >
      <InnerPageBanner
        title="Google"
        titleHighlight="Reviews"
        badge={`VERIFIED GOOGLE REVIEWS • ${meta.overallRating.toFixed(1)} ★ RATED`}
        image="/images/nalmara/hd/hero_stage_clean_desktop.jpg"
        subtitle="Authentic 5-star Google reviews from brides, mothers, and families across Tamil Nadu who shop our silk sarees and bespoke stitching."
        breadcrumb={[{ label: 'Google Reviews' }]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 pb-24 lg:pb-32 space-y-10">
        {/* Google Business Profile Summary Bar */}
        <div className="atelier-card-sheen bg-white rounded-[24px] border-[1.5px] border-[#E2BF71] p-6 sm:p-8 shadow-[0_14px_34px_-8px_rgba(128,88,32,0.14)] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="w-16 h-16 rounded-2xl bg-[#FFFDF8] border-[1.5px] border-[#E2BF71] flex items-center justify-center shadow-xs shrink-0">
              <GoogleColorBadge />
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <span className="font-serif text-3xl font-bold text-[#4A0D3F]">
                  {meta.overallRating.toFixed(1)}
                </span>
                <div className="flex items-center gap-0.5 text-[#F4B829]">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="px-3 py-0.5 rounded-full bg-[#FAF3E6] border border-[#E2BF71] text-[11px] font-bold text-[#720156]">
                  {meta.totalReviews} Verified Google Reviews
                </span>
                {isLoading && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#7A556E]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C8942D]" />
                    Syncing live…
                  </span>
                )}
              </div>

              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#4A0D3F]">
                {meta.businessName}
              </h2>
              <p className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs text-[#6B4A60]">
                <MapPin className="w-3.5 h-3.5 text-[#C8942D] shrink-0" />
                <span>{meta.address}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={meta.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="royal-btn-shine inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white text-xs sm:text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] hover:brightness-110 transition-all"
            >
              <GoogleColorBadge />
              <span>Write a Google Review</span>
            </a>
            <a
              href={meta.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#FFFDF8] border border-[#E2BF71] text-[#4A0D3F] hover:bg-[#FAF3E6] text-xs font-bold transition-colors"
            >
              <span>Open on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#C8942D]" />
            </a>
          </div>
        </div>

        {/* Verified Google Reviews Grid (Homepage Royal Card Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {reviews.map((rev, idx) => {
            const starCount = Math.max(1, Math.min(5, Math.round(rev.rating || 5)));
            const fallbackAvatar = FALLBACK_REVIEW_AVATARS[idx % FALLBACK_REVIEW_AVATARS.length];
            const avatarSrc = rev.avatar || fallbackAvatar;

            return (
              <article
                key={`${rev.id}-${idx}`}
                className="atelier-card-sheen relative bg-white rounded-[22px] border-[1.5px] border-[#E2BF71] hover:border-[#C8942D] shadow-[0_12px_30px_-6px_rgba(128,88,32,0.14)] hover:shadow-[0_20px_42px_-8px_rgba(98,10,76,0.18)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                {/* Card Top Row: Gold-Rimmed Avatar + 5 Stars + Name + Verified Google Badge */}
                <div className="px-5 sm:px-6 pt-5 sm:pt-6 pb-3 flex items-center gap-4">
                  <div className="w-[70px] h-[70px] sm:w-[78px] sm:h-[78px] rounded-full p-[2.5px] bg-gradient-to-br from-[#FCE79D] via-[#D8A33A] to-[#B07A18] shadow-[0_4px_12px_rgba(176,123,26,0.22)] shrink-0">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#FAF1E6]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={avatarSrc}
                        alt={rev.authorName}
                        onError={(e) => {
                          if (e.currentTarget.src !== window.location.origin + fallbackAvatar) {
                            e.currentTarget.src = fallbackAvatar;
                          }
                        }}
                        className="w-full h-full object-cover object-top rounded-full"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-[#F4B829]">
                        {Array.from({ length: starCount }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-4 h-4 fill-current"
                          />
                        ))}
                      </div>
                      <GoogleColorBadge />
                    </div>

                    <p className="font-serif font-bold text-[18px] sm:text-[19px] text-[#22121D] leading-tight truncate mt-1">
                      {rev.authorName}
                    </p>

                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[12px] font-sans font-medium text-[#4A3243] truncate">
                        {rev.authorBadge || 'Verified Google Reviewer'}
                      </span>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="w-3.5 h-3.5 shrink-0"
                        aria-label="Verified Google Reviewer"
                      >
                        <path
                          d="M12 2L14.6 4.1L17.9 3.7L18.9 6.9L21.8 8.5L20.8 11.7L22.3 14.7L19.7 16.8L19.4 20.1L16.1 20.4L13.9 22.9L12 21.1L10.1 22.9L7.9 20.4L4.6 20.1L4.3 16.8L1.7 14.7L3.2 11.7L2.2 8.5L5.1 6.9L6.1 3.7L9.4 4.1L12 2Z"
                          fill="#7A095F"
                        />
                        <path
                          d="M8.5 12.2L10.9 14.6L15.7 9.6"
                          stroke="#FFFFFF"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Card Quote Body */}
                <div className="px-5 sm:px-6 pt-1 pb-11 flex-1 flex flex-col justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <svg
                      viewBox="0 0 32 26"
                      fill="currentColor"
                      className="w-6 h-5 text-[#6D0854] shrink-0 mt-1"
                      aria-hidden="true"
                    >
                      <path d="M13.5 2.5C7.4 4.8 3.2 9.8 2.5 16.6C2.1 20.5 4.9 23.5 8.6 23.5C11.9 23.5 14.3 21.1 14.3 17.9C14.3 14.9 12.2 12.6 9.3 12.4C8.9 12.4 8.5 12.4 8.1 12.5C8.9 9.5 11.2 7.2 14.6 5.7L13.5 2.5ZM29.2 2.5C23.1 4.8 18.9 9.8 18.2 16.6C17.8 20.5 20.6 23.5 24.3 23.5C27.6 23.5 30 21.1 30 17.9C30 14.9 27.9 12.6 25 12.4C24.6 12.4 24.2 12.4 23.8 12.5C24.6 9.5 26.9 7.2 30.3 5.7L29.2 2.5Z" />
                    </svg>
                    <p className="font-serif text-[14.5px] sm:text-[15px] text-[#261421] leading-[1.6]">
                      {rev.comment}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#E6C574]/40 text-[11px] font-semibold text-[#7A556E]">
                    <span>{rev.relativeTime}</span>
                    <a
                      href={rev.reviewUrl || meta.googleReviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#720156] hover:underline font-bold"
                    >
                      <span>View on Google</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Bottom Sculpted Royal Purple & 24K Gold S-Wave */}
                <svg
                  viewBox="0 0 360 38"
                  preserveAspectRatio="none"
                  fill="none"
                  className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-[30px]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`googleRevWavePurple-${idx}`} x1="0" y1="18" x2="360" y2="18" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6E0754" />
                      <stop offset="50%" stopColor="#8F0E70" />
                      <stop offset="100%" stopColor="#560341" />
                    </linearGradient>
                    <linearGradient id={`googleRevWaveGold-${idx}`} x1="0" y1="10" x2="360" y2="24" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#C48B22" />
                      <stop offset="35%" stopColor="#FCE79D" />
                      <stop offset="68%" stopColor="#D69F35" />
                      <stop offset="100%" stopColor="#F5DA87" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 18 C 68 8, 126 32, 206 24 C 270 18, 318 6, 360 12 L 360 38 L 0 38 Z"
                    fill={`url(#googleRevWavePurple-${idx})`}
                  />
                  <path
                    d="M 0 13 C 68 4, 126 28, 206 20 C 270 14, 318 2, 360 8 L 360 13 C 318 7, 270 19, 206 25 C 126 33, 68 9, 0 18 Z"
                    fill={`url(#googleRevWaveGold-${idx})`}
                  />
                </svg>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/shop"
            className="royal-btn-shine inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-white text-xs sm:text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(88,1,66,0.35)] hover:brightness-110 transition-all"
          >
            <span>Shop Customer Favorites</span>
            <ArrowRight className="w-4 h-4 text-[#F6D782]" />
          </Link>
          <a
            href={meta.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#FFF6D6] via-[#F3D480] to-[#DFB24D] text-[#3D0231] border border-[#E2BF71] text-xs sm:text-sm font-bold hover:brightness-105 transition-all shadow-sm"
          >
            <GoogleColorBadge />
            <span>Leave Us a Google Review</span>
          </a>
          <a
            href="https://wa.me/916383163609?text=Hello%20NALMARA%20FASHION,%20I%20would%20like%20to%20shop%20your%20collections"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#FAF3E6] text-[#4A0D3F] border border-[#E2BF71] text-xs sm:text-sm font-semibold transition-all"
          >
            <MessageCircle className="w-4 h-4 text-emerald-700" />
            <span>WhatsApp Concierge</span>
          </a>
        </div>
      </section>
    </div>
  );
}
