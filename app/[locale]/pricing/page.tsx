import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, X } from 'lucide-react';
import { FadeUp } from '@/components/motion/fade-up';
import { getMessages, setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Pricing' });
  return (
    <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        {/* Header */}
        <SectionWrapper bgVariant="navy" className="pt-40 pb-20 w-full" hasGrain hasGrid>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <EyebrowLabel className="justify-center flex">{t('eyebrow')}</EyebrowLabel>
            <h1 className="text-display font-sora mt-4 mb-8">{t('title1')} <br /><span className="text-gradient">{t('title2')}</span></h1>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </SectionWrapper>

        {/* Pricing Cards */}
        <SectionWrapper bgVariant="surface" className="py-20 w-full border-t border-border">
          <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto px-6 justify-center">

            {/* Free for Talent */}
            <FadeUp className="flex-1 bg-navy border border-border rounded-2xl p-8 shadow-card flex flex-col relative overflow-hidden group hover:border-sapphire transition-colors duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-glow-sapphire blur-[50px] opacity-20 pointer-events-none" />

              <div className="mb-8">
                <Badge variant="cyan" className="mb-6">{t('talentBadge')}</Badge>
                <h2 className="text-h2 font-sora text-white mb-2">{t('talentTitle')}</h2>
                <p className="text-body text-text-secondary">{t('talentSubtitle')}</p>
              </div>

              <div className="mt-8 pt-8 border-t border-border flex flex-col gap-4 flex-1">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-cyan shrink-0" />
                  <span className="text-body text-text-primary">{t('talentFeature1')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-cyan shrink-0" />
                  <span className="text-body text-text-primary">{t('talentFeature2')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-cyan shrink-0" />
                  <span className="text-body text-text-primary">{t('talentFeature3')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-cyan shrink-0" />
                  <span className="text-body text-text-primary">{t('talentFeature4')}</span>
                </div>
              </div>

              <div className="mt-8 pt-8">
                <Button variant="secondary" size="lg" fullWidth href="https://app.naitez.com/signup">{t('talentButton')}</Button>
              </div>
            </FadeUp>

            {/* Companies - Job Listings */}
            <FadeUp delay={0.2} className="flex-1 bg-surface-alt border border-cyan/50 rounded-2xl p-8 shadow-floating flex flex-col relative overflow-hidden">
              <div className="mb-8 relative z-10">
                <Badge variant="sapphire" className="mb-6">{t('jobTitle')}</Badge>
                <h2 className="text-h2 font-sora text-white mb-2">$20 <span className="text-h4 text-text-secondary">{t('jobPrice')}</span></h2>
                <p className="text-body text-text-secondary">{t('jobSubtitle')}</p>
              </div>

              <div className="mt-8 pt-8 border-t border-border flex flex-col gap-4 flex-1 relative z-10">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature1')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature2')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature3')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature4')}</span>
                </div>
              </div>

              <div className="mt-8 pt-8 relative z-10">
                <Button variant="primary" size="lg" fullWidth href="https://app.naitez.com/signup">{t('jobButton')}</Button>
              </div>
            </FadeUp>

            {/* Companies - Internship Listings */}
            <FadeUp delay={0.4} className="flex-1 bg-surface-alt border border-cyan/50 rounded-2xl p-8 shadow-floating flex flex-col relative overflow-hidden">
              <div className="mb-8 relative z-10">
                <Badge variant="sapphire" className="mb-6">{t('internTitle')}</Badge>
                <h2 className="text-h2 font-sora text-white mb-2">$10 <span className="text-h4 text-text-secondary">{t('internPrice')}</span></h2>
                <p className="text-body text-text-secondary">{t('internSubtitle')}</p>
              </div>

              <div className="mt-8 pt-8 border-t border-border flex flex-col gap-4 flex-1 relative z-10">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature1')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature2')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature3')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-success shrink-0" />
                  <span className="text-body text-white">{t('commonFeature4')}</span>
                </div>
              </div>

              <div className="mt-8 pt-8 relative z-10">
                <Button variant="primary" size="lg" fullWidth href="https://app.naitez.com/signup">{t('internButton')}</Button>
              </div>
            </FadeUp>
          </div>
        </SectionWrapper>

        {/* Additional Info Section */}
        <SectionWrapper bgVariant="navy" className="py-12 w-full border-t border-white/10">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-display font-sora mb-6 text-white">{t('howItWorksTitle')}</h2>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
              {t('howItWorksText')}
            </p>
          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
