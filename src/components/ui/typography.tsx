import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4';
type HeadingScale = 'display-xl' | 'display-lg' | 'display-md' | 'display-sm';

export interface EditorialHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  scale?: HeadingScale;
}

const HEADING_SCALES: Record<HeadingScale, string> = {
  'display-xl': 'text-display-xl',
  'display-lg': 'text-display-lg',
  'display-md': 'text-display-md',
  'display-sm': 'text-display-sm',
};

export function EditorialHeading({
  as: Tag = 'h2',
  scale = 'display-lg',
  className,
  children,
  ...props
}: EditorialHeadingProps) {
  return (
    <Tag
      className={cn('font-serif font-normal text-ink-primary', HEADING_SCALES[scale], className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

type TextSize = 'lg' | 'md' | 'sm' | 'caption';
type TextTone = 'primary' | 'secondary';

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: TextSize;
  tone?: TextTone;
  as?: 'p' | 'span' | 'div';
}

const TEXT_SIZES: Record<TextSize, string> = {
  lg: 'text-body-lg',
  md: 'text-body-md',
  sm: 'text-body-sm',
  caption: 'text-caption',
};

const TEXT_TONES: Record<TextTone, string> = {
  primary: 'text-ink-primary',
  secondary: 'text-ink-secondary',
};

export function Text({
  size = 'md',
  tone = 'secondary',
  as: Tag = 'p',
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Tag
      className={cn('font-sans', TEXT_SIZES[size], TEXT_TONES[tone], className)}
      {...props}
    >
      {children}
    </Tag>
  );
}
