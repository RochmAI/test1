'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Link } from '@/i18n/routing';

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: Array<{ title: string; href: string }>;
  translations: {
    login: string;
    getStarted: string;
  };
}

export function MobileMenu({ isOpen, onClose, links, translations }: MobileMenuProps) {
  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '-100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="fixed inset-0 z-50 flex flex-col bg-deep/95 backdrop-blur-md px-6 py-8"
        >
          <div className="flex justify-end mb-12">
            <button
              onClick={onClose}
              className="p-2 text-text-secondary hover:text-white transition-colors"
              aria-label="Close menu"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          <nav className="flex flex-col gap-8 items-center justify-center flex-1">
            {links.map((link, idx) => (
              <motion.div
                key={link.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx + 0.2, duration: 0.4 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="text-h2 font-sora text-white hover:text-cyan transition-colors"
                >
                  {link.title}
                </Link>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * links.length + 0.3, duration: 0.4 }}
              className="flex flex-col gap-6 w-full pt-8 border-t border-white/10"
            >
              <Link 
                href="https://app.naitez.com/signup" 
                className="bg-white text-navy font-sora font-bold py-4 rounded-lg text-center text-xl hover:bg-cyan transition-colors"
                onClick={onClose}
              >
                {translations.getStarted}
              </Link>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
