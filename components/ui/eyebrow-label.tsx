import React from 'react';
import { cn } from '@/lib/utils';

export interface EyebrowLabelProps extends React.HTMLAttributes<HTMLSpanElement> {}

export function EyebrowLabel({ className, children, ...props }: EyebrowLabelProps) {
  return (
    <span
      className={cn(
        'block text-cyan text-eyebrow font-sora font-bold uppercase tracking-[0.15em] mb-4',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
