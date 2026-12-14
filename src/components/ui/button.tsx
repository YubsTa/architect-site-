import type { ButtonHTMLAttributes } from 'react';
import Link, { type LinkProps } from 'next/link';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE_STYLES =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-medium tracking-[0.015em] transition-colors duration-200 ease-architectural focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-primary disabled:pointer-events-none disabled:opacity-45';

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#222320] text-[#FFFFFF] border border-[#222320] hover:bg-[#B7AA96] hover:border-[#B7AA96] hover:text-[#222320] active:bg-[#9D8F7A] active:border-[#9D8F7A] active:text-[#222320] rounded-subtle',
  secondary:
    'bg-transparent text-[#222320] border border-[#D8D5CE] hover:bg-[#EFECE5] hover:border-[#B7AA96] active:bg-[#E6E2D8] rounded-subtle',
  outline:
    'bg-transparent text-[#222320] border border-[#D8D5CE] hover:bg-[#EFECE5] hover:border-[#B7AA96] active:bg-[#E6E2D8] rounded-subtle',
  ghost:
    'bg-transparent text-[#222320] hover:text-[#77766F] underline-offset-4 hover:underline px-0',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-5 py-2 text-body-sm',
  md: 'min-h-[46px] px-6 py-2.5 text-body-sm',
  lg: 'min-h-[52px] px-7 py-3 text-body-md',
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
