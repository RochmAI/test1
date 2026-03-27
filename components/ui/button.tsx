import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'text';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  href?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-primary text-white font-sora font-bold border-none transition-all duration-250 hover:scale-[1.03] hover:brightness-110 hover:shadow-glow focus-visible:shadow-glow',
  secondary:
    'bg-surface text-white font-sora font-semibold border border-sapphire transition-colors duration-250 hover:border-cyan hover:bg-surface-alt',
  ghost:
    'bg-transparent text-sapphire font-sora font-semibold border border-sapphire transition-colors duration-250 hover:bg-sapphire hover:text-white',
  danger:
    'bg-error text-white font-sora font-bold border-none transition-colors duration-250 hover:bg-error/90',
  text:
    'bg-transparent text-cyan font-sora font-semibold border-none hover:underline underline-offset-4',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'text-btn px-3 py-1.5 rounded-sm',
  md: 'text-btn px-4 py-2 rounded-md',
  lg: 'text-btn-lg px-6 py-3 rounded-md',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      href,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-flex items-center justify-center relative cursor-pointer outline-none select-none';
    const computedDisabled = disabled || loading;
    const disabledStyles = computedDisabled ? 'opacity-40 pointer-events-none' : '';
    const widthStyles = fullWidth ? 'w-full' : '';

    const combinedClassName = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      widthStyles,
      disabledStyles,
      className
    );

    const innerContent = (
      <>
        {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />}
        {!loading && leftIcon && <span className="mr-2 inline-flex">{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span className="ml-2 inline-flex">{rightIcon}</span>}
      </>
    );

    if (href) {
      if (computedDisabled) {
        return (
          <span className={combinedClassName} aria-disabled="true">
            {innerContent}
          </span>
        );
      }
      return (
        <Link href={href} className={combinedClassName}>
          {innerContent}
        </Link>
      );
    }

    return (
      <button ref={ref} disabled={computedDisabled} className={combinedClassName} {...props}>
        {innerContent}
      </button>
    );
  }
);

Button.displayName = 'Button';
