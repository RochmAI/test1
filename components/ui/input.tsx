import React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-12 w-full rounded-md border border-border bg-surface-alt px-4 py-2 text-body text-text-primary outline-none transition-colors placeholder:text-text-secondary disabled:cursor-not-allowed disabled:opacity-50',
          'focus-visible:border-sapphire focus-visible:shadow-card',
          error && 'border-error focus-visible:border-error',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
