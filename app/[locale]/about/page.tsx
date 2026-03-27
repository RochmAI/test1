import React from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { FadeUp } from '@/components/motion/fade-up';
import { ParallaxContainer } from '@/components/motion/parallax-container';
import { getMessages, setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'About' });
  return (
    <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        {/* Intro */}
        <SectionWrapper bgVariant="navy" className="pt-40 pb-20 w-full" hasGrain hasGrid>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <EyebrowLabel className="justify-center flex">{t('eyebrow')}</EyebrowLabel>
            <h1 className="text-display font-sora mt-4 mb-8">{t('title1')} <br /><span className="text-gradient">{t('title2')}</span></h1>
            <p className="text-body-lg text-text-secondary max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </SectionWrapper>

        {/* Story */}
        <SectionWrapper bgVariant="surface" className="py-24 w-full border-t border-border relative overflow-hidden">
          <ParallaxContainer speed={0.1} className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-glow-cyan opacity-20 pointer-events-none rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2">
            <div />
          </ParallaxContainer>
          <div className="max-w-3xl mx-auto px-6 relative z-10">
            <FadeUp>
              <h2 className="text-h2 font-sora text-white mb-6">{t('mission')}</h2>
              <div className="prose-custom text-body-lg text-text-secondary space-y-6">
                <p>
                  For too long, the barrier to entry has relied on noise. Companies post generic requirements, receiving thousands of identical, AI-generated cover letters. Exceptional talent gets buried under an avalanche of unquantifiable fluff.
                </p>
                <p>
                  At Naitez, we believe the solution is structural. By shifting the paradigm from 'active applications' to 'deterministic discovery', we've created a market where technical skills hold absolute currency. You define exactly what you know, your seniority, and your expectations. Our engine does the rest.
                </p>
                <blockquote className="border-l-2 border-sapphire pl-6 my-8 italic text-white text-h4 font-sora">
                  &ldquo;{t('quote')}&rdquo;
                </blockquote>
                <p>
                  Our three-pillar approach connects talent with opportunities: job matching for employment, internship placement for early career growth, and co-founder networking for entrepreneurship. Each interaction begins with a skills-based invitation, not an application.
                </p>
                <p>
                  Trust is built through optional KYC verification, profile completeness tracking, and our block system. Your data stays private until you choose to connect, and verified profiles display KYC badges for added confidence.
                </p>
                <p>
                  We serve three user types: Job Seekers looking for employment/internships, Founders seeking co-founders (requiring KYC), and those doing both. Companies search by skill compatibility and send invitations — reversing the traditional hiring dynamic.
                </p>
                <p>
                  Your profile completeness score (based on photo, bio, skills, portfolio, visibility settings, seeking type, and KYC status) determines your visibility and unlocks features. Block unwanted companies, share your public profile, and control exactly who can find you.
                </p>
              </div>
            </FadeUp>
          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
