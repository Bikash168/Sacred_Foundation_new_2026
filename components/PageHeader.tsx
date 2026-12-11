'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import SectionDivider, { DividerVariant } from './SectionDivider';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  bottomShape?: DividerVariant;
  bottomColor?: string;
  accentGold?: boolean;
}

/**
 * Consistent sub-page hero banner matching the portal's deep navy, royal blue, and gold theme,
 * with a configurable SVG bottom transition divider into the first page section.
 */
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  bottomShape = 'curve-concave',
  bottomColor = '#ffffff',
  accentGold = true,
}: PageHeaderProps) {
  return (
    <section className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132C63] to-[#0B1B38] text-white pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
      <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      <div
        className="animate-float-gentle absolute -top-20 right-1/4 w-96 h-96 bg-[#22469E]/30 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="animate-float-gentle absolute -bottom-24 left-10 w-72 h-72 bg-[#D6AD60]/12 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D6AD60]/40 bg-[#0B1B38]/70 backdrop-blur-md text-[10px] sm:text-xs font-bold tracking-[0.16em] text-[#D6AD60] uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#D6AD60] flex-shrink-0" />
            <span>{eyebrow}</span>
          </span>
          <h1 className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-[2.75rem] lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
            {title}
          </h1>
          <div className="w-12 h-[2px] bg-[#D6AD60]" />
          <p className="text-xs sm:text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>

      <SectionDivider
        variant={bottomShape}
        fillColor={bottomColor}
        accentGold={accentGold}
      />
    </section>
  );
}
