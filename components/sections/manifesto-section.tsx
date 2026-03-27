'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { FadeUp } from '@/components/motion/fade-up';
import { StaggerContainer, StaggerItem } from '@/components/motion/stagger-container';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { ParallaxContainer } from '@/components/motion/parallax-container';

import { TextReveal } from '@/components/motion/text-reveal';

export function ManifestoSection() {
  const t = useTranslations('Index');
  return (
    <SectionWrapper bgVariant="surface" hasGrain className="py-0 border-b border-white/10 blueprint-border-y relative z-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-0 grid grid-cols-1 lg:grid-cols-12 blueprint-border-x min-h-[60vh]">
        
        {/* Left Structural Meta Data */}
        <div className="hidden lg:flex col-span-3 border-r border-white/10 flex-col justify-between py-24 px-8 relative bg-navy/30">
          <div className="text-mono text-xs text-text-secondary tracking-widest uppercase items-center flex gap-2">
            <div className="w-2 h-2 rounded-full border border-cyan" />
            {t('Manifesto.caption')}
          </div>
          <div className="opacity-10 mb-8 w-12 h-12 border-t-2 border-l-2 border-white" />
        </div>

        {/* Content Area */}
        <div className="col-span-1 lg:col-span-9 flex flex-col justify-center py-24 px-6 md:px-12 lg:px-20 bg-surface/50">
          <StaggerContainer staggerDelay={0.2} className="max-w-4xl">
            <StaggerItem>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-navy/50 backdrop-blur-sm mb-12 uppercase tracking-widest text-xs font-mono text-cyan">
                {t('Manifesto.thesisLabel')}
              </div>
            </StaggerItem>

            <StaggerItem>
              <h2 className="text-display font-sora tracking-tight mb-12 text-white">
                <TextReveal delay={0.2} staggerDelay={0.1}>
                  {t('Manifesto.title')}
                </TextReveal>
              </h2>
            </StaggerItem>

            <StaggerItem>
              <p className="text-h4 text-text-secondary max-w-2xl border-l-2 border-sapphire pl-6 py-2 leading-[1.6]">
                {t('Manifesto.subtitle')}
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </SectionWrapper>
  );
}
