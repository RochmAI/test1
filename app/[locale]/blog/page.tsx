import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { Badge } from '@/components/ui/badge';
import { useTranslations } from 'next-intl';

// Fake Data for build-time until real Sanity connection is provided by User
const MOCK_POSTS = [
  {
    title: 'The End of the Cover Letter Era',
    slug: 'end-of-cover-letters',
    excerpt: 'Why generating personalized essays for job applications is a waste of time for both parties.',
    category: 'Opinion',
    date: 'March 12, 2025',
    readTime: '4 min read',
  },
  {
    title: 'How Deterministic Matching Transforms Tech Hiring',
    slug: 'deterministic-matching',
    excerpt: 'Behind the scenes of the Naitez algorithm that maps deep tech skills to exact role requirements.',
    category: 'Engineering',
    date: 'March 05, 2025',
    readTime: '6 min read',
  },
  {
    title: 'Salary Transparency: Not Just a Trend',
    slug: 'salary-transparency',
    excerpt: 'Why hiding compensation details leads to higher drop-off rates and wasted interview cycles.',
    category: 'Market Trends',
    date: 'February 28, 2025',
    readTime: '5 min read',
  },
  {
    title: 'Building a Brutalist UI in Next.js 15',
    slug: 'building-brutalist-ui',
    excerpt: 'A deep dive into the design system and architecture of the Naitez platform frontend.',
    category: 'Design',
    date: 'February 20, 2025',
    readTime: '8 min read',
  }
];

import { setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function BlogIndexPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Blog' });
  return (
    <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        {/* Blog Header */}
        <SectionWrapper bgVariant="navy" className="pt-40 pb-20 w-full" hasGrain hasGrid>
          <div className="max-w-4xl mx-auto px-6 text-center">
             <EyebrowLabel className="justify-center flex">{t('eyebrow')}</EyebrowLabel>
             <h1 className="text-display font-sora mt-4 mb-8">{t('title1')} <br /><span className="text-gradient">{t('title2')}</span></h1>
             <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
               {t('subtitle')}
             </p>
          </div>
        </SectionWrapper>

        {/* Blog Posts Grid */}
        <SectionWrapper bgVariant="surface" className="py-20 w-full border-t border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1440px] mx-auto px-6 md:px-12">
            {MOCK_POSTS.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group h-full flex flex-col">
                <div className="bg-navy border border-border rounded-xl overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:border-sapphire group-hover:shadow-card group-hover:-translate-y-1">
                  
                  {/* Image Placeholder */}
                  <div className="w-full aspect-[16/9] bg-surface-alt relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-deep to-surface-alt opacity-80" />
                    <Badge variant="cyan" className="absolute top-4 left-4 z-10">
                      {post.category}
                    </Badge>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-h4 font-sora text-white mb-3 group-hover:text-cyan transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-body text-text-secondary mb-6 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                      <span className="text-caption text-text-secondary">{post.date}</span>
                      <span className="text-caption font-mono text-sapphire-light">{post.readTime.replace('read', t('readTime'))}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </SectionWrapper>
      </main>

      <Footer />
    </div>
  );
}
