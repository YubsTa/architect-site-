import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export type SectionSurface = 'canvas' | 'surface';
export type SectionSpacing = 'compact' | 'default' | 'spacious';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  bordered?: boolean;
}

const SURFACE_STYLES: Record<SectionSurface, string> = {
  canvas: 'bg-canvas',
  surface: 'bg-surface',
};

const SPACING_STYLES: Record<SectionSpacing, string> = {
  compact: 'py-12 md:py-16',
  default: 'py-16 md:py-24',
  spacious: 'py-20 md:py-30',
};

export function Section({
  surface = 'canvas',
  spacing = 'default',
  bordered = false,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        SURFACE_STYLES[surface],
        SPACING_STYLES[spacing],
        bordered && 'border-t border-border-subtle',
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
