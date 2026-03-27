import React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'flex min-h-[120px] w-full rounded-md border border-border bg-surface-alt px-4 py-3 text-body text-text-primary outline-none transition-colors placeholder:text-text-secondary disabled:cursor-not-allowed disabled:opacity-50 resize-y',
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

Textarea.displayName = 'Textarea';
