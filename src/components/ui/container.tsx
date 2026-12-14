import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  narrow?: boolean;
}

export function Container({
  narrow = false,
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 sm:px-8 lg:px-12',
        narrow ? 'max-w-4xl' : 'max-w-editorial',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
