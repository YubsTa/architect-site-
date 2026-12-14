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
        'inline-flex items-center rounded-subtle border px-2.5 py-0.5 font-sans text-[11px] font-medium tracking-[0.04em]',
        tone === 'neutral'
          ? 'border-[#D8D5CE] bg-[#F7F6F2] text-[#77766F]'
          : 'border-[#B7AA96] bg-[#EFECE5] text-[#222320]',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
