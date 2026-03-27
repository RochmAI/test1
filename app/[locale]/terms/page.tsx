import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Terms' });
  return (
    <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        <SectionWrapper bgVariant="navy" className="pt-40 pb-20 w-full border-b border-border" hasGrain>
          <div className="max-w-3xl mx-auto px-6">
             <EyebrowLabel>{t('eyebrow')}</EyebrowLabel>
             <h1 className="text-display font-sora mt-4 mb-4">{t('title')}</h1>
             <p className="text-body text-text-secondary">{t('updated')}: March 2025</p>
          </div>
        </SectionWrapper>

        <SectionWrapper bgVariant="surface" className="py-20 w-full" containerClassName="max-w-3xl mx-auto px-6">
          <article className="prose-custom w-full text-text-secondary space-y-6">
            <h2 className="text-h2 font-sora text-white mb-4 mt-8">{t('section1Title')}</h2>
            <p>
              {t('section1Text')}
            </p>

            <h2 className="text-h2 font-sora text-white mb-4 mt-8">{t('section2Title')}</h2>
            <p>
              {t('section2Text')}
            </p>
            
            <h2 className="text-h2 font-sora text-white mb-4 mt-8">{t('section3Title')}</h2>
            <p>
              {t('section3Text')}
            </p>
          </article>
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
