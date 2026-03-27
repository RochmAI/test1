'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface PageTransitionWrapperProps {
  children: React.ReactNode;
  idKey: string;
}

export function PageTransitionWrapper({ children, idKey }: PageTransitionWrapperProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={idKey}
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, filter: 'blur(10px)' }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="will-change-transform will-change-[filter]"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
