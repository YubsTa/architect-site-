import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent';
}

export function Badge({
  tone = 'neutral',
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-subtle border px-2.5 py-1 font-sans text-caption',
        tone === 'neutral'
          ? 'border-border-subtle bg-surface text-ink-secondary'
          : 'border-accent/60 bg-accent/15 text-ink-primary',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
