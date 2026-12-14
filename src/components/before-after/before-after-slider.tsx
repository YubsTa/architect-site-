'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface BeforeAfterSliderProps {
  /** Finished architecture image — ALWAYS rendered on the LEFT */
  finishedImage: string;
  /** Architectural hand-drawn sketch — ALWAYS rendered on the RIGHT */
  sketchImage: string;
  finishedAlt: string;
  sketchAlt: string;
  initialPosition?: number;
  finishedLabel?: string;
  sketchLabel?: string;
  ariaLabel?: string;
  hintText?: string;
  animateOnMount?: boolean;
  priority?: boolean;
  className?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function BeforeAfterSlider({
  finishedImage,
  sketchImage,
  finishedAlt,
  sketchAlt,
  initialPosition = 50,
  finishedLabel = 'Réalisation',
  sketchLabel = 'Dessin',
  ariaLabel = 'Comparateur interactif entre la réalisation à gauche et le dessin à droite',
  hintText,
  animateOnMount = true,
  priority = false,
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);
  const [position, setPosition] = useState<number>(() => clamp(initialPosition, 5, 95));
  const [isDragging, setIsDragging] = useState(false);
  const [isIntroAnimating, setIsIntroAnimating] = useState(false);

  useEffect(() => {
    if (!animateOnMount) return;
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const target = clamp(initialPosition, 10, 90);
    const startOffset = clamp(target - 14, 15, 85);

    setPosition(startOffset);
    setIsIntroAnimating(true);

    const frameId = window.requestAnimationFrame(() => {
      const timerId = window.setTimeout(() => {
        if (!hasInteractedRef.current) {
          setPosition(target);
        }
      }, 280);

      const endTimerId = window.setTimeout(() => {
        setIsIntroAnimating(false);
      }, 1300);

      return () => {
        window.clearTimeout(timerId);
        window.clearTimeout(endTimerId);
      };
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [animateOnMount, initialPosition]);

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;

    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPosition(clamp(ratio, 0, 100));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    hasInteractedRef.current = true;
    setIsIntroAnimating(false);
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    let next: number | null = null;

    switch (event.key) {
      case 'ArrowLeft':
        next = clamp(position - step, 0, 100);
        break;
      case 'ArrowRight':
        next = clamp(position + step, 0, 100);
        break;
      case 'PageDown':
        next = clamp(position - 10, 0, 100);
        break;
      case 'PageUp':
        next = clamp(position + 10, 0, 100);
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = 100;
        break;
      default:
        return;
    }

    event.preventDefault();
    hasInteractedRef.current = true;
    setIsIntroAnimating(false);
    setPosition(next);
  };

  const transitionClass = isDragging
    ? 'transition-none'
    : isIntroAnimating
      ? 'transition-all duration-1000 ease-architectural'
      : 'transition-all duration-150 ease-out';

  return (
    <div className={cn('w-full', className)}>
      {/* Forced LTR on the visual comparison frame so finished house stays LEFT and sketch stays RIGHT even in Arabic RTL */}
      <div
        ref={containerRef}
        dir="ltr"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          'group relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-border-subtle bg-surface select-none touch-none sm:aspect-[16/10] lg:aspect-[16/9]',
          isDragging ? 'cursor-grabbing' : 'cursor-ew-resize'
        )}
      >
        {/* Base Layer (RIGHT): Architectural hand-drawn sketch */}
        <Image
          src={sketchImage}
          alt={sketchAlt}
          fill
          priority={priority}
          sizes="(max-width: 1280px) 100vw, 1280px"
          draggable={false}
          className="pointer-events-none object-cover"
        />

        {/* Overlay Layer (LEFT): Finished architectural house revealed via clip-path */}
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0', transitionClass)}
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
        >
          <Image
            src={finishedImage}
            alt={finishedAlt}
            fill
            priority={priority}
            sizes="(max-width: 1280px) 100vw, 1280px"
            draggable={false}
            className="pointer-events-none object-cover"
          />
        </div>

        {/* Accessible hidden description of finished image for screen readers */}
        <span className="sr-only">{finishedAlt}</span>

        {/* Visible corner labels */}
        <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between sm:inset-x-6 sm:top-6">
          <span className="rounded-subtle border border-surface/30 bg-ink-primary/70 px-3 py-1.5 font-sans text-caption text-surface backdrop-blur-[2px]">
            {finishedLabel}
          </span>
          <span className="rounded-subtle border border-border-subtle bg-surface/90 px-3 py-1.5 font-sans text-caption text-ink-primary backdrop-blur-[2px]">
            {sketchLabel}
          </span>
        </div>

        {/* Vertical divider line */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-y-0 z-20 w-[1.5px] -translate-x-1/2 bg-surface shadow-[0_0_12px_rgba(34,35,32,0.35)]',
            transitionClass
          )}
          style={{ left: `${position}%` }}
        />

        {/* Circular draggable & keyboard-accessible handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={ariaLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% ${finishedLabel}, ${100 - Math.round(position)}% ${sketchLabel}`}
          onKeyDown={handleKeyDown}
          className={cn(
            'absolute top-1/2 z-30 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink-primary/15 bg-surface text-ink-primary shadow-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary sm:h-12 sm:w-12',
            isDragging ? 'scale-105' : 'group-hover:scale-105',
            transitionClass
          )}
          style={{ left: `${position}%` }}
        >
          <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      {hintText && (
        <p className="mt-3 text-center font-sans text-caption text-ink-secondary">
          {hintText}
        </p>
      )}
    </div>
  );
}
