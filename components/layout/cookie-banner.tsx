'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const t = useTranslations('Index.Cookie');

  useEffect(() => {
    // Check if the user has already accepted or dismissed cookies
    const cookieConsent = localStorage.getItem('naitez-cookie-consent');
    if (!cookieConsent) {
      // Small delay so it animates in after initial load
      const timeout = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timeout);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('naitez-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('naitez-cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-surface border border-border rounded-xl shadow-floating p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 backdrop-blur-md">
            <div className="flex-1">
              <h4 className="text-white font-sora font-semibold mb-2">{t('title')}</h4>
              <p className="text-body text-text-secondary">
                {t('description')}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
              <Button variant="ghost" className="flex-1 md:flex-none" onClick={handleDecline}>
                {t('decline')}
              </Button>
              <Button variant="primary" className="flex-1 md:flex-none" onClick={handleAccept}>
                {t('accept')}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
