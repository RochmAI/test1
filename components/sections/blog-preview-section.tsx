'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { Button } from '@/components/ui/button';
import { FadeUp } from '@/components/motion/fade-up';
import { StaggerContainer, StaggerItem } from '@/components/motion/stagger-container';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { TextReveal } from '@/components/motion/text-reveal';

// Static fallback data (Sanity will replace this in Sprint 4)
const MOCK_POSTS = [
  {
    title: 'The End of the Cover Letter Era',
    excerpt: 'Why generating personalized essays for job applications is a waste of time for both parties.',
    category: 'Opinion',
    slug: 'end-of-cover-letters',
    date: 'March 12, 2025',
    readTime: '4 min read',
  },
  {
    title: 'How Deterministic Matching Transforms Tech Hiring',
    excerpt: 'Behind the scenes of the Naitez algorithm that maps deep tech skills to exact role requirements.',
    category: 'Engineering',
    slug: 'deterministic-matching',
    date: 'March 05, 2025',
    readTime: '6 min read',
  },
  {
    title: 'Salary Transparency: Not Just a Trend',
    excerpt: 'Why hiding compensation details leads to higher drop-off rates and wasted interview cycles.',
    category: 'Market Trends',
    slug: 'salary-transparency',
    date: 'February 28, 2025',
    readTime: '5 min read',
  },
];

export function BlogPreviewSection() {
  const t = useTranslations('Index');
  const localizedPosts = t.raw('BlogPreview.posts') as any[];
  const finalPosts = localizedPosts.map((p, i) => ({ ...p, ...MOCK_POSTS[i] }));
  return (
    <SectionWrapper bgVariant="deep" className="py-0 relative border-b border-white/10 blueprint-border-y z-10" id="blog-preview">
      <div className="max-w-[1440px] mx-auto blueprint-border-x py-24">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 px-6 md:px-12 border-b border-white/10 pb-12">
          <FadeUp className="max-w-2xl">
            <EyebrowLabel>{t('BlogPreview.eyebrow')}</EyebrowLabel>
            <h2 className="text-display font-sora text-white leading-tight mt-4">
              <TextReveal delay={0.1}>
                {t('BlogPreview.title')}
              </TextReveal>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <Button variant="secondary" href="/blog">
              {t('BlogPreview.button')}
            </Button>
          </FadeUp>
        </div>

      <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1440px] mx-auto px-6 md:px-12">
        {finalPosts.map((post) => (
          <StaggerItem key={post.slug} className="h-full">
            <Link href={`/blog/${post.slug}`} className="group h-full flex flex-col">
              <div className="bg-surface border border-border rounded-xl overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:border-sapphire group-hover:shadow-card group-hover:-translate-y-1">
                {/* Image Placeholder */}
                <div className="w-full aspect-[16/9] bg-surface-alt relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-navy to-surface-alt opacity-80" />
                  <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b')] bg-cover bg-center mix-blend-overlay opacity-30" />
                  <Badge variant="sapphire" className="absolute top-4 left-4 z-10">
                    {post.category}
                  </Badge>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-h4 font-sora text-white mb-3 group-hover:text-cyan transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-body text-text-secondary mb-6 flex-1">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                    <span className="text-caption text-text-secondary">{post.date}</span>
                    <span className="text-caption font-mono text-sapphire-light">{post.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
