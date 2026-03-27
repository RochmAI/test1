'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { FadeUp } from '@/components/motion/fade-up';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { Button } from '@/components/ui/button';
import { useScroll, useTransform, motion } from 'framer-motion';
import { Check } from 'lucide-react';

import { TextReveal } from '@/components/motion/text-reveal';
import Image from 'next/image';
export function ForCompaniesSection() {
  const t = useTranslations('Index');
  const benefits = t.raw('ForCompanies.benefits') as string[];
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const mockupX = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const skew = useTransform(scrollYProgress, [0, 1], [-1, 1]);

  return (
    <SectionWrapper bgVariant="navy" className="py-0 relative overflow-hidden border-b border-white/10 blueprint-border-y z-10" id="for-companies">
      <div ref={ref} className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 blueprint-border-x min-h-[60vh]">

        {/* Mockup / Visual: 7 Columns */}
        <div className="col-span-1 lg:col-span-7 border-r border-white/10 flex items-center justify-center py-24 px-6 relative order-2 lg:order-1 bg-surface-alt/20 group">
          <FadeUp delay={0.2} threshold={0.3} className="w-full h-full absolute inset-0">
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-grid-white/[0.03] mix-blend-overlay pointer-events-none" />

            {/* Architectural Frame */}
            <motion.div 
               style={{ x: mockupX, skewY: skew }}
               className="absolute top-[10%] bottom-[10%] left-[10%] right-[10%] border border-sapphire/30 group-hover:border-sapphire/60 transition-colors duration-500 flex items-center justify-center z-10"
            >
              {/* Corner accents */}
              <div className="absolute -top-1 -left-1 w-2 h-2 border border-sapphire bg-deep" />
              <div className="absolute -top-1 -right-1 w-2 h-2 border border-sapphire bg-deep" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 border border-sapphire bg-deep" />
              <div className="absolute -bottom-1 -right-1 w-2 h-2 border border-sapphire bg-deep" />

              <div className="absolute bottom-4 right-4 text-[10px] font-mono text-sapphire/50 tracking-widest uppercase text-right">
                {t('ForCompanies.caption')}
              </div>

              {/* Holographic Graphic Blend */}
              <div 
                className="absolute inset-[-20%] pointer-events-none mix-blend-screen group-hover:scale-105 transition-transform duration-1000"
                style={{ WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)', maskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)' }}
              >
                <Image src="/images/company-match.png" alt="Company Hiring Metaphor" fill className="object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </motion.div>
          </FadeUp>
        </div>

        {/* Text Content: 5 Columns */}
        <div className="col-span-1 lg:col-span-5 flex flex-col justify-center py-24 px-6 md:px-12 bg-navy/20 order-1 lg:order-2">
          <FadeUp>
            <EyebrowLabel>{t('ForCompanies.eyebrow')}</EyebrowLabel>
            <h2 className="text-display font-sora mb-6 leading-[1.1] text-white">
              <TextReveal delay={0.1}>
                {t('ForCompanies.title1')}
              </TextReveal>
              <br />
              <span className="text-text-secondary">
                <TextReveal delay={0.2}>
                  {t('ForCompanies.title2')}
                </TextReveal>
              </span>
            </h2>
            <p className="text-body-lg text-text-secondary mb-8 border-l border-sapphire pl-4">
              {t('ForCompanies.subtitle')}
            </p>

            <ul className="flex flex-col gap-4 mb-10">
              {benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1 w-1.5 h-1.5 bg-sapphire rounded-full shrink-0" />
                  <span className="text-body text-text-primary">{benefit}</span>
                </li>
              ))}
            </ul>

            <Button variant="secondary" size="lg" href="/pricing">
              {t('ForCompanies.button')}
            </Button>
          </FadeUp>
        </div>
      </div>
    </SectionWrapper>
  );
}
