import type { ButtonHTMLAttributes } from 'react';
import Link, { type LinkProps } from 'next/link';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE_STYLES =
  'inline-flex items-center justify-center gap-2 font-sans font-medium tracking-[0.01em] transition-colors duration-200 ease-architectural focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary disabled:pointer-events-none disabled:opacity-50';

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-ink-primary text-surface hover:bg-[#343631] border border-ink-primary rounded-subtle',
  secondary:
    'bg-accent text-ink-primary hover:bg-accent-dark border border-accent hover:border-accent-dark rounded-subtle',
  outline:
    'bg-transparent text-ink-primary border border-ink-primary/30 hover:border-ink-primary hover:bg-ink-primary/[0.03] rounded-subtle',
  ghost:
    'bg-transparent text-ink-primary hover:text-ink-secondary underline-offset-4 hover:underline px-0',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-body-sm',
  md: 'px-6 py-3 text-body-sm',
  lg: 'px-7 py-3.5 text-body-md',
};

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string
): string {
  return cn(
    BASE_STYLES,
    VARIANT_STYLES[variant],
    variant === 'ghost' ? 'py-1.5 text-body-sm' : SIZE_STYLES[size],
    className
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  'aria-label'?: string;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
