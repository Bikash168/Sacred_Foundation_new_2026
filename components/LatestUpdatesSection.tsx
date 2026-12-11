'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface UpdateCard {
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

const UPDATE_CARDS: UpdateCard[] = [
  {
    badge: 'IMPACT',
    title: '2,000+ Young People Trained in Green Skills',
    description:
      'Across Odisha, young people have learned clean energy, water conservation, waste recycling and ecological livelihoods — building a more inclusive and sustainable future.',
    ctaLabel: 'Read impact stories',
    href: '/impact',
  },
  {
    badge: 'MEDIA CORNER',
    title: 'From the Field: 50+ Photographs',
    description:
      'Browse real photographs of our field teams, doctors, youth skilling workshops and coastal afforestation drives in rural communities.',
    ctaLabel: 'Explore the gallery',
    href: '/media?tab=gallery',
  },
  {
    badge: 'RESOURCES',
    title: 'Annual Reports & CSR Compliance',
    description:
      'Review our legal status, CSR compliance information and annual reports — our commitment to transparent, accountable governance.',
    ctaLabel: 'View resources',
    href: '/media?tab=reports',
  },
];

export default function LatestUpdatesSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
      <div
        className="absolute -top-20 left-1/4 w-72 h-72 bg-[#2563EB]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10 space-y-12">
        {/* Header Row */}
        <ScrollReveal animation="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 max-w-6xl mx-auto">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 sm:w-8 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  LATEST UPDATES
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight">
                Stories, Updates &amp; Resources
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Recent highlights from our work and the resources behind our
              commitment to transparency.
            </p>
          </div>
        </ScrollReveal>

        {/* Newspaper Editorial Dispatch Rows (Zero Uniform Card Boxes) */}
        <div className="max-w-6xl mx-auto border-t border-b border-slate-300/80 divide-y divide-slate-300/80">
          {UPDATE_CARDS.map((card, idx) => (
            <ScrollReveal key={card.title} animation="fade-up" delay={idx * 70}>
              <div className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center hover:bg-white/75 px-3 sm:px-5 rounded-xl transition-colors group">
                <div className="lg:col-span-2">
                  <span className="inline-block bg-[#EEF4FF] border border-[#193B8A]/20 text-[#193B8A] text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full">
                    {card.badge}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <h3 className="font-sans text-lg sm:text-xl font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                    {card.title}
                  </h3>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0504A5] transition-colors group/link"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <SectionDivider variant="curve-concave" fillColor="#0B1B38" accentGold />
    </section>
  );
}
