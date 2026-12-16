'use client';

import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'interactive' | 'input';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], label[for], summary';

function detectCursorInfo(target: EventTarget | null): {
  mode: CursorMode;
  el: HTMLElement | null;
} {
  if (!(target instanceof HTMLElement)) {
    return { mode: 'default', el: null };
  }
  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return { mode: 'input', el: null };
  }
  const interactiveEl = target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
  if (interactiveEl) {
    return { mode: 'interactive', el: interactiveEl };
  }
  return { mode: 'default', el: null };
}

/**
 * Minimal Luxury Glass Ring Desktop Cursor:
 * - Thin 1.25px champagne-gold halo ring with soft warm ambient glow
 * - Crisp 5px royal-plum & gold precision micro-core tracking pointer seamlessly
 * - Velocity-reactive fluid elongation during fast sweeps
 * - Subtle magnetic pull & frosted plum-gold expansion over clickable controls
 * - Single crisp 24K gold click ripple + gentle press squeeze
 * Native OS cursor remains 100% responsive; zero React re-renders during movement.
 */
export function BoutiqueCursor() {
  const [isEnabled, setIsEnabled] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const ringShapeRef = useRef<HTMLDivElement | null>(null);
  const ringVisualRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const dotInnerRef = useRef<HTMLDivElement | null>(null);
  const rippleRef = useRef<HTMLSpanElement | null>(null);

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
    let ringTargetX = -200;
    let ringTargetY = -200;
    let ringX = -200;
    let ringY = -200;
    let dotX = -200;
    let dotY = -200;
    let visible = false;
    let isPressed = false;
    let currentMode: CursorMode = 'default';
    let hoveredEl: HTMLElement | null = null;
    let rafId: number | null = null;

    const clamp = (val: number, min: number, max: number) =>
      Math.min(max, Math.max(min, val));

    const triggerRipple = (x: number, y: number) => {
      const ripple = rippleRef.current;
      if (!ripple) return;
      ripple.style.setProperty('--rx', `${x}px`);
      ripple.style.setProperty('--ry', `${y}px`);
      ripple.classList.remove('boutique-ripple-pop');
      void ripple.offsetWidth;
      ripple.classList.add('boutique-ripple-pop');
    };

    const applyModeStyles = (mode: CursorMode, pressed: boolean) => {
      const root = rootRef.current;
      const ringVisual = ringVisualRef.current;
      const dotInner = dotInnerRef.current;
      if (!root || !ringVisual || !dotInner) return;

      if (mode === 'input') {
        root.style.opacity = '0';
      } else if (visible) {
        root.style.opacity = '1';
      }

      const pressFactor = pressed ? 0.84 : 1;

      if (mode === 'interactive') {
        ringVisual.style.transform = `scale(${1.52 * pressFactor})`;
        ringVisual.style.backgroundColor = 'rgba(114, 1, 86, 0.07)';
        ringVisual.style.backdropFilter = 'blur(1.5px)';
        ringVisual.style.borderColor = 'rgba(231, 192, 101, 0.95)';
        ringVisual.style.boxShadow =
          '0 0 22px rgba(226, 184, 75, 0.36), inset 0 0 12px rgba(114, 1, 86, 0.12)';
        dotInner.style.transform = `scale(${pressed ? 0.5 : 0.6})`;
        dotInner.style.opacity = '0.85';
      } else {
        ringVisual.style.transform = `scale(${1 * pressFactor})`;
        ringVisual.style.backgroundColor = 'rgba(255, 251, 240, 0.03)';
        ringVisual.style.backdropFilter = 'none';
        ringVisual.style.borderColor = 'rgba(216, 168, 68, 0.85)';
        ringVisual.style.boxShadow = '0 0 14px rgba(216, 168, 68, 0.2)';
        dotInner.style.transform = `scale(${pressed ? 0.78 : 1})`;
        dotInner.style.opacity = '1';
      }
    };

    const updateMagneticTarget = () => {
      if (currentMode === 'interactive' && hoveredEl && hoveredEl.isConnected) {
        const rect = hoveredEl.getBoundingClientRect();
        if (rect.width > 0 && rect.width < 260 && rect.height > 0 && rect.height < 120) {
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const pullX = clamp((centerX - mouseX) * 0.2, -6, 6);
          const pullY = clamp((centerY - mouseY) * 0.2, -6, 6);
          ringTargetX = mouseX + pullX;
          ringTargetY = mouseY + pullY;
          return;
        }
      }
      ringTargetX = mouseX;
      ringTargetY = mouseY;
    };

    const tick = () => {
      updateMagneticTarget();

      const dxRing = ringTargetX - ringX;
      const dyRing = ringTargetY - ringY;
      const dxDot = mouseX - dotX;
      const dyDot = mouseY - dotY;

      ringX += dxRing * 0.16;
      ringY += dyRing * 0.16;
      dotX += dxDot * 0.55;
      dotY += dyDot * 0.55;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      if (ringShapeRef.current) {
        if (currentMode === 'default') {
          const speed = Math.hypot(dxRing, dyRing);
          const stretch = Math.min(speed / 95, 0.18);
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
        (Math.abs(dxRing) > 0.18 ||
          Math.abs(dyRing) > 0.18 ||
          Math.abs(dxDot) > 0.18 ||
          Math.abs(dyDot) > 0.18)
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
        ringTargetX = mouseX;
        ringTargetY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
        dotX = mouseX;
        dotY = mouseY;
        visible = true;
        if (rootRef.current) {
          rootRef.current.style.opacity = currentMode === 'input' ? '0' : '1';
        }
      }

      const info = detectCursorInfo(e.target);
      hoveredEl = info.el;
      if (info.mode !== currentMode) {
        currentMode = info.mode;
        applyModeStyles(info.mode, isPressed);
      }

      ensureLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      isPressed = true;
      applyModeStyles(currentMode, true);
      if (currentMode !== 'input') {
        triggerRipple(e.clientX, e.clientY);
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
      hoveredEl = null;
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
      {/* Crisp Click 24K Gold Ripple */}
      <span
        ref={rippleRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 w-10 h-10 rounded-full border-[1.25px] border-[#E7C065] opacity-0 will-change-transform"
        style={{ transform: 'translate3d(-200px, -200px, 0)' }}
      />

      {/* Minimal Luxury Glass Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-200px, -200px, 0)' }}
      >
        <div
          ref={ringShapeRef}
          className="relative -ml-[18px] -mt-[18px] w-9 h-9 flex items-center justify-center"
        >
          <span
            className="absolute inset-0 rounded-full opacity-50 blur-[5px]"
            style={{
              background:
                'radial-gradient(circle, rgba(226,184,75,0.28) 0%, transparent 70%)',
            }}
          />
          <div
            ref={ringVisualRef}
            className="relative w-full h-full rounded-full border-[1.25px] border-[#D8A844]/85 transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out"
            style={{
              backgroundColor: 'rgba(255, 251, 240, 0.03)',
              boxShadow: '0 0 14px rgba(216, 168, 68, 0.2)',
            }}
          />
        </div>
      </div>

      {/* Precision Royal Plum & Gold Micro-Core */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ transform: 'translate3d(-200px, -200px, 0)' }}
      >
        <div
          ref={dotInnerRef}
          className="-ml-[2.5px] -mt-[2.5px] w-[5px] h-[5px] rounded-full bg-[#720156] ring-1 ring-[#FCE8A8]/90 shadow-[0_0_8px_rgba(226,184,75,0.75)] transition-[transform,opacity] duration-150 ease-out"
        />
      </div>
    </div>
  );
}
