'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';
import { ODISHA_DISTRICTS, UN_SDGS } from '@/data/foundationData';

export default function WhereWeWorkSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-white bg-texture-dots-light relative overflow-hidden">
      <div
        className="absolute -top-20 -left-20 w-80 h-80 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-16 sm:space-y-20 lg:space-y-24 relative z-10">
        {/* Part 1: Where We Work (Left Narrative & District Chips, Right Odisha Map Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center max-w-6xl mx-auto">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-5">
            <ScrollReveal animation="fade-right">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                  WHERE WE WORK
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-[1.18] mt-2.5">
                Empowering Communities Across 10 Districts of Odisha
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3.5">
                With a dedicated team of 20 field professionals, Dinabandhu
                Foundation works across 10 vital districts of Odisha — coastal,
                tribal and western — reaching more than{' '}
                <strong className="text-slate-900 font-semibold">
                  200+ villages
                </strong>{' '}
                and positively impacting over{' '}
                <strong className="text-slate-900 font-semibold">
                  10,000+ community members
                </strong>
                .
              </p>

              {/* District Pills */}
              <div className="pt-4">
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#0B1B38] uppercase block mb-3">
                  ACTIVE OPERATIONAL DISTRICTS
                </span>
                <div className="flex flex-wrap gap-2">
                  {ODISHA_DISTRICTS.map((d) => (
                    <span
                      key={d.name}
                      className="px-3.5 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-700 shadow-sm hover:border-[#193B8A] hover:text-[#193B8A] transition-colors"
                    >
                      {d.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5">
                <Link
                  href="/where-we-work"
                  className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 group"
                >
                  <span>Explore District Profiles</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Map Image in Soft Slate Scalloped Frame */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <ScrollReveal animation="fade-left" className="w-full flex justify-center">
              <div className="bg-[#F4F6FA] p-4 sm:p-5 rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-xl rounded-bl-xl border border-slate-200/80 shadow-md max-w-md w-full">
                <div className="relative rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-lg rounded-bl-lg overflow-hidden border border-slate-200 bg-white aspect-[4/3.1] flex items-center justify-center">
                  <Image
                    src="/images/odisha-map.png"
                    alt="Odisha Districts Map with Dinabandhu Foundation Operations"
                    width={520}
                    height={400}
                    className="object-contain w-full h-full"
                  />
                </div>
                <p className="mt-3 text-center text-[11px] text-slate-500 leading-relaxed">
                  Highlighted in red: operational districts across Coastal,
                  Southern Tribal &amp; Western Odisha.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Part 2: Global Standards & State Dreams (UN SDGs) */}
        <div className="max-w-6xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center justify-center gap-3">
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  GLOBAL STANDARDS &amp; STATE DREAMS
                </span>
                <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]" />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl lg:text-[1.85rem] font-bold text-[#0B1B38] leading-snug mt-3">
                Aligned with UN SDGs • Developed Odisha 2036 • Viksit Bharat 2047
              </h3>

              <div className="w-10 h-[2px] bg-[#D6AD60] mx-auto my-4" />
            </div>
          </ScrollReveal>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-slate-200 pt-8">
            {UN_SDGS.map((sdg, idx) => (
              <ScrollReveal key={sdg.sdg} animation="fade-up" delay={idx * 70}>
                <div
                  className="pt-5 border-t-4 space-y-2.5 group"
                  style={{ borderTopColor: sdg.color }}
                >
                  <span
                    className="inline-block text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full text-white shadow-sm"
                    style={{ backgroundColor: sdg.color }}
                  >
                    {sdg.sdg}
                  </span>
                  <h4 className="font-sans text-base font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                    {sdg.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {sdg.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <SectionDivider variant="peaks" fillColor="#FFF1F6" />
    </section>
  );
}
