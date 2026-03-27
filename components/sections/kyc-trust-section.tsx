'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { FadeUp } from '@/components/motion/fade-up';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

import { TextReveal } from '@/components/motion/text-reveal';
import Image from 'next/image';
export function KycTrustSection() {
  const t = useTranslations('Index');
  const feature1 = { title: t('KycTrust.feature1Title'), text: t('KycTrust.feature1Text') };
  const feature2 = { title: t('KycTrust.feature2Title'), text: t('KycTrust.feature2Text') };
  const feature3 = { title: t('KycTrust.feature3Title'), text: t('KycTrust.feature3Text') };
    return (
        <SectionWrapper bgVariant="surface" className="py-0 relative overflow-hidden border-b border-white/10 blueprint-border-y z-10" id="kyc-trust">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 blueprint-border-x min-h-[60vh]">
                {/* Text Content: 5 Columns */}
                <div className="col-span-1 lg:col-span-5 border-r border-white/10 flex flex-col justify-center py-24 px-6 md:px-12 bg-navy/20">
                    <FadeUp>
                        <EyebrowLabel>{t('KycTrust.eyebrow')}</EyebrowLabel>
                        <h2 className="text-display font-sora mb-6 leading-[1.1] text-white">
                            <TextReveal delay={0.1}>
                                {t('KycTrust.title')}
                            </TextReveal>
                        </h2>
                        <p className="text-body-lg text-text-secondary mb-8 border-l border-sapphire pl-4">
                            {t('KycTrust.subtitle')}
                        </p>

                        <ul className="flex flex-col gap-6 mb-10">
                            {[feature1, feature2, feature3].map((f, idx) => (
                                <li key={idx} className="flex flex-col gap-1">
                                    <div className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 bg-sapphire rounded-full shrink-0" />
                                        <span className="text-body-strong text-text-primary">{f.title}</span>
                                    </div>
                                    <p className="text-caption text-text-secondary ml-4.5">{f.text}</p>
                                </li>
                            ))}
                        </ul>
                    </FadeUp>
                </div>

                {/* Mockup / Visual: 7 Columns */}
                <div className="col-span-1 lg:col-span-7 relative flex items-center justify-center py-24 px-6 bg-surface/20 overflow-hidden group">
                    <FadeUp delay={0.2} threshold={0.3} className="w-full h-full absolute inset-0">
                        {/* Grid Overlay */}
                        <div className="absolute inset-0 bg-grid-white/[0.02] mix-blend-overlay pointer-events-none" />

                        {/* Architectural Frame */}
                        <div className="absolute top-[10%] bottom-[10%] left-[10%] right-[10%] border border-cyan/20 group-hover:border-cyan/40 transition-colors duration-500 flex items-center justify-center z-10">
                            {/* Corner accents */}
                            <div className="absolute -top-1 -left-1 w-2 h-2 border border-cyan bg-deep" />
                            <div className="absolute -top-1 -right-1 w-2 h-2 border border-cyan bg-deep" />
                            <div className="absolute -bottom-1 -left-1 w-2 h-2 border border-cyan bg-deep" />
                            <div className="absolute -bottom-1 -right-1 w-2 h-2 border border-cyan bg-deep" />

                            <div className="absolute top-4 left-4 text-[10px] font-mono text-cyan/50 tracking-widest uppercase">
                                Security_View // 01
                            </div>

                            {/* Holographic Graphic Blend */}
                            <div 
                              className="absolute inset-[-20%] pointer-events-none mix-blend-screen group-hover:scale-105 transition-transform duration-1000"
                              style={{ WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)', maskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)' }}
                            >
                                <Image src="/images/trust-secure.png" alt="Security Trust Metaphor" fill className="object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </SectionWrapper>
    );
}