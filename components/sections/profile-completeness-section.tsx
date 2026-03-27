'use client';

import React from 'react';
import { FadeUp } from '@/components/motion/fade-up';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { CheckCircle2, Target, User, Edit, Link, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { TextReveal } from '@/components/motion/text-reveal';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export function ProfileCompletenessSection() {
    const t = useTranslations('Index');
    const steps = [
        { label: t('ProfileCompleteness.step1'), icon: User, complete: true },
        { label: t('ProfileCompleteness.step2'), icon: Edit, complete: true },
        { label: t('ProfileCompleteness.step3'), icon: Link, complete: false },
        { label: t('ProfileCompleteness.step4'), icon: ShieldCheck, complete: false },
    ];
    return (
        <SectionWrapper bgVariant="navy" className="py-0 relative overflow-hidden border-b border-white/10 blueprint-border-y z-10" id="profile-completeness">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 blueprint-border-x min-h-[60vh]">
                {/* Text Content: 5 Columns */}
                <div className="col-span-1 lg:col-span-5 border-r border-white/10 flex flex-col justify-center py-24 px-6 md:px-12 bg-navy/20">
                    <FadeUp>
                        <EyebrowLabel>{t('ProfileCompleteness.eyebrow')}</EyebrowLabel>
                        <h2 className="text-display font-sora mb-6 leading-[1.1] text-white">
                            <TextReveal delay={0.1}>
                                {t('ProfileCompleteness.title')}
                            </TextReveal>
                        </h2>
                        <p className="text-body-lg text-text-secondary mb-12 border-l border-sapphire pl-4">
                            {t('ProfileCompleteness.subtitle')}
                        </p>

                        {/* Progress visual */}
                        <div className="w-full bg-surface/30 border border-white/10 p-6 sm:p-8 rounded-lg mb-10 shadow-card">
                             <div className="flex justify-between items-end mb-4">
                               <span className="text-caption font-mono text-cyan uppercase tracking-widest">{t('ProfileCompleteness.statLabel')}</span>
                               <span className="text-display-hero font-sora text-white leading-none">78%</span>
                             </div>
                             <div className="h-2 w-full bg-deep rounded-none overflow-hidden mb-6 border border-white/5">
                               <motion.div 
                                 initial={{ width: 0 }}
                                 whileInView={{ width: '78%' }}
                                 transition={{ duration: 1.5, ease: "easeOut" }}
                                 className="h-full bg-cyan shadow-[0_0_15px_rgba(6,200,220,0.6)]" 
                               />
                             </div>
                             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                               {steps.map((step, i) => (
                                 <div key={i} className={`flex flex-col items-center justify-center gap-2 p-3 border transition-colors ${step.complete ? 'border-cyan/50 bg-cyan/10' : 'border-white/10 bg-deep/50 opacity-60'}`}>
                                   <step.icon className={`w-4 h-4 ${step.complete ? 'text-cyan' : 'text-text-secondary'}`} />
                                   <span className="text-[9px] font-mono uppercase text-text-secondary tracking-tighter">{step.label}</span>
                                 </div>
                               ))}
                             </div>
                        </div>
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
                                Profile_View // 01
                            </div>

                            {/* Holographic Graphic Blend */}
                            <div 
                              className="absolute inset-[-20%] pointer-events-none mix-blend-screen group-hover:scale-105 transition-transform duration-1000"
                              style={{ WebkitMaskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)', maskImage: 'radial-gradient(circle at center, black 35%, transparent 70%)' }}
                            >
                                <Image src="/images/profile-unlock.png" alt="Profile Unlock Metaphor" fill className="object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </SectionWrapper>
    );
}