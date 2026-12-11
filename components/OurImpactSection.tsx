'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import AnimatedCounter from './AnimatedCounter';
import SectionDivider from './SectionDivider';
import { FOUNDATION_META } from '@/data/foundationData';

export default function OurImpactSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-gradient-to-br from-[#22469E] via-[#1B3A86] to-[#132963] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
      <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      <div
        className="animate-float-gentle absolute -top-24 -right-24 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="animate-float-gentle absolute -bottom-24 -left-24 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-white/35" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-blue-100/85 uppercase">
                OUR IMPACT
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-white/35" />
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-white leading-tight mt-3">
              27 Years of Grassroots Change Across Odisha
            </h2>

            <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto my-4" />

            <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed">
              Verified figures from our work in education, health, environment
              and skill development.
            </p>
          </div>
        </ScrollReveal>

        {/* Borderless Architectural KPI Hairline Matrix (Zero Pill Cards) */}
        <div className="mt-10 sm:mt-14 max-w-5xl mx-auto border-t border-b border-white/20 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3">
          {FOUNDATION_META.stats.map((stat, idx) => (
            <ScrollReveal key={stat.label} animation="fade-up" delay={idx * 60}>
              <div className="py-7 sm:py-9 px-5 text-center border-b xs:border-b border-white/15 lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(n+4)]:border-b-0 xs:[&:nth-child(odd)]:border-r group hover:bg-white/[0.04] transition-colors">
                <span className="block w-8 h-[2px] bg-[#D6AD60]/60 group-hover:w-14 group-hover:bg-[#D6AD60] transition-all duration-300 mx-auto mb-3 rounded-full" />
                <span className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#D6AD60] block leading-none tracking-tight">
                  <AnimatedCounter value={stat.value} />
                </span>
                <span className="text-xs sm:text-sm font-bold text-white block mt-3">
                  {stat.label}
                </span>
                <span className="text-[11px] sm:text-xs text-blue-100/80 block mt-1">
                  {stat.detail}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Centered Gold Pill CTA */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="mt-10 sm:mt-12 text-center">
            <Link
              href="/impact"
              className="btn-shine inline-flex items-center justify-center gap-2 bg-[#D6AD60] hover:bg-[#c89d4c] text-[#0B1B38] font-bold text-xs sm:text-sm px-7 py-3 sm:py-3.5 rounded-full shadow-lg hover:shadow-[#D6AD60]/30 transition-all transform hover:-translate-y-0.5 group"
            >
              <span>Read Impact Stories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>
      </div>

      <SectionDivider variant="slant-down" fillColor="#ffffff" />
    </section>
  );
}
