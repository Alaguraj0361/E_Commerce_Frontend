'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { ProductImage } from '../../types';
import { resolveMediaUrl } from '../../lib/utils';

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  activeImageIndex?: number;
}

export const ProductGallery = ({
  images,
  productName,
  activeImageIndex,
}: ProductGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(activeImageIndex ?? 0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLightboxZoomed, setIsLightboxZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [lightboxMousePos, setLightboxMousePos] = useState({ x: 50, y: 50 });
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (
      activeImageIndex !== undefined &&
      activeImageIndex >= 0 &&
      activeImageIndex < images.length
    ) {
      setSelectedIndex(activeImageIndex);
    }
  }, [activeImageIndex, images.length]);

  useEffect(() => {
    setIsLightboxZoomed(false);
  }, [selectedIndex, isFullscreen]);

  const galleryImages =
    images && images.length > 0
      ? images.map((img) => ({
          ...img,
          url: resolveMediaUrl(img.url, '/images/nalmara/hd/cat_sarees_hd.jpg'),
        }))
      : [
          {
            url: '/images/nalmara/hd/cat_sarees_hd.jpg',
            alt: productName,
          },
        ];

  const currentImage = galleryImages[selectedIndex] || galleryImages[0];

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  useEffect(() => {
    if (!isFullscreen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      } else if (e.key === 'ArrowRight' && galleryImages.length > 1) {
        handleNext();
      } else if (e.key === 'ArrowLeft' && galleryImages.length > 1) {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFullscreen, galleryImages.length, handleNext, handlePrev]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
  };

  const handleLightboxMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setLightboxMousePos({ x, y });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null || galleryImages.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const dx = endX - startX;
    if (Math.abs(dx) >= 40) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const lightboxNode =
    isFullscreen && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} gallery`}
            className="fixed inset-0 z-[9999] bg-[#160110]/96 backdrop-blur-xl flex flex-col select-none"
            onClick={() => setIsFullscreen(false)}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4 px-4 sm:px-8 py-3.5 border-b border-[#E7C065]/20 bg-[#12010D]/80 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-2.5 py-1 rounded-full bg-[#4A0238] border border-[#E7C065]/60 text-[#FCE8A8] text-[11px] font-bold tracking-widest shrink-0">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(galleryImages.length).padStart(2, '0')}
                </span>
                <p className="font-serif font-semibold text-sm sm:text-base text-[#FFF8E8] truncate">
                  {productName}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsLightboxZoomed((z) => !z)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                    isLightboxZoomed
                      ? 'bg-[#720156] border-[#E7C065] text-[#FCE8A8]'
                      : 'bg-[#4A0238]/85 hover:bg-[#720156] border-[#E7C065]/65 text-[#FCE8A8]'
                  }`}
                  aria-label={isLightboxZoomed ? 'Zoom out' : 'Zoom in'}
                  title={isLightboxZoomed ? 'Zoom out' : 'Zoom in'}
                >
                  {isLightboxZoomed ? (
                    <ZoomOut className="w-4 h-4" />
                  ) : (
                    <ZoomIn className="w-4 h-4" />
                  )}
                  <span className="hidden sm:inline">
                    {isLightboxZoomed ? 'Reset Zoom' : 'Zoom'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullscreen(false)}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-[#4A0238]/90 hover:bg-[#720156] border border-[#E7C065]/75 text-[#FCE8A8] text-xs font-semibold shadow-lg transition-all cursor-pointer"
                  aria-label="Close fullscreen view"
                >
                  <X className="w-4 h-4" />
                  <span className="hidden sm:inline">Close</span>
                </button>
              </div>
            </div>

            {/* Center Stage */}
            <div
              className="flex-1 min-h-0 relative flex items-center justify-center px-12 sm:px-24 py-4"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className={`relative w-full h-full max-w-5xl rounded-2xl overflow-hidden ${
                  isLightboxZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsLightboxZoomed((z) => !z);
                }}
                onMouseMove={handleLightboxMouseMove}
              >
                <Image
                  src={currentImage.url}
                  alt={currentImage.alt || productName}
                  fill
                  className={`object-contain transition-transform duration-300 ease-out ${
                    isLightboxZoomed ? 'scale-[1.75]' : 'scale-100'
                  }`}
                  style={
                    isLightboxZoomed
                      ? {
                          transformOrigin: `${lightboxMousePos.x}% ${lightboxMousePos.y}%`,
                        }
                      : undefined
                  }
                  unoptimized
                />
              </div>

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-3.5 rounded-full bg-[#4A0238]/85 hover:bg-[#720156] border border-[#E7C065]/75 text-[#FCE8A8] shadow-xl transition-all hover:scale-105 cursor-pointer"
                    aria-label="Previous fullscreen image"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-3.5 rounded-full bg-[#4A0238]/85 hover:bg-[#720156] border border-[#E7C065]/75 text-[#FCE8A8] shadow-xl transition-all hover:scale-105 cursor-pointer"
                    aria-label="Next fullscreen image"
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Thumbnail Dock */}
            {galleryImages.length > 1 && (
              <div
                className="border-t border-[#E7C065]/20 bg-[#12010D]/80 py-3.5 px-4 flex justify-center shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2.5 overflow-x-auto max-w-full px-2 py-1 scrollbar-none">
                  {galleryImages.map((img, idx) => {
                    const isActive = idx === selectedIndex;
                    return (
                      <button
                        key={`lb-${img.url}-${idx}`}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`relative w-14 h-[72px] rounded-xl overflow-hidden flex-shrink-0 transition-all cursor-pointer ${
                          isActive
                            ? 'ring-2 ring-[#E7C065] opacity-100 scale-105 shadow-md'
                            : 'opacity-55 hover:opacity-95 border border-white/20'
                        }`}
                        aria-label={`Fullscreen thumbnail ${idx + 1}`}
                      >
                        <Image
                          src={img.url}
                          alt={img.alt || `${productName} view ${idx + 1}`}
                          fill
                          className="object-cover object-top"
                          unoptimized
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>,
          document.body
        )
      : null;

  return (
    <div className="flex flex-col-reverse md:flex-row gap-3.5 sm:gap-4">
      {/* Cohesive Editorial Thumbnail Rail */}
      {galleryImages.length > 1 && (
        <div className="flex md:flex-col gap-2.5 sm:gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[680px] scrollbar-none py-1 px-1">
          {galleryImages.map((img, idx) => {
            const isActive = selectedIndex === idx;
            return (
              <button
                key={img.url + idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`relative w-16 h-20 md:w-[76px] md:h-[96px] rounded-xl overflow-hidden flex-shrink-0 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'ring-2 ring-[#720156] ring-offset-2 ring-offset-[#FDF6E8] opacity-100 shadow-sm'
                    : 'ring-1 ring-[#E4C684]/60 opacity-65 hover:opacity-100'
                }`}
                aria-label={`View image ${idx + 1}`}
              >
                <Image
                  src={img.url}
                  alt={img.alt || `${productName} thumbnail ${idx + 1}`}
                  fill
                  className="object-cover object-top"
                  unoptimized
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Frameless Full-Bleed Big Image Canvas */}
      <div
        className="group relative flex-1 w-full aspect-[3/4] md:max-h-[680px] rounded-2xl overflow-hidden bg-[#F8F1E5] ring-1 ring-[#E4C684]/55 shadow-[0_24px_54px_-22px_rgba(74,13,63,0.22)] touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="relative w-full h-full cursor-crosshair overflow-hidden"
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => setIsZoomed(false)}
          onMouseMove={handleMouseMove}
        >
          {galleryImages.map((img, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <Image
                key={img.url + idx}
                src={img.url}
                alt={img.alt || productName}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`object-cover object-top transition-all duration-500 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                } ${isActive && isZoomed ? 'scale-[1.65]' : 'scale-100'}`}
                unoptimized
                style={
                  isActive && isZoomed
                    ? {
                        transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                      }
                    : undefined
                }
              />
            );
          })}
        </div>

        {/* Subtle Bottom Gradient Vignette for Control Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-15 bg-gradient-to-t from-[#24031B]/25 via-transparent to-transparent"
        />

        {/* Top-Left Frosted Image Counter Pill */}
        {galleryImages.length > 1 && (
          <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 bg-[#FFFDF8]/85 backdrop-blur-md border border-[#E5C682]/65 text-[#4A0D3F] text-[11px] font-sans font-bold px-3 py-1 rounded-full shadow-xs">
            <span>{String(selectedIndex + 1).padStart(2, '0')}</span>
            <span className="text-[#C89428]">/</span>
            <span className="text-[#7A5B3E]">
              {String(galleryImages.length).padStart(2, '0')}
            </span>
          </div>
        )}

        {/* Top-Right Sleek Frosted-Glass Fullscreen Expand Button */}
        <button
          type="button"
          onClick={() => setIsFullscreen(true)}
          className="group/expand absolute top-3.5 right-3.5 z-20 p-2.5 rounded-full bg-[#FFFDF8]/85 backdrop-blur-md hover:bg-[#4A0D3F] text-[#4A0D3F] hover:text-[#FCE8A8] border border-[#E5C682]/65 shadow-sm transition-all duration-200 hover:scale-105 cursor-pointer"
          aria-label="View fullscreen"
          title="Expand image"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Sleek Frosted Glass Navigation Arrows */}
        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#FFFDF8]/85 backdrop-blur-md hover:bg-[#4A0D3F] text-[#4A0D3F] hover:text-[#FCE8A8] border border-[#E5C682]/65 shadow-sm transition-all duration-200 hover:scale-105 opacity-90 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#FFFDF8]/85 backdrop-blur-md hover:bg-[#4A0D3F] text-[#4A0D3F] hover:text-[#FCE8A8] border border-[#E5C682]/65 shadow-sm transition-all duration-200 hover:scale-105 opacity-90 md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Bottom Indicator Dots & Desktop Hover Zoom Hint */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-between gap-3">
          {galleryImages.length > 1 ? (
            <div className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#24031B]/35 backdrop-blur-md">
              {galleryImages.map((img, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={`dot-${img.url}-${idx}`}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`Select image ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-6 bg-[#FFFDF8]'
                        : 'w-1.5 bg-white/55 hover:bg-white/85'
                    }`}
                  />
                );
              })}
            </div>
          ) : (
            <span />
          )}

          {!isZoomed && (
            <div className="hidden md:inline-flex items-center gap-1.5 bg-[#FFFDF8]/85 backdrop-blur-md border border-[#E5C682]/65 text-[#4A0D3F] text-[10.5px] font-sans font-semibold px-2.5 py-1 rounded-full shadow-xs">
              <ZoomIn className="w-3 h-3 text-[#C89428]" />
              <span>Hover to zoom</span>
            </div>
          )}
        </div>
      </div>

      {lightboxNode}
    </div>
  );
};
