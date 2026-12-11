'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';
import { VERTICALS } from '@/data/foundationData';

const STEP_NUMBERS = ['01', '02', '03'];

export default function IntegratedVerticalsSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-white bg-texture-dots-light relative overflow-x-clip">
      <div
        className="absolute top-1/3 -right-24 w-72 h-72 bg-[#193B8A]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -left-24 w-72 h-72 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Left Editorial Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <ScrollReveal animation="fade-right">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 sm:w-8 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  INTEGRATED IMPACT VERTICALS
                </span>
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight mt-2.5">
                From Higher Technical Education to Grassroots CSR
              </h2>

              <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] my-4" />

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Three synergised verticals address every tier of human capital
                development in Eastern India.
              </p>

              <div className="pt-4">
                <Link
                  href="/about#verticals"
                  className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white font-semibold text-xs sm:text-sm px-6 py-2.5 rounded-full shadow-md transition-all"
                >
                  <span>Explore Institutional Synergy</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Open Typographic Ledger Rows (Zero Boxed Cards) */}
          <div className="lg:col-span-8 border-t border-b border-slate-200 divide-y divide-slate-200">
            {VERTICALS.map((v, idx) => {
              const shortName = v.name.replace(' of Technology', '');
              return (
                <ScrollReveal key={v.name} animation="fade-up" delay={idx * 80}>
                  <div className="py-8 sm:py-9 first:pt-6 last:pb-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center group hover:bg-[#F4F7FB]/60 px-2 sm:px-4 rounded-xl transition-colors">
                    {/* Number & Official Logo Column */}
                    <div className="md:col-span-4 flex md:flex-col items-center justify-between md:justify-center gap-4 md:gap-5">
                      <span className="font-sans text-2xl sm:text-3xl font-bold text-[#D6AD60] leading-none md:self-start">
                        {STEP_NUMBERS[idx]}
                      </span>
                      <div className="h-20 sm:h-24 md:h-28 w-full max-w-[180px] sm:max-w-[210px] flex items-center justify-end md:justify-center">
                        <Image
                          src={v.logo}
                          alt={`${v.name} Official Logo`}
                          width={220}
                          height={120}
                          className="max-h-20 sm:max-h-24 md:max-h-28 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    {/* Content & Highlights Column */}
                    <div className="md:col-span-8 space-y-3 border-l-0 md:border-l md:border-slate-200 md:pl-6">
                      <div>
                        <span className="block text-[10px] font-bold tracking-[0.14em] text-[#193B8A] uppercase">
                          {v.category}
                        </span>
                        <h3 className="font-sans text-xl font-bold text-[#0B1B38] mt-1 leading-snug group-hover:text-[#193B8A] transition-colors">
                          {v.name}
                        </h3>
                        <p className="text-[11px] font-semibold text-slate-600 mt-0.5">
                          {v.tagline}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {v.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-1 text-[11px] sm:text-xs text-slate-700">
                        {v.highlights.map((highlight, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2">
                        <Link
                          href="/about#verticals"
                          className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#8E6F3E] hover:text-[#0B1B38] transition-colors group/link"
                        >
                          <span>Learn about {shortName}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider variant="slant-up" fillColor="#0B1B38" accentGold />
    </section>
  );
}
