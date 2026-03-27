'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { CounterAnimation } from '@/components/motion/counter-animation';
import { FadeUp } from '@/components/motion/fade-up';

export function StatsBarSection() {
  const t = useTranslations('Index');
  const stats = [
    {
      value: 12000,
      prefix: '',
      suffix: '+',
      label: t('Stats.verifiedTalent'),
      gradient: 'text-gradient',
    },
    {
      value: 850,
      prefix: '',
      suffix: '+',
      label: t('Stats.hiringCompanies'),
      gradient: 'text-gradient-horizontal',
    },
    {
      value: 94,
      prefix: '',
      suffix: '%',
      label: t('Stats.responseRate'),
      gradient: 'text-gradient',
    },
  ];
  return (
    <SectionWrapper bgVariant="navy" className="py-0 relative border-b border-white/10 blueprint-border-y z-10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 blueprint-border-x">
        {stats.map((stat, idx) => (
          <FadeUp
            key={idx}
            delay={0.2 + idx * 0.2}
            className="flex-1 w-full flex flex-col items-center justify-center py-20 px-6 relative group hover:bg-surface-alt/10 transition-colors duration-500"
          >
            {/* Ambient hover glow */}
            <div className="absolute inset-0 bg-glow-cyan opacity-0 group-hover:opacity-10 blur-3xl transition-opacity duration-500 pointer-events-none" />
            
            <div className="text-[10px] font-mono text-cyan mb-4 uppercase tracking-[0.2em]">
              SYS_METRIC // 0{idx + 1}
            </div>

            <CounterAnimation
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
              className={`text-[80px] lg:text-[100px] font-sora font-medium leading-none block mb-4 text-white`}
            />
            
            <span className="text-body text-text-secondary uppercase tracking-wider">
              {stat.label}
            </span>
          </FadeUp>
        ))}
      </div>
    </SectionWrapper>
  );
}
