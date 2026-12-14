'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn } from 'lucide-react';
import { ProductImage } from '../../types';
import { resolveMediaUrl } from '../../lib/utils';

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  activeImageIndex?: number;
}

export const ProductGallery = ({ images, productName, activeImageIndex }: ProductGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(activeImageIndex ?? 0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const touchStartXRef = useRef<number | null>(null);

  React.useEffect(() => {
    if (activeImageIndex !== undefined && activeImageIndex >= 0 && activeImageIndex < images.length) {
      setSelectedIndex(activeImageIndex);
    }
  }, [activeImageIndex, images.length]);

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

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setMousePos({ x, y });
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

  return (
    <div className="flex flex-col-reverse md:flex-row gap-3.5 sm:gap-4">
      {galleryImages.length > 1 && (
        <div className="flex md:flex-col gap-2.5 sm:gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[640px] scrollbar-none py-1 px-0.5">
          {galleryImages.map((img, idx) => (
            <button
              key={img.url + idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-16 h-20 md:w-20 md:h-24 rounded-2xl overflow-hidden flex-shrink-0 transition-all cursor-pointer ${
                selectedIndex === idx
                  ? 'border-2 border-[#720156] ring-2 ring-[#E5C169]/75 shadow-[0_6px_16px_rgba(114,1,86,0.22)] opacity-100 scale-[1.02]'
                  : 'border border-[#E5C682]/65 opacity-80 hover:opacity-100 hover:border-[#720156]/60'
              }`}
            >
              <Image
                src={img.url}
                alt={img.alt || `${productName} thumbnail ${idx + 1}`}
                fill
                className="object-cover object-top"
                unoptimized
              />
            </button>
          ))}
        </div>
      )}

      {/* Sculpted 24K Gold Ivory Photo Frame */}
      <div className="flex-1 bg-white p-2 sm:p-2.5 rounded-[28px] border-[1.5px] border-[#E4C684] shadow-[0_24px_60px_-14px_rgba(78,2,58,0.18)]">
        <div
          className="relative w-full aspect-[3/4] md:max-h-[640px] bg-[#FAF4EB] rounded-[21px] overflow-hidden touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="relative w-full h-full cursor-crosshair overflow-hidden"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <Image
              src={currentImage.url}
              alt={currentImage.alt || productName}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className={`object-cover object-top transition-transform duration-200 ${
                isZoomed ? 'scale-150' : 'scale-100'
              }`}
              unoptimized
              style={
                isZoomed
                  ? {
                      transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                    }
                  : undefined
              }
            />
          </div>

          {/* Top-Left Frosted Image Counter Pill */}
          {galleryImages.length > 1 && (
            <div className="pointer-events-none absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-1.5 bg-[#FFFDF8]/90 backdrop-blur-md border border-[#E5C682]/80 text-[#4A0D3F] text-[11px] font-sans font-bold px-3 py-1 rounded-full shadow-sm">
              <span>{String(selectedIndex + 1).padStart(2, '0')}</span>
              <span className="text-[#C89428]">/</span>
              <span className="text-[#7A5B3E]">
                {String(galleryImages.length).padStart(2, '0')}
              </span>
            </div>
          )}

          {/* Subtle Bottom-Left Desktop Zoom Hint */}
          {!isZoomed && (
            <div className="pointer-events-none hidden md:inline-flex items-center gap-1.5 absolute bottom-4 left-4 z-20 bg-[#FFFDF8]/88 backdrop-blur-md border border-[#E5C682]/75 text-[#5B0847] text-[11px] font-sans font-semibold px-3 py-1.5 rounded-full shadow-sm">
              <ZoomIn className="w-3.5 h-3.5 text-[#C89428]" />
              <span>Hover to zoom</span>
            </div>
          )}

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#FFFDF8]/92 hover:bg-[#720156] text-[#5B0847] hover:text-[#FFF8E8] border border-[#E5C682]/80 shadow-md transition-all hover:scale-105 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-[#FFFDF8]/92 hover:bg-[#720156] text-[#5B0847] hover:text-[#FFF8E8] border border-[#E5C682]/80 shadow-md transition-all hover:scale-105 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="absolute bottom-4 right-4 z-20 p-2.5 rounded-full bg-[#FFFDF8]/92 hover:bg-[#720156] text-[#5B0847] hover:text-[#FFF8E8] border border-[#E5C682]/80 shadow-md transition-all hover:scale-105 cursor-pointer"
            aria-label="View fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Luxury Fullscreen Lightbox */}
      {isFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-[#22021A]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <button
            type="button"
            onClick={() => setIsFullscreen(false)}
            className="absolute top-5 right-5 sm:top-6 sm:right-6 p-3 rounded-full bg-[#4A0238]/85 hover:bg-[#720156] border border-[#E7C065]/75 text-[#FCE8A8] shadow-lg transition-all cursor-pointer"
            aria-label="Close fullscreen view"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative w-full max-w-4xl h-[78vh] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentImage.url}
              alt={currentImage.alt || productName}
              fill
              className="object-contain"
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
                className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-[#4A0238]/85 hover:bg-[#720156] border border-[#E7C065]/75 text-[#FCE8A8] shadow-lg transition-all cursor-pointer"
                aria-label="Previous fullscreen image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-[#4A0238]/85 hover:bg-[#720156] border border-[#E7C065]/75 text-[#FCE8A8] shadow-lg transition-all cursor-pointer"
                aria-label="Next fullscreen image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <div className="mt-4 px-4 py-1.5 rounded-full bg-[#4A0238]/90 border border-[#E7C065]/70 text-[#FCE8A8] text-xs font-bold tracking-widest">
                {selectedIndex + 1} / {galleryImages.length}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
