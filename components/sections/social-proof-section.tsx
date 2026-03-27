'use client';

import { useTranslations } from 'next-intl';

import React from 'react';
import { SectionWrapper } from '@/components/ui/section-wrapper';
import { EyebrowLabel } from '@/components/ui/eyebrow-label';
import { FadeUp } from '@/components/motion/fade-up';
import { ParallaxContainer } from '@/components/motion/parallax-container';

const logos = [
  'Acme Corp', 'GlobalTech', 'Innovate', 'Nexus', 'Stark Ind.', 'Wayne Ent.',
  // Duplicated for marquee effect
  'Acme Corp', 'GlobalTech', 'Innovate', 'Nexus', 'Stark Ind.', 'Wayne Ent.'
];

const testimonials = [
  {
    quote: "Naitez completely flipped how we hire engineers. Instead of sorting through 500 noise applications, we search exactly the skills we need and pitch our roles directly.",
    author: "Sarah J.",
    role: "VP of Engineering at GlobalTech",
    speed: 0.12,
  },
  {
    quote: "I was tired of writing cover letters. On Naitez, I just set my tech stack and my minimum salary. Within a week, I had three interviews lined up from companies I actually wanted to work for.",
    author: "Michael T.",
    role: "Senior Full-Stack Developer",
    speed: 0.05,
  },
  {
    quote: "The deterministic matching is incredible. We know upfront if a candidate's expectations align with our budget before anyone wastes a single minute.",
    author: "Elena R.",
    role: "Head of Talent at Innovate",
    speed: 0.15,
  },
];

import { TextReveal } from '@/components/motion/text-reveal';

export function SocialProofSection() {
  const t = useTranslations('Index');
  const testimonialsData = t.raw('SocialProof.testimonials') as any[];
  const displayMeta = [
    { speed: 0.12 },
    { speed: 0.05 },
    { speed: 0.15 }
  ];
  const enhancedTestimonials = testimonialsData.map((test, i) => ({ ...test, ...displayMeta[i] }));
  return (
    <SectionWrapper bgVariant="navy" className="py-0 relative overflow-hidden border-b border-white/10 blueprint-border-y z-10">
      <div className="max-w-[1440px] mx-auto blueprint-border-x py-server py-24">
        
        <div className="max-w-4xl mx-auto text-center mb-20 px-6">
          <FadeUp>
            <EyebrowLabel className="justify-center flex">{t('SocialProof.eyebrow')}</EyebrowLabel>
            <h2 className="text-display font-sora mt-4 text-white leading-[1.1]">
              <TextReveal delay={0.1}>
                {t('SocialProof.title1')}
              </TextReveal>
              <br />
              <span className="text-text-secondary">
                <TextReveal delay={0.2}>
                  {t('SocialProof.title2')}
                </TextReveal>
              </span>
            </h2>
          </FadeUp>
        </div>

      {/* Infinite Logo Ticker */}
      <div className="w-full relative mb-24 flex overflow-hidden mask-edges">
        <div className="animate-ticker flex whitespace-nowrap gap-16 md:gap-32 items-center opacity-40">
          {logos.map((logo, index) => (
            <span key={index} className="text-h4 font-sora font-bold text-text-secondary uppercase select-none">
              {logo}
            </span>
          ))}
        </div>
      </div>

      {/* Masonry-style Testimonial Grid with Parallax */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-7xl mx-auto px-6">
        {enhancedTestimonials.map((testimonial, idx) => (
           <ParallaxContainer key={idx} speed={testimonial.speed} className={`h-full ${idx === 1 ? 'md:mt-24' : ''}`}>
             <div className="bg-surface rounded-xl p-8 border border-border shadow-card h-full relative group hover:border-sapphire/50 transition-colors duration-300">
               <span className="absolute -top-6 -left-2 text-[80px] font-serif text-sapphire/20 pointer-events-none group-hover:text-cyan/20 transition-colors">"</span>
               <p className="text-body-lg italic text-text-primary mb-8 relative z-10 leading-relaxed">
                 {testimonial.quote}
               </p>
               <div className="flex flex-col border-t border-border pt-6">
                 <span className="text-body-strong text-white font-sora">{testimonial.author}</span>
                 <span className="text-caption text-text-secondary">{testimonial.role}</span>
               </div>
             </div>
           </ParallaxContainer>
        ))}
      </div>

      </div>
      <style jsx>{`
        .mask-edges {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
        .animate-ticker {
          animation: ticker 30s linear infinite;
        }
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </SectionWrapper>
  );
}
