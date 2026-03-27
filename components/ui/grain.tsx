import React from 'react';
import { cn } from '@/lib/utils';

export interface GrainProps extends React.HTMLAttributes<HTMLDivElement> {
  subtle?: boolean;
}

export function Grain({ className, subtle = false, ...props }: GrainProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute inset-0 pointer-events-none z-0',
        subtle ? 'grain-overlay-subtle' : 'grain-overlay',
        className
      )}
      {...props}
    />
  );
}
