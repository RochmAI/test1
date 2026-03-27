'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface FadeUpProps extends HTMLMotionProps<'div'> {
  delay?: number;
  duration?: number;
  yOffset?: number;
  threshold?: number;
}

export function FadeUp({
  children,
  delay = 0,
  duration = 0.6,
  yOffset = 40,
  threshold = 0.1,
  ...props
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98], // Snappier bezier curve
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
