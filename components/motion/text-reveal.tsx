'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ElementType } from 'react';

interface TextRevealProps {
  children: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  staggerDelay?: number;
}

export function TextReveal({
  children,
  as: Component = 'div',
  className,
  delay = 0,
  staggerDelay = 0.04,
}: TextRevealProps) {
  const words = children.split(/(\s+)/);

  return (
    <Component className={cn('relative inline-block', className)}>
      {words.map((word, i) => {
        if (word.trim() === '') {
          return <span key={i} className="inline-block w-[0.25em]">&nbsp;</span>;
        }
        return (
          <span key={i} className="inline-block overflow-hidden align-bottom">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: delay + i * staggerDelay,
              }}
              className="inline-block origin-bottom-left"
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Component>
  );
}
