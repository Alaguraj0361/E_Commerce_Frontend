'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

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
      const canScrollDown = deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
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
 * Silky desktop mouse-wheel & keyboard inertia scrolling, top 24K gold scroll progress,
 * and shared IntersectionObserver reveal triggers across inner pages & Footer.
 */
export function SmoothScrollProvider() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let progressRafId: number | null = null;
    const syncProgressBar = () => {
      progressRafId = null;
      const bar = progressRef.current;
      if (!bar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const updateProgress = () => {
      if (progressRafId !== null) return;
      progressRafId = window.requestAnimationFrame(syncProgressBar);
    };

    syncProgressBar();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (reducedMotion || coarsePointer) {
      return () => {
        if (progressRafId !== null) window.cancelAnimationFrame(progressRafId);
        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', updateProgress);
      };
    }

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastProgrammaticY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = 0;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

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
      lastProgrammaticY = window.scrollY;
    };

    const tick = (now: number) => {
      if (!lastTime) lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const ease = 1 - Math.exp(-11.5 * dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.5) {
        currentY = targetY;
        lastProgrammaticY = currentY;
        window.scrollTo({ top: currentY, left: window.scrollX, behavior: 'instant' as ScrollBehavior });
        rafId = null;
        lastTime = 0;
        return;
      }

      currentY += diff * ease;
      lastProgrammaticY = currentY;
      window.scrollTo({ top: currentY, left: window.scrollX, behavior: 'instant' as ScrollBehavior });
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey) return;
      if (document.body.style.overflow === 'hidden') return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      let deltaY = e.deltaY;
      if (e.deltaMode === 1) deltaY *= 32;
      else if (e.deltaMode === 2) deltaY *= window.innerHeight;

      if (Math.abs(deltaY) < 0.5) return;

      // Let OS precision trackpad / native smooth wheel events run natively without interception
      if (e.deltaMode === 0 && Math.abs(e.deltaY) < 40) {
        cancelInertia();
        return;
      }

      if (hasScrollableParent(e.target, deltaY)) return;

      const maxScroll = getMaxScroll();
      if (
        rafId === null &&
        ((window.scrollY <= 0 && deltaY < 0) || (window.scrollY >= maxScroll && deltaY > 0))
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
        // Yield immediately when reversing scroll direction so it never fights prior momentum
        targetY = currentY;
      }

      const clampedDelta = clamp(deltaY * 1.05, -280, 280);
      targetY = clamp(targetY + clampedDelta, 0, maxScroll);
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
          step = 110;
          break;
        case 'ArrowUp':
          step = -110;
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
          targetY = getMaxScroll();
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
      targetY = clamp(targetY + step, 0, getMaxScroll());
      startLoop();
    };

    const handleNativeScroll = () => {
      if (rafId !== null) {
        if (Math.abs(window.scrollY - lastProgrammaticY) > 4) {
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
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const targetEl = document.querySelector<HTMLElement>(hash);
      if (!targetEl) return;

      e.preventDefault();
      currentY = window.scrollY;
      const rectTop = targetEl.getBoundingClientRect().top + window.scrollY;
      targetY = clamp(rectTop - 72, 0, getMaxScroll());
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
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', updateProgress);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [pathname]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-royal-section]'));
    if (sections.length === 0) return;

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

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div
      ref={progressRef}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[70] pointer-events-none origin-left scale-x-0 bg-gradient-to-r from-[#B8801C] via-[#FFF0B5] to-[#720156] shadow-[0_0_8px_rgba(232,193,102,0.55)]"
    />
  );
}
