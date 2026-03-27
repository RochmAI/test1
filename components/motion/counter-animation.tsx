'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useInView, useSpring, useTransform, motion } from 'framer-motion';

export interface CounterAnimationProps {
  value: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function CounterAnimation({
  value,
  duration = 2000,
  className,
  prefix = '',
  suffix = '',
}: CounterAnimationProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  
  // Spring to animate the value smoothly
  const spring = useSpring(0, { duration, bounce: 0 });
  
  // Transform the spring float value to an integer string
  const display = useTransform(spring, (current) => Math.floor(current).toLocaleString());

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <motion.span>{display}</motion.span>
      {suffix}
    </span>
  );
}
