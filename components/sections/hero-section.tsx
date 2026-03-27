'use client';

import React from 'react';
import { ParallaxContainer } from '@/components/motion/parallax-container';
import { FadeUp } from '@/components/motion/fade-up';
import { StaggerContainer, StaggerItem } from '@/components/motion/stagger-container';
import { useScroll, useTransform, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SectionWrapper } from '@/components/ui/section-wrapper';

import { TextReveal } from '@/components/motion/text-reveal';
import { useTranslations } from 'next-intl';

import Image from 'next/image';
import { urlForImage } from '@/sanity/lib/image';
import { projectId } from '@/sanity/env';

export function HeroSection({ data }: { data?: any }) {
  const t = useTranslations('Index');

  const titleString = data?.heroTitle || t('title') || '';
  const subtitleString = data?.heroSubtitle || t('subtitle') || '';
  const heroImageUrl = (data?.heroImage && projectId !== 'dummy-project-id') ? urlForImage(data.heroImage).url() : '/images/hero-abstract.png';

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.4]);
  const mountainY = useTransform(scrollY, [0, 800], [0, -150]);

  return (
    <SectionWrapper
      bgVariant="navy"
      hasGrain
      hasGrid
      className="min-h-[100svh] flex flex-col justify-center pt-20 pb-8 relative border-b border-white/10"
    >
      <ParallaxContainer speed={0.2} className="w-full absolute inset-0 z-0 pointer-events-none overflow-hidden max-w-[1440px] mx-auto">
        <motion.div style={{ y: y1, opacity }} className="absolute inset-0">
          <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-glow-sapphire blur-[120px] rounded-full opacity-30 mix-blend-screen" />
        </motion.div>
      </ParallaxContainer>

      <div className="relative z-10 w-full flex-1 flex flex-col items-center max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 lg:flex-row lg:justify-between">
        
        {/* Left Typography Block */}
        <div className="flex flex-col items-start text-left pb-20 lg:pb-0 max-w-[900px] w-full flex-shrink-0">
          <StaggerContainer staggerDelay={0.15}>
              <h1 className="text-display-hero font-sora tracking-tight mb-8">
                {titleString.split('. ').map((part: string, i: number, arr: string[]) => (
                  <span key={i} className="block overflow-hidden py-1">
                    <TextReveal delay={0.4 + i * 0.2} as="span" className={i % 2 !== 0 ? 'text-gradient' : 'text-white'}>
                      {part + (i === arr.length - 1 ? '' : '. ')}
                    </TextReveal>
                  </span>
                ))}
              </h1>

            <StaggerItem>
              <p className="text-body-lg md:text-[28px] md:leading-[1.4] text-text-secondary max-w-3xl mb-12 border-l-2 border-cyan pl-6 py-2">
                {subtitleString}
              </p>
            </StaggerItem>

            <StaggerItem className="w-full sm:w-auto">
              <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
                <Button variant="primary" size="lg" href="https://app.naitez.com/signup" className="w-full sm:w-auto">
                  {t('buildProfile')}
                </Button>
                <Button variant="secondary" size="lg" href="#how-it-works" className="w-full sm:w-auto">
                  {t('howItWorks')}
                </Button>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
        
        {/* Right Structural Image Block */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="flex flex-1 h-full min-h-[400px] lg:min-h-[500px] w-full relative items-center justify-center lg:pl-12 mt-12 lg:mt-0"
        >
          
          <motion.div 
            style={{ 
              y: mountainY,
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 25%, transparent 65%)', 
              maskImage: 'radial-gradient(ellipse at 50% 50%, black 25%, transparent 65%)' 
            }}
            className="absolute top-1/2 right-[-20%] lg:right-[-25vw] xl:right-[-30vw] -translate-y-1/2 w-[600px] h-[800px] lg:w-[900px] lg:h-[1200px] mix-blend-screen pointer-events-none z-20"
          >
            <Image
              src="/images/hero-mountain-v2.png"
              alt="Mountain Summit Metaphor"
              fill
              className="object-cover opacity-90 hover:opacity-100 scale-100 hover:scale-[1.02] transition-all duration-1000 ease-out object-center"
              priority
              unoptimized
            />
          </motion.div>
        </motion.div>
      </div>

        {/* Scroll Indicator */}
        <FadeUp delay={1.2} duration={1} className="mt-16 md:mt-24">
          <div className="flex flex-col items-center gap-2 text-text-secondary">
            <span className="text-caption uppercase tracking-widest">{t('Hero.scroll')}</span>
            <div className="w-px h-12 bg-gradient-to-b from-sapphire/50 to-transparent animate-scroll-indicator" />
          </div>
        </FadeUp>

      {/* Embedded decorative border overlay for tension */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-horizontal opacity-20" />
    </SectionWrapper>
  );
}
