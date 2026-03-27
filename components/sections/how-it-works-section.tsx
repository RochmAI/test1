'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeUp } from '@/components/motion/fade-up';
import { StaggerContainer, StaggerItem } from '@/components/motion/stagger-container';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { UserPlus, Target, CheckCircle2, MessageCircle, Search, ShieldCheck, Zap } from 'lucide-react';

import { TextReveal } from '@/components/motion/text-reveal';

export function HowItWorksSection() {
  const t = useTranslations('Index');
  const steps = [
    {
      title: t('HowItWorks.step1Title'),
      description: t('HowItWorks.step1Text'),
      icon: Search,
      color: "cyan"
    },
    {
      title: t('HowItWorks.step2Title'),
      description: t('HowItWorks.step2Text'),
      icon: ShieldCheck,
      color: "sapphire"
    },
    {
      title: t('HowItWorks.step3Title'),
      description: t('HowItWorks.step3Text'),
      icon: Zap,
      color: "white"
    }
  ];

  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <SectionWrapper bgVariant="navy" className="py-0 relative border-b border-white/10 blueprint-border-y z-10" id="how-it-works">
      <div className="max-w-4xl mx-auto px-6 mb-24 relative z-10 text-center">
          <EyebrowLabel className="justify-center flex">{t('HowItWorks.eyebrow')}</EyebrowLabel>
          <h2 className="text-display font-sora mt-4 text-white">
            <TextReveal delay={0.1}>
              {t('HowItWorks.title')}
            </TextReveal>
          </h2>
        </div>
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 blueprint-border-x min-h-[50vh]">

        {/* Left Side: Header & Context */}
        <div className="col-span-1 lg:col-span-4 border-r border-white/10 flex flex-col justify-center py-24 px-6 md:px-12 bg-surface/30">
          <StaggerContainer staggerDelay={0.15}>
            <StaggerItem>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-deep/50 backdrop-blur-sm mb-8 uppercase tracking-widest text-[10px] font-mono text-cyan">
                The Protocol
              </div>
            </StaggerItem>
            <StaggerItem>
              <h2 className="text-display font-sora mb-6 text-white leading-tight">
                <TextReveal delay={0.1}>
                  {`How It Works`}
                </TextReveal>
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="text-body-lg text-text-secondary border-l border-cyan pl-4">
                Three highly integrated steps to flip the tech market in your favor.
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>

        {/* Right Side: Process Steps */}
        <div ref={containerRef} className="col-span-1 lg:col-span-8 flex flex-col justify-center py-24 px-6 md:px-12 relative bg-navy/50">

          {/* Animated Connector Line (Desktop only) */}
          <div className="hidden lg:block absolute top-[50%] left-[5%] right-[5%] h-px bg-white/5 z-0">
            <motion.div
              className="absolute top-0 left-0 h-full bg-cyan shadow-[0_0_10px_rgba(6,200,220,0.8)]"
              style={{ scaleX: pathLength, transformOrigin: 'left' }}
            />
          </div>

          <motion.div style={{ y: cardsY }} className="relative z-10 w-full">
            <StaggerContainer staggerDelay={0.2} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={idx}>
                  <div className="relative bg-surface border border-white/10 p-8 h-full flex flex-col items-start overflow-hidden group hover:border-cyan hover:shadow-glow transition-all duration-300">
                    {/* Top Blueprint Tab Accent */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-cyan/50" />

                    <div className="w-12 h-12 border border-white/20 bg-deep/50 flex items-center justify-center mb-6 relative">
                      <Icon className="w-5 h-5 text-cyan" />
                    </div>

                    <h3 className="text-h4 font-sora text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="text-body text-text-secondary text-sm">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
            </StaggerContainer>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
