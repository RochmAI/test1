import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { FadeUp } from '@/components/motion/fade-up';
import { ContactForm } from '@/components/forms/contact-form';
import { getMessages, setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Contact' });
  return (
    <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        <SectionWrapper bgVariant="navy" className="pt-40 pb-20 w-full" hasGrain hasGrid>
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left side: Text & Info */}
            <FadeUp>
              <EyebrowLabel>{t('eyebrow')}</EyebrowLabel>
              <h1 className="text-display font-sora mt-4 mb-8">{t('title')}</h1>
              <p className="text-body-lg text-text-secondary max-w-lg mb-12">
                {t('subtitle')}
              </p>

              <div className="flex flex-col gap-8">
                <div>
                  <h4 className="text-h4 font-sora text-white mb-2">{t('general')}</h4>
                  <a href="mailto:hello@naitez.com" className="text-body text-cyan hover:underline underline-offset-4">hello@naitez.com</a>
                </div>
                <div>
                  <h4 className="text-h4 font-sora text-white mb-2">{t('support')}</h4>
                  <a href="mailto:support@naitez.com" className="text-body text-cyan hover:underline underline-offset-4">support@naitez.com</a>
                </div>
                <div>
                  <h4 className="text-h4 font-sora text-white mb-2">{t('office')}</h4>
                  <address className="text-body text-text-secondary not-italic">
                    123 Innovation Drive<br />
                    Tech District<br />
                    Warsaw, Poland 00-001
                  </address>
                </div>
              </div>
            </FadeUp>

            {/* Right side: Contact Form */}
            <FadeUp delay={0.2} className="bg-surface border border-border rounded-2xl p-8 shadow-card w-full max-w-xl mx-auto lg:mx-0">
              <h3 className="text-h3 font-sora text-white mb-6">{t('formTitle')}</h3>
              <ContactForm />
            </FadeUp>

          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
