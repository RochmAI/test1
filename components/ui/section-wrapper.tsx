import React from 'react';
import { cn } from '@/lib/utils';
import { Grain } from './grain';

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  bgVariant?: 'navy' | 'deep' | 'surface';
  hasGrain?: boolean;
  hasGrid?: boolean;
  containerClassName?: string;
}

export function SectionWrapper({
  as: Component = 'section',
  bgVariant = 'navy',
  hasGrain = false,
  hasGrid = false,
  className,
  containerClassName,
  children,
  ...props
}: SectionWrapperProps) {
  const bgClasses = {
    navy: 'bg-navy',
    deep: 'bg-deep',
    surface: 'bg-surface',
  };

  return (
    <Component
      className={cn(
        'relative overflow-hidden w-full',
        bgClasses[bgVariant],
        hasGrid && 'grid-lines',
        className
      )}
      {...props}
    >
      {hasGrain && <Grain subtle={bgVariant === 'navy'} />}
      
      <div className={cn('section-container relative z-10', containerClassName)}>
        {children}
      </div>
    </Component>
  );
}
