import React from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'outline' | 'sapphire' | 'cyan' | 'success' | 'warning' | 'error';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  outline: 'text-text-secondary border-border',
  sapphire: 'text-sapphire-light border-[#1A56DB] bg-[#1A56DB]/10',
  cyan: 'text-cyan border-[#06C8DC] bg-[#06C8DC]/10',
  success: 'text-success border-success bg-success/10',
  warning: 'text-warning border-warning bg-warning/10',
  error: 'text-error border-error bg-error/10',
};

export function Badge({ children, variant = 'outline', className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-sora font-semibold uppercase tracking-wider whitespace-nowrap',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
