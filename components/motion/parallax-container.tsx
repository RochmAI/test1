'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

export interface ParallaxContainerProps {
  children: React.ReactNode;
  speed?: number; // 0.1 (slow), 0.3 (medium), 0.5 (fast). Negative moves up.
  className?: string;
  disabled?: boolean;
}

export function ParallaxContainer({
  children,
  speed = 0.1,
  className,
  disabled = false,
}: ParallaxContainerProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Calculate the movement based on speed. Positive goes down as you scroll up.
  const yOffset = useTransform(scrollYProgress, [0, 1], [-100 * speed, 100 * speed]);

  // Disable on mobile or if reduced motion is preferred
  const shouldDisable = disabled || prefersReducedMotion;

  if (shouldDisable) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className} style={{ perspective: '1000px', overflow: 'hidden' }}>
      <motion.div style={{ y: yOffset }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
