'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Returns true only when an inner modal/drawer/dropdown (smaller than viewport)
 * can scroll further in the wheel's direction. Full-page wrappers are ignored.
 */
function hasScrollableParent(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollableBox =
      (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
      node.scrollHeight > node.clientHeight + 8 &&
      node.clientHeight < window.innerHeight - 24;

    if (isScrollableBox) {
      const canScrollDown =
        deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 1;
      if (canScrollDown || canScrollUp) {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.isContentEditable
  );
}

/**
 * Velvet Luxury Glide smooth scrolling across mouse wheel, trackpad, touch laptop,
 * keyboard, and anchor links, paired with:
 * - Top 24K gold reading progress bar
 * - Bottom-left Floating Scroll-to-Top Circular Gold Progress Ring
 * - Dynamic IntersectionObserver + MutationObserver reveals for [data-royal-section]
 */
export function SmoothScrollProvider() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement | null>(null);
  const scrollTopBtnRef = useRef<HTMLButtonElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const scrollToTopFnRef = useRef<() => void>(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  useEffect(() => {
    let cachedMaxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    let progressRafId: number | null = null;
    let isBackTopVisible = false;

    const renderProgress = (scrollYPos: number) => {
      const ratio =
        cachedMaxScroll > 0
          ? Math.min(1, Math.max(0, scrollYPos / cachedMaxScroll))
          : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (ringCircleRef.current) {
        const offset = RING_CIRCUMFERENCE * (1 - ratio);
        ringCircleRef.current.style.strokeDashoffset = `${offset.toFixed(2)}`;
      }

      const shouldShow = scrollYPos > 260;
      if (scrollTopBtnRef.current && shouldShow !== isBackTopVisible) {
        isBackTopVisible = shouldShow;
        const btn = scrollTopBtnRef.current;
        if (shouldShow) {
          btn.classList.remove('opacity-0', 'translate-y-3', 'scale-90', 'pointer-events-none');
          btn.classList.add('opacity-100', 'translate-y-0', 'scale-100', 'pointer-events-auto');
        } else {
          btn.classList.remove('opacity-100', 'translate-y-0', 'scale-100', 'pointer-events-auto');
          btn.classList.add('opacity-0', 'translate-y-3', 'scale-90', 'pointer-events-none');
        }
      }
    };

    const syncMetrics = () => {
      cachedMaxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      renderProgress(window.scrollY);
    };

    const updateProgress = () => {
      if (progressRafId !== null) return;
      progressRafId = window.requestAnimationFrame(() => {
        progressRafId = null;
        renderProgress(window.scrollY);
      });
    };

    syncMetrics();
    window.addEventListener('resize', syncMetrics, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(() => {
        syncMetrics();
      });
      resizeObserver.observe(document.body);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      scrollToTopFnRef.current = () => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      return () => {
        if (progressRafId !== null) window.cancelAnimationFrame(progressRafId);
        resizeObserver?.disconnect();
        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', syncMetrics);
      };
    }

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastProgrammaticTime = 0;
    let rafId: number | null = null;
    let lastTime = 0;

    const clamp = (val: number, min: number, max: number) =>
      Math.min(max, Math.max(min, val));

    const cancelInertia = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const tick = (now: number) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      targetY = clamp(targetY, 0, cachedMaxScroll);
      // Velvet luxury damping curve for ultra-silky top-to-bottom glide
      const ease = 1 - Math.exp(-6.2 * dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        lastProgrammaticTime = performance.now();
        window.scrollTo({
          top: currentY,
          left: window.scrollX,
          behavior: 'instant' as ScrollBehavior,
        });
        renderProgress(currentY);
        rafId = null;
        lastTime = 0;
        return;
      }

      currentY += diff * ease;
      lastProgrammaticTime = performance.now();
      window.scrollTo({
        top: currentY,
        left: window.scrollX,
        behavior: 'instant' as ScrollBehavior,
      });
      renderProgress(currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    scrollToTopFnRef.current = () => {
      if (rafId === null) {
        currentY = window.scrollY;
      }
      targetY = 0;
      startLoop();
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (document.body.style.overflow === 'hidden') return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      let deltaY = e.deltaY;
      if (e.deltaMode === 1) deltaY *= 38;
      else if (e.deltaMode === 2) deltaY *= window.innerHeight;

      if (Math.abs(deltaY) < 0.25) return;
      if (hasScrollableParent(e.target, deltaY)) return;

      if (
        rafId === null &&
        ((window.scrollY <= 0 && deltaY < 0) ||
          (window.scrollY >= cachedMaxScroll && deltaY > 0))
      ) {
        return;
      }

      e.preventDefault();

      if (rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      } else if (
        (deltaY > 0 && targetY < currentY) ||
        (deltaY < 0 && targetY > currentY)
      ) {
        targetY = currentY;
      }

      const clampedDelta = clamp(deltaY * 1.12, -440, 440);
      targetY = clamp(targetY + clampedDelta, 0, cachedMaxScroll);
      startLoop();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (document.body.style.overflow === 'hidden') return;
      if (isEditableElement(document.activeElement) || isEditableElement(e.target)) return;

      let step = 0;
      const pageStep = Math.round(window.innerHeight * 0.85);
      switch (e.key) {
        case 'ArrowDown':
          step = 115;
          break;
        case 'ArrowUp':
          step = -115;
          break;
        case 'PageDown':
          step = pageStep;
          break;
        case 'PageUp':
          step = -pageStep;
          break;
        case ' ':
          step = e.shiftKey ? -pageStep : pageStep;
          break;
        case 'Home':
          e.preventDefault();
          if (rafId === null) currentY = window.scrollY;
          targetY = 0;
          startLoop();
          return;
        case 'End':
          e.preventDefault();
          if (rafId === null) currentY = window.scrollY;
          targetY = cachedMaxScroll;
          startLoop();
          return;
        default:
          return;
      }

      e.preventDefault();
      if (rafId === null) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      targetY = clamp(targetY + step, 0, cachedMaxScroll);
      startLoop();
    };

    const handleNativeScroll = () => {
      updateProgress();
      if (rafId !== null) {
        if (performance.now() - lastProgrammaticTime > 90) {
          cancelInertia();
        }
      } else {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const handleTouchStart = () => {
      cancelInertia();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.clientX >= document.documentElement.clientWidth - 20) {
        cancelInertia();
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const targetEl = document.querySelector<HTMLElement>(hash);
      if (!targetEl) return;

      e.preventDefault();
      currentY = window.scrollY;
      const rectTop = targetEl.getBoundingClientRect().top + window.scrollY;
      targetY = clamp(rectTop - 80, 0, cachedMaxScroll);
      startLoop();
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    return () => {
      if (progressRafId !== null) window.cancelAnimationFrame(progressRafId);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', syncMetrics);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [pathname]);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-royal-section]')
    );

    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach((sec) => sec.classList.add('royal-in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('royal-in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const observePending = () => {
      document
        .querySelectorAll<HTMLElement>('[data-royal-section]:not(.royal-in-view)')
        .forEach((sec) => observer.observe(sec));
    };

    observePending();

    let mutationObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined' && document.body) {
      mutationObserver = new MutationObserver(() => observePending());
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <>
      {/* Top 24K Gold Scroll Progress Hairline */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[70] pointer-events-none origin-left scale-x-0 bg-gradient-to-r from-[#B8801C] via-[#FFF0B5] to-[#720156] shadow-[0_0_8px_rgba(232,193,102,0.55)]"
      />

      {/* Bottom-Left Floating Scroll-to-Top Circular Gold Progress Ring */}
      <button
        ref={scrollTopBtnRef}
        type="button"
        onClick={() => scrollToTopFnRef.current()}
        aria-label="Scroll back to top"
        className="group fixed bottom-20 lg:bottom-6 left-4 sm:left-6 z-40 w-12 h-12 rounded-full bg-[#FFFDF8]/92 backdrop-blur-md border border-[#E4C684]/75 shadow-[0_10px_28px_-6px_rgba(74,13,63,0.28)] hover:shadow-[0_14px_34px_-6px_rgba(114,1,86,0.38)] hover:-translate-y-0.5 active:scale-95 flex items-center justify-center transition-all duration-300 opacity-0 translate-y-3 scale-90 pointer-events-none cursor-pointer"
      >
        <svg
          viewBox="0 0 48 48"
          className="absolute inset-0 w-full h-full -rotate-90"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="scrollTopGoldRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4A03C" />
              <stop offset="50%" stopColor="#F0CE76" />
              <stop offset="100%" stopColor="#720156" />
            </linearGradient>
          </defs>
          <circle
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="#E4C684"
            strokeOpacity="0.3"
            strokeWidth="2.5"
          />
          <circle
            ref={ringCircleRef}
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="url(#scrollTopGoldRing)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE}
          />
        </svg>

        <ArrowUp className="relative w-4 h-4 text-[#720156] group-hover:-translate-y-0.5 transition-transform duration-200" />

        {/* Subtle Desktop Tooltip */}
        <span className="hidden sm:inline-block absolute left-14 px-3 py-1 rounded-full bg-[#4A0D3F] border border-[#E7C065]/75 text-[#FCE8A8] text-[11px] font-semibold whitespace-nowrap opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none shadow-md">
          Back to top
        </span>
      </button>
    </>
  );
}
