import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { CookieBanner } from '@/components/layout/cookie-banner';

import { HeroSection } from '@/components/sections/hero-section';
import { ManifestoSection } from '@/components/sections/manifesto-section';
import { HowItWorksSection } from '@/components/sections/how-it-works-section';
import { ForTalentSection } from '@/components/sections/for-talent-section';
import { ForCompaniesSection } from '@/components/sections/for-companies-section';
import { KycTrustSection } from '@/components/sections/kyc-trust-section';
import { ProfileCompletenessSection } from '@/components/sections/profile-completeness-section';
import { StatsBarSection } from '@/components/sections/stats-bar-section';
import { SocialProofSection } from '@/components/sections/social-proof-section';
import { ForFoundersSection } from '@/components/sections/for-founders-section';
import { BlogPreviewSection } from '@/components/sections/blog-preview-section';
import { CTABannerSection } from '@/components/sections/cta-banner-section';

import { client } from '@/sanity/lib/client';
import { LANDING_PAGE_QUERY } from '@/sanity/lib/queries';
import { setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { projectId } from '@/sanity/env';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  let landingPageData = null;

  if (projectId && projectId !== 'dummy-project-id') {
    try {
      landingPageData = await client.fetch(LANDING_PAGE_QUERY);
    } catch (error) {
      console.error('[LANDING_PAGE] Sanity fetch failed:', error);
    }
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        <HeroSection data={landingPageData} />
        <ManifestoSection />
        <HowItWorksSection />
        <ForTalentSection />
        <ForCompaniesSection />
        <KycTrustSection />
        <ForFoundersSection />
        <ProfileCompletenessSection />
        <StatsBarSection />
        <SocialProofSection />
        <BlogPreviewSection />
        <CTABannerSection />
      </main>

      <Footer />
      <CookieBanner />
    </>
  );
}
