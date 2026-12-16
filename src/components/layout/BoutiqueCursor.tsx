'use client';

import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'product' | 'stitching' | 'shop' | 'input';

const SPARKLE_POOL_SIZE = 12;

function detectCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof HTMLElement)) return 'default';
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return 'input';
  }
  if (target.closest('a[href*="/stitching-services"]')) {
    return 'stitching';
  }
  if (target.closest('a[href^="/product/"]')) {
    return 'product';
  }
  if (target.closest('a[href^="/shop"]')) {
    return 'shop';
  }
  if (target.closest('a, button, [role="button"], label[for], summary')) {
    return 'interactive';
  }
  return 'default';
}

/**
 * Luxury Couture Desktop Mouse Cursor Companion:
 * - Velocity-reactive fluid 24K gold silk halo with subtle directional stretch
 * - Counter-glinting micro-pearls along the halo rim + crisp faceted diamond core
 * - Context-aware royal plum & gold editorial pills on Product / Tailor / Shop hovers
 * - Tactile press compression + dual concentric click ripples & zari burst
 * - GPU-accelerated pooled golden zari starlight & pearl dust trail
 * Native OS cursor remains 100% responsive; zero React re-renders during pointer movement.
 */
export function BoutiqueCursor() {
  const [isEnabled, setIsEnabled] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const ringShapeRef = useRef<HTMLDivElement | null>(null);
  const ringVisualRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const dotInnerRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const pillTextRef = useRef<HTMLSpanElement | null>(null);
  const pillScissorsRef = useRef<SVGSVGElement | null>(null);
  const pillSparkleRef = useRef<SVGSVGElement | null>(null);
  const rippleInnerRef = useRef<HTMLSpanElement | null>(null);
  const rippleOuterRef = useRef<HTMLSpanElement | null>(null);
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
    let isPressed = false;
    let currentMode: CursorMode = 'default';
    let rafId: number | null = null;

    const triggerAnim = (el: HTMLElement | null, className: string) => {
      if (!el) return;
      el.classList.remove(className);
      void el.offsetWidth;
      el.classList.add(className);
    };

    const spawnSparkle = (x: number, y: number, spread = 16, driftY = -16) => {
      const el = sparkleRefs.current[sparkleCursor];
      sparkleCursor = (sparkleCursor + 1) % SPARKLE_POOL_SIZE;
      if (!el) return;

      const offsetX = (Math.random() - 0.5) * spread;
      const offsetY = (Math.random() - 0.5) * spread;
      const dx = (Math.random() - 0.5) * 18;
      const dy = driftY - Math.random() * 10;

      el.style.setProperty('--sx', `${x + offsetX}px`);
      el.style.setProperty('--sy', `${y + offsetY}px`);
      el.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      el.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      triggerAnim(el, 'boutique-sparkle-pop');
    };

    const applyModeStyles = (mode: CursorMode, pressed: boolean) => {
      const root = rootRef.current;
      const ringVisual = ringVisualRef.current;
      const dotInner = dotInnerRef.current;
      const pill = pillRef.current;
      const pillText = pillTextRef.current;
      const pillScissors = pillScissorsRef.current;
      const pillSparkle = pillSparkleRef.current;
      if (!root || !ringVisual || !dotInner || !pill) return;

      if (mode === 'input') {
        root.style.opacity = '0';
      } else if (visible) {
        root.style.opacity = '1';
      }

      const hasPill = mode === 'product' || mode === 'stitching' || mode === 'shop';
      const isInteractive = mode === 'interactive';

      // Ring visual transform & couture glow
      const pressFactor = pressed ? 0.84 : 1;
      if (hasPill) {
        ringVisual.style.transform = `scale(${0.65 * pressFactor})`;
        ringVisual.style.opacity = '0';
      } else if (isInteractive) {
        ringVisual.style.transform = `scale(${1.44 * pressFactor})`;
        ringVisual.style.opacity = '1';
        ringVisual.style.backgroundColor = 'rgba(114, 1, 86, 0.08)';
        ringVisual.style.borderColor = 'rgba(231, 192, 101, 0.95)';
        ringVisual.style.boxShadow =
          '0 0 22px rgba(231, 192, 101, 0.45), inset 0 0 12px rgba(114, 1, 86, 0.16)';
      } else {
        ringVisual.style.transform = `scale(${1 * pressFactor})`;
        ringVisual.style.opacity = '1';
        ringVisual.style.backgroundColor = 'rgba(255, 248, 228, 0.03)';
        ringVisual.style.borderColor = 'rgba(223, 178, 77, 0.82)';
        ringVisual.style.boxShadow = '0 0 12px rgba(223, 178, 77, 0.22)';
      }

      // Faceted inner diamond core
      if (hasPill) {
        dotInner.style.opacity = '0';
        dotInner.style.transform = 'scale(0.3) rotate(45deg)';
      } else if (isInteractive) {
        dotInner.style.opacity = '1';
        dotInner.style.transform = `scale(${pressed ? 0.8 : 1.15}) rotate(45deg)`;
      } else {
        dotInner.style.opacity = '1';
        dotInner.style.transform = `scale(${pressed ? 0.78 : 1}) rotate(0deg)`;
      }

      // Luxury editorial pill badge
      if (hasPill) {
        pill.style.opacity = '1';
        pill.style.transform = `translate3d(0, 0, 0) scale(${pressed ? 0.92 : 1})`;
        if (pillText) {
          pillText.textContent =
            mode === 'stitching' ? 'TAILOR' : mode === 'product' ? 'VIEW' : 'EXPLORE';
        }
        if (pillScissors) {
          pillScissors.style.display = mode === 'stitching' ? 'block' : 'none';
        }
        if (pillSparkle) {
          pillSparkle.style.display = mode === 'stitching' ? 'none' : 'block';
        }
      } else {
        pill.style.opacity = '0';
        pill.style.transform = 'translate3d(0, 4px, 0) scale(0.75)';
      }
    };

    const tick = () => {
      const dxRing = mouseX - ringX;
      const dyRing = mouseY - ringY;
      const dxDot = mouseX - dotX;
      const dyDot = mouseY - dotY;

      ringX += dxRing * 0.16;
      ringY += dyRing * 0.16;
      dotX += dxDot * 0.48;
      dotY += dyDot * 0.48;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      // Velocity-reactive fluid silk stretch when moving in default mode
      if (ringShapeRef.current) {
        if (currentMode === 'default') {
          const speed = Math.hypot(dxRing, dyRing);
          const stretch = Math.min(speed / 95, 0.24);
          if (stretch > 0.01) {
            const angleDeg = (Math.atan2(dyRing, dxRing) * 180) / Math.PI;
            ringShapeRef.current.style.transform = `rotate(${angleDeg.toFixed(1)}deg) scale(${(
              1 + stretch
            ).toFixed(3)}, ${(1 - stretch * 0.48).toFixed(3)})`;
          } else {
            ringShapeRef.current.style.transform = 'rotate(0deg) scale(1, 1)';
          }
        } else {
          ringShapeRef.current.style.transform = 'rotate(0deg) scale(1, 1)';
        }
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }

      if (
        visible &&
        (Math.abs(dxRing) > 0.2 ||
          Math.abs(dyRing) > 0.2 ||
          Math.abs(dxDot) > 0.2 ||
          Math.abs(dyDot) > 0.2)
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        if (ringShapeRef.current) {
          ringShapeRef.current.style.transform = 'rotate(0deg) scale(1, 1)';
        }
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
          rootRef.current.style.opacity = currentMode === 'input' ? '0' : '1';
        }
      }

      const mode = detectCursorMode(e.target);
      if (mode !== currentMode) {
        currentMode = mode;
        applyModeStyles(mode, isPressed);
      }

      const dist = Math.hypot(mouseX - lastSparkleX, mouseY - lastSparkleY);
      if (dist >= 24 && currentMode !== 'input') {
        lastSparkleX = mouseX;
        lastSparkleY = mouseY;
        spawnSparkle(mouseX, mouseY);
      }

      ensureLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = true;
      applyModeStyles(currentMode, true);

      if (currentMode === 'input') return;

      const rx = `${e.clientX}px`;
      const ry = `${e.clientY}px`;
      if (rippleInnerRef.current) {
        rippleInnerRef.current.style.setProperty('--rx', rx);
        rippleInnerRef.current.style.setProperty('--ry', ry);
        triggerAnim(rippleInnerRef.current, 'boutique-ripple-pop');
      }
      if (rippleOuterRef.current) {
        rippleOuterRef.current.style.setProperty('--rx', rx);
        rippleOuterRef.current.style.setProperty('--ry', ry);
        triggerAnim(rippleOuterRef.current, 'boutique-ripple-outer-pop');
      }

      // Subtle 3-sparkle click glint burst
      for (let i = 0; i < 3; i++) {
        spawnSparkle(e.clientX, e.clientY, 26, -12 - i * 4);
      }
    };

    const handlePointerUp = () => {
      if (!isPressed) return;
      isPressed = false;
      applyModeStyles(currentMode, false);
    };

    const handleLeave = () => {
      visible = false;
      isPressed = false;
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
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleLeave);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
    };
  }, [isEnabled]);

  if (!isEnabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden opacity-0 transition-opacity duration-200"
    >
      {/* Pooled GPU-Accelerated Zari Starlight & Golden Pearl Dust Trail */}
      {Array.from({ length: SPARKLE_POOL_SIZE }).map((_, idx) => {
        const isPearlDot = idx % 3 === 1;
        return (
          <span
            key={idx}
            ref={(el) => {
              sparkleRefs.current[idx] = el;
            }}
            className={`fixed top-0 left-0 opacity-0 will-change-transform ${
              isPearlDot
                ? '-ml-1 -mt-1 w-2 h-2 rounded-full bg-[#FCE8A8] shadow-[0_0_8px_rgba(226,184,75,0.9)]'
                : '-ml-1.5 -mt-1.5 w-3 h-3 text-[#E5B84B] drop-shadow-[0_0_4px_rgba(229,184,75,0.65)]'
            }`}
            style={{ transform: 'translate3d(-200px, -200px, 0)' }}
          >
            {!isPearlDot && (
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z" />
              </svg>
            )}
          </span>
        );
      })}

      {/* Dual Concentric Click Ripples */}
      <span
        ref={rippleOuterRef}
        className="fixed top-0 left-0 -ml-6 -mt-6 w-12 h-12 rounded-full border border-[#720156]/60 opacity-0 will-change-transform"
        style={{
          boxShadow: '0 0 14px rgba(231, 192, 101, 0.35)',
          transform: 'translate3d(-200px, -200px, 0)',
        }}
      />
      <span
        ref={rippleInnerRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 w-10 h-10 rounded-full border-[1.5px] border-[#E7C065] opacity-0 will-change-transform"
        style={{ transform: 'translate3d(-200px, -200px, 0)' }}
      />

      {/* Fluid Trailing Halo Ring + Dual Orbiting Micro-Jewels + Editorial Hover Pill */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-200px, -200px, 0)' }}
      >
        <div
          ref={ringShapeRef}
          className="relative -ml-[20px] -mt-[20px] w-[40px] h-[40px] flex items-center justify-center"
        >
          {/* Ambient Soft Golden Aura */}
          <span
            className="absolute inset-0 rounded-full opacity-55 blur-[4px]"
            style={{
              background:
                'radial-gradient(circle, rgba(231,192,101,0.28) 0%, transparent 72%)',
            }}
          />

          {/* Fine 24K Gold Silk Ring */}
          <div
            ref={ringVisualRef}
            className="relative w-full h-full rounded-full border-[1.25px] border-[#DFB24D]/85 transition-all duration-200 ease-out"
            style={{ boxShadow: '0 0 12px rgba(223, 178, 77, 0.22)' }}
          >
            {/* Counter-Positioned Micro Jewels */}
            <span className="animate-boutique-orbit absolute inset-0 block">
              <span className="absolute -top-[2.5px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#720156] border border-[#FCE8A8] shadow-[0_0_6px_rgba(232,193,102,0.9)]" />
              <span className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full bg-[#E7C065] shadow-[0_0_6px_rgba(232,193,102,0.85)]" />
            </span>
          </div>
        </div>

        {/* Luxury Context Pill (VIEW / TAILOR / EXPLORE) */}
        <div
          ref={pillRef}
          className="absolute left-3 top-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#5B0446] via-[#720156] to-[#4A0238] border border-[#E7C065]/90 text-[#FCE8A8] text-[9.5px] font-sans font-extrabold tracking-[0.2em] shadow-[0_10px_24px_-4px_rgba(74,2,56,0.55)] opacity-0 transition-all duration-200 ease-out whitespace-nowrap"
          style={{ transform: 'translate3d(0, 4px, 0) scale(0.75)' }}
        >
          <svg
            ref={pillScissorsRef}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3 h-3 text-[#FCE8A8]"
            style={{ display: 'none' }}
          >
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" />
          </svg>
          <svg
            ref={pillSparkleRef}
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-2.5 h-2.5 text-[#FCE8A8]"
          >
            <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z" />
          </svg>
          <span ref={pillTextRef}>VIEW</span>
        </div>
      </div>

      {/* Inner Faceted Royal-Plum & 24K Gold Diamond Core */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-200px, -200px, 0)' }}
      >
        <div
          ref={dotInnerRef}
          className="-ml-[5px] -mt-[5px] w-[10px] h-[10px] text-[#DDA63A] drop-shadow-[0_0_6px_rgba(232,193,102,0.9)] transition-all duration-200 ease-out"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9L12 1Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
