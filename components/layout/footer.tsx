import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { NewsletterForm } from '@/components/forms/newsletter-form';

export function Footer() {
  const t = useTranslations('Footer');
  const n = useTranslations('Navigation');
  const nf = useTranslations('Newsletter');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-deep border-t border-border pt-20 pb-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-h4 font-sora font-bold text-white tracking-tight mb-4 block">
              Naitez
            </Link>
            <p className="text-text-secondary text-body mb-6">
              {t('tagline')}
            </p>
            <h4 className="text-white text-xs font-mono uppercase tracking-widest mb-4">{nf('title')}</h4>
            <NewsletterForm />
          </div>

          {/* Links: Platform */}
          <div>
            <h4 className="text-white font-sora font-semibold mb-6">{t('platform')}</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/#for-talent" className="text-text-secondary hover:text-cyan transition-colors">{n('talent')}</Link></li>
              <li><Link href="/#for-companies" className="text-text-secondary hover:text-cyan transition-colors">{n('companies')}</Link></li>
              <li><Link href="/#for-founders" className="text-text-secondary hover:text-cyan transition-colors">{n('founders')}</Link></li>
              <li><Link href="/pricing" className="text-text-secondary hover:text-cyan transition-colors">{n('pricing')}</Link></li>
            </ul>
          </div>

          {/* Links: Resources */}
          <div>
            <h4 className="text-white font-sora font-semibold mb-6">{t('resources')}</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/blog" className="text-text-secondary hover:text-cyan transition-colors">{n('blog')}</Link></li>
              <li><Link href="/about" className="text-text-secondary hover:text-cyan transition-colors">{t('about')}</Link></li>
              <li><Link href="/contact" className="text-text-secondary hover:text-cyan transition-colors">{t('contact')}</Link></li>
            </ul>
          </div>

          {/* Languages & Legal */}
          <div>
            <h4 className="text-white font-sora font-semibold mb-6">{t('language')}</h4>
            {/* Simple static placeholder for language switcher */}
            <ul className="flex flex-col gap-4">
              <li><Link href="/" locale="en" className="text-text-secondary hover:text-white transition-colors">English</Link></li>
              <li><Link href="/" locale="pl" className="text-text-secondary hover:text-cyan transition-colors">Polski</Link></li>
              <li><Link href="/" locale="de" className="text-text-secondary hover:text-cyan transition-colors">Deutsch</Link></li>
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-caption text-text-secondary">
            &copy; {currentYear} Naitez. {t('rights')}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-caption text-text-secondary hover:text-white transition-colors">{t('privacy')}</Link>
            <Link href="/terms" className="text-caption text-text-secondary hover:text-white transition-colors">{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
