import React from 'react';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { Badge } from '@/components/ui/badge';
import { PortableText } from '@/components/portable-text';
import { useTranslations } from 'next-intl';

// Generate static params for 'output: export'
export async function generateStaticParams() {
  const locales = ['en', 'pl'];
  const slugs = [
    'end-of-cover-letters',
    'deterministic-matching',
    'salary-transparency',
    'building-brutalist-ui',
  ];
  
  return locales.flatMap((locale) => 
    slugs.map((slug) => ({ 
      locale,
      slug 
    }))
  );
}

import { setRequestLocale, getTranslations } from 'next-intl/server';

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Blog' });

  // Mock fetching logic until Sanity is populated
  const post = {
    title: slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    category: 'Opinion',
    date: 'March 12, 2025',
    author: 'Naitez Team',
    readTime: `4 min ${t('readTime')}`,
    body: [
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'This is a mock blog post body. The real content will be rendered here via PortableText once the Sanity real dataset is connected and populated. The brutalist design continues within the typographic formatting, using large line heights and specific styling for headings and lists.'
          }
        ]
      },
      {
        _type: 'block',
        style: 'h2',
        children: [{ _type: 'span', text: 'The Problem with Resumes' }]
      },
      {
        _type: 'block',
        style: 'normal',
        children: [
          {
            _type: 'span',
            text: 'When we set out to build Naitez, our first observation was that the standard hiring protocol is broken. Candidates spend hours crafting cover letters that are never read, and companies sift through hundreds of irrelevant applications.'
          }
        ]
      }
    ]
  };

  if (!post) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        
        {/* Post Header */}
        <SectionWrapper bgVariant="navy" className="pt-40 pb-16 w-full border-b border-border" hasGrain>
          <div className="max-w-3xl mx-auto px-6">
             <div className="flex items-center gap-4 mb-8">
               <Badge variant="cyan">{post.category}</Badge>
               <span className="text-caption font-mono text-text-secondary">{post.date}</span>
             </div>
             <h1 className="text-display font-sora mb-8 leading-[1.1]">{post.title}</h1>
             
             <div className="flex items-center gap-4 pt-8 border-t border-border">
               <div className="w-12 h-12 rounded-full bg-sapphire/20 border border-sapphire flex items-center justify-center font-sora font-bold text-sapphire-light">
                 {post.author.charAt(0)}
               </div>
               <div>
                 <p className="text-body-strong text-white">{post.author}</p>
                 <p className="text-caption text-text-secondary">{post.readTime} • {t('NaitezHQ')}</p>
               </div>
             </div>
          </div>
        </SectionWrapper>

        {/* Post Content */}
        <SectionWrapper bgVariant="surface" className="py-20 w-full" containerClassName="max-w-3xl mx-auto px-6">
          <article className="prose-custom w-full">
            <PortableText value={post.body} />
          </article>
        </SectionWrapper>

      </main>

      <Footer />
    </div>
  );
}
