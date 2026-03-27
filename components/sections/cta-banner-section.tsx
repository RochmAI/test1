'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { Button } from '@/components/ui/button';
import { FadeUp } from '@/components/motion/fade-up';
import { Grain } from '@/components/ui/grain';

import { TextReveal } from '@/components/motion/text-reveal';

export function CTABannerSection() {
  const t = useTranslations();
  return (
    <SectionWrapper bgVariant="navy" className="py-0 relative overflow-hidden blueprint-border-y border-b-0 z-10">
      <div className="max-w-[1440px] mx-auto blueprint-border-x py-0 flex items-center justify-center min-h-[50vh]">
        
        {/* Full Background Gradient Overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,200,220,0.15)_0%,transparent_70%)] z-0 pointer-events-none" />
        <div className="absolute top-[10%] bottom-[10%] left-[5%] right-[5%] border border-cyan/10 pointer-events-none z-0 flex items-center justify-center">
           {/* Center crosshair */}
           <div className="w-8 h-px bg-cyan/30 absolute mt-[-0.5px]" />
           <div className="h-8 w-px bg-cyan/30 absolute ml-[-0.5px]" />
        </div>
        <Grain subtle className="z-0 mix-blend-overlay opacity-30 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center py-24">
          <FadeUp>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-deep/50 backdrop-blur-sm mb-8 uppercase tracking-widest text-[10px] font-mono text-cyan">
                {t('Index.CTA.eyebrow')}
            </div>
            <h2 className="text-display font-sora text-white leading-[1.1] mb-8">
              <TextReveal delay={0.1}>
                {t('Index.CTA.title1')}
              </TextReveal>
              <br />
              <span className="text-cyan">
                <TextReveal delay={0.2}>
                  {t('Index.CTA.title2')}
                </TextReveal>
              </span>
            </h2>
            <p className="text-body-lg text-text-secondary mb-10 max-w-2xl mx-auto">
              {t('Index.CTA.subtitle')}
            </p>
          </FadeUp>

        <FadeUp delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="ghost" 
            size="lg" 
            href="https://app.naitez.com/signup"
            className="bg-white text-navy border-none hover:bg-white/90 hover:text-navy hover:shadow-glow w-full sm:w-auto"
          >
            {t('Index.CTA.buttonPrimary')}
          </Button>
          <Button
            variant="ghost" 
            size="lg" 
            href="https://app.naitez.com/signup"
            className="border-white/20 text-white hover:bg-white/10 w-full sm:w-auto"
          >
            {t('Index.CTA.buttonSecondary')}
          </Button>
        </FadeUp>
      </div>
      </div>
    </SectionWrapper>
  );
}
