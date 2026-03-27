'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { MobileMenu } from './mobile-menu';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = useTranslations('Navigation');
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: t('talent'), href: 'https://app.naitez.com' },
    { title: t('companies'), href: 'https://app.naitez.com' },
    { title: t('founders'), href: '/#for-founders' },
    { title: t('pricing'), href: '/pricing' },
    { title: t('blog'), href: '/blog' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
        isScrolled
          ? 'bg-navy/80 backdrop-blur-md py-3 border-white/10'
          : 'bg-navy/90 backdrop-blur-md py-4 border-white/5'
      )}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-white flex items-center justify-center font-black text-2xl text-navy shrink-0 transition-transform group-hover:scale-105">
            N
          </div>
          <span className="font-sora font-bold text-xl tracking-tight hidden sm:block">
            NAITEZ
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="text-mono text-sm uppercase tracking-widest text-text-secondary hover:text-white transition-colors py-2 relative group"
            >
              {link.title}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-cyan transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4">
            <Button variant="primary" size="sm" href="https://app.naitez.com/signup">
              {t('getStarted')}
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={navLinks}
        translations={{
          login: t('login'),
          getStarted: t('getStarted')
        }}
      />
    </nav>
  );
}
