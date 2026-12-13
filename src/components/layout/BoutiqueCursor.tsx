'use client';

import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'stitching' | 'shop' | 'input';

const SPARKLE_POOL_SIZE = 8;

function detectCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof HTMLElement)) return 'default';
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return 'input';
  }
  if (target.closest('a[href*="/stitching-services"]')) {
    return 'stitching';
  }
  if (target.closest('a[href^="/product/"], a[href^="/shop"]')) {
    return 'shop';
  }
  if (target.closest('a, button, [role="button"]')) {
    return 'interactive';
  }
  return 'default';
}

/**
 * Boutique-themed desktop mouse cursor Elementor companion:
 * - Inner 24K gold 4-point zari diamond starlight tracking pointer smoothly
 * - Trailing 38px royal gold halo ring with orbiting royal-plum jewel bead
 * - Context badges (golden scissors on stitching links, lotus gem on shop/product cards)
 * - Fixed pool of golden zari trail sparkles + click concentric gold ripple
 * Native cursor stays 100% functional; zero React re-renders during movement.
 */
export function BoutiqueCursor() {
  const [isEnabled, setIsEnabled] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const ringVisualRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const scissorsBadgeRef = useRef<HTMLSpanElement | null>(null);
  const lotusBadgeRef = useRef<HTMLSpanElement | null>(null);
  const rippleRef = useRef<HTMLSpanElement | null>(null);
  const sparkleRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (finePointer && !reducedMotion) {
      setIsEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!isEnabled) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let dotX = -200;
    let dotY = -200;
    let lastSparkleX = -200;
    let lastSparkleY = -200;
    let sparkleCursor = 0;
    let visible = false;
    let currentMode: CursorMode = 'default';
    let rafId: number | null = null;

    const applyModeStyles = (mode: CursorMode) => {
      const root = rootRef.current;
      const ringVisual = ringVisualRef.current;
      const scissors = scissorsBadgeRef.current;
      const lotus = lotusBadgeRef.current;
      if (!root || !ringVisual) return;

      if (mode === 'input') {
        root.style.opacity = '0.15';
      } else if (visible) {
        root.style.opacity = '1';
      }

      const isExpanded = mode === 'interactive' || mode === 'stitching' || mode === 'shop';
      ringVisual.style.transform = isExpanded ? 'scale(1.42)' : 'scale(1)';
      ringVisual.style.backgroundColor = isExpanded ? 'rgba(114, 1, 86, 0.10)' : 'transparent';
      ringVisual.style.boxShadow = isExpanded
        ? '0 0 18px rgba(231, 192, 101, 0.45), inset 0 0 10px rgba(114, 1, 86, 0.16)'
        : '0 0 10px rgba(223, 178, 77, 0.22)';

      if (scissors) {
        scissors.style.opacity = mode === 'stitching' ? '1' : '0';
        scissors.style.transform = mode === 'stitching' ? 'scale(1)' : 'scale(0.6)';
      }
      if (lotus) {
        lotus.style.opacity = mode === 'shop' ? '1' : '0';
        lotus.style.transform = mode === 'shop' ? 'scale(1)' : 'scale(0.6)';
      }
    };

    const spawnSparkle = (x: number, y: number) => {
      const el = sparkleRefs.current[sparkleCursor];
      sparkleCursor = (sparkleCursor + 1) % SPARKLE_POOL_SIZE;
      if (!el) return;

      const offsetX = (Math.random() - 0.5) * 14;
      const offsetY = (Math.random() - 0.5) * 14;
      el.style.left = `${x + offsetX}px`;
      el.style.top = `${y + offsetY}px`;
      el.classList.remove('boutique-sparkle-pop');
      // Force reflow to restart pooled CSS keyframe cleanly without DOM allocations
      void el.offsetWidth;
      el.classList.add('boutique-sparkle-pop');
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      dotX += (mouseX - dotX) * 0.42;
      dotY += (mouseY - dotY) * 0.42;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }

      if (
        visible &&
        (Math.abs(mouseX - ringX) > 0.25 ||
          Math.abs(mouseY - ringY) > 0.25 ||
          Math.abs(mouseX - dotX) > 0.25 ||
          Math.abs(mouseY - dotY) > 0.25)
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const firstReveal = !visible;
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (firstReveal) {
        ringX = mouseX;
        ringY = mouseY;
        dotX = mouseX;
        dotY = mouseY;
        lastSparkleX = mouseX;
        lastSparkleY = mouseY;
        visible = true;
        if (rootRef.current) {
          rootRef.current.style.opacity = currentMode === 'input' ? '0.15' : '1';
        }
      }

      const mode = detectCursorMode(e.target);
      if (mode !== currentMode) {
        currentMode = mode;
        applyModeStyles(mode);
      }

      const dist = Math.hypot(mouseX - lastSparkleX, mouseY - lastSparkleY);
      if (dist >= 28 && currentMode !== 'input') {
        lastSparkleX = mouseX;
        lastSparkleY = mouseY;
        spawnSparkle(mouseX, mouseY);
      }

      ensureLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const ripple = rippleRef.current;
      if (!ripple) return;
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripple.classList.remove('boutique-ripple-pop');
      void ripple.offsetWidth;
      ripple.classList.add('boutique-ripple-pop');
    };

    const handleLeave = () => {
      visible = false;
      if (rootRef.current) {
        rootRef.current.style.opacity = '0';
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[75] overflow-hidden opacity-0 transition-opacity duration-200"
    >
      {/* Pooled Golden Zari Trail Sparkles (8 reusable SVG stars) */}
      {Array.from({ length: SPARKLE_POOL_SIZE }).map((_, idx) => (
        <span
          key={idx}
          ref={(el) => {
            sparkleRefs.current[idx] = el;
          }}
          className="fixed -ml-1.5 -mt-1.5 w-3 h-3 opacity-0 text-[#E5B84B]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
          </svg>
        </span>
      ))}

      {/* Click Expanding 24K Gold Concentric Ripple */}
      <span
        ref={rippleRef}
        className="fixed -ml-5 -mt-5 w-10 h-10 rounded-full border-[1.5px] border-[#E7C065] opacity-0"
      />

      {/* Trailing Outer 38px Royal Gold Halo Ring + Orbiting Plum-Gold Bead + Context Badges */}
      <div ref={ringRef} className="fixed top-0 left-0 -ml-[19px] -mt-[19px] w-[38px] h-[38px] will-change-transform">
        <div
          ref={ringVisualRef}
          className="relative w-full h-full rounded-full border-[1.5px] border-[#DFB24D]/85 transition-transform duration-200 ease-out"
          style={{ boxShadow: '0 0 10px rgba(223, 178, 77, 0.22)' }}
        >
          {/* Orbiting Royal Plum & Gold Jewel Bead */}
          <span className="animate-boutique-orbit absolute inset-0 block">
            <span className="absolute -top-[3.5px] left-1/2 -translate-x-1/2 w-[7px] h-[7px] rounded-full bg-[#720156] border border-[#FCE8A8] shadow-[0_0_6px_rgba(232,193,102,0.8)]" />
          </span>
        </div>

        {/* Context Badge 1: Golden Boutique Scissors (Stitching Services Links) */}
        <span
          ref={scissorsBadgeRef}
          className="absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FCE8A8] flex items-center justify-center shadow-md opacity-0 scale-50 transition-all duration-200"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5">
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" />
          </svg>
        </span>

        {/* Context Badge 2: Golden Boutique Lotus / Sparkle Gem (Shop & Product Cards) */}
        <span
          ref={lotusBadgeRef}
          className="absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full bg-gradient-to-b from-[#7B0A60] to-[#4A0238] border border-[#E7C065] text-[#FCE8A8] flex items-center justify-center shadow-md opacity-0 scale-50 transition-all duration-200"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-2.5 h-2.5">
            <path d="M12 3C13.8 7 13.8 11 12 14.5C10.2 11 10.2 7 12 3ZM10.8 14.2C6.8 11.4 5 7.6 6.2 5.2C8.5 6.8 10.2 10.2 10.8 14.2ZM13.2 14.2C17.2 11.4 19 7.6 17.8 5.2C15.5 6.8 13.8 10.2 13.2 14.2ZM9.6 15.6C5.2 15 2.4 12.2 2 9.4C5.4 9.8 8 12.2 9.6 15.6ZM14.4 15.6C18.8 15 21.6 12.2 22 9.4C18.6 9.8 16 12.2 14.4 15.6ZM7 18.2H17C15.5 19.8 13.8 20.5 12 20.5C10.2 20.5 8.5 19.8 7 18.2Z" />
          </svg>
        </span>
      </div>

      {/* Inner 12px 24K Gold Diamond Star Glint */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1.5 -mt-1.5 w-3 h-3 text-[#DDA63A] drop-shadow-[0_0_5px_rgba(232,193,102,0.85)] will-change-transform"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
        </svg>
      </div>
    </div>
  );
}
