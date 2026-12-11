'use client';

import React from 'react';
import {
  Binoculars,
  Target,
  Scale,
  HeartHandshake,
  Sprout,
  BookOpenCheck,
  LucideIcon,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface CoreValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const CORE_VALUES: CoreValueItem[] = [
  {
    title: 'Transparency & Accountability',
    description:
      'Transparent, accountable and high-impact deployment of every fund entrusted to us.',
    icon: Scale,
  },
  {
    title: 'Inclusive Progress',
    description:
      'Equal access to world-standard opportunities for rural women, tribal youth and underprivileged segments.',
    icon: HeartHandshake,
  },
  {
    title: 'Sustainability',
    description:
      'Climate action, native afforestation and green skills that keep progress lasting.',
    icon: Sprout,
  },
  {
    title: 'Empowerment Through Learning',
    description:
      'Education and skills that turn potential into dignified, steady livelihoods.',
    icon: BookOpenCheck,
  },
];

export default function MissionVisionSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#0B1B38] bg-texture-dark-grid text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      <div
        className="animate-float-gentle absolute -top-24 -right-24 w-96 h-96 bg-[#1E40AF]/25 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="animate-float-gentle absolute -bottom-24 -left-24 w-96 h-96 bg-[#D6AD60]/12 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Section Heading */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-3">
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#D6AD60] uppercase">
                MISSION &amp; VISION
              </span>
              <span className="w-6 sm:w-8 h-[1px] bg-[#D6AD60]/70" />
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-white leading-tight mt-3">
              What Drives Everything We Do
            </h2>

            <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#3B82F6] mx-auto my-4" />
          </div>
        </ScrollReveal>

        {/* Open Split Editorial Monument for Vision & Mission (Zero Boxed Cards) */}
        <div className="mt-10 sm:mt-12 max-w-5xl mx-auto border-t border-b border-white/15 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {/* Vision */}
          <ScrollReveal animation="fade-right">
            <div className="py-8 md:pr-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D6AD60] text-[#0B1B38] flex items-center justify-center shadow-md flex-shrink-0">
                  <Binoculars className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-[#D6AD60]" />
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#D6AD60] uppercase">
                    OUR VISION
                  </span>
                </div>
              </div>

              <h3 className="font-sans text-xl sm:text-2xl font-bold text-white leading-snug">
                A Developed Odisha by 2036 and a Viksit Bharat by 2047
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-l-2 border-[#D6AD60]/60 pl-4">
                A dream that will not come true through buildings and roads
                alone — but through people, and especially through young people
                who are skilled, confident and ready to lead.
              </p>
            </div>
          </ScrollReveal>

          {/* Mission */}
          <ScrollReveal animation="fade-left">
            <div className="py-8 md:pl-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D6AD60] text-[#0B1B38] flex items-center justify-center shadow-md flex-shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-[1px] bg-[#D6AD60]" />
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#D6AD60] uppercase">
                    OUR MISSION
                  </span>
                </div>
              </div>

              <h3 className="font-sans text-xl sm:text-2xl font-bold text-white leading-snug">
                Bridging World-Standard Education with Grassroots Empowerment
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-l-2 border-[#3B82F6]/60 pl-4">
                Nurturing healthy communities, resilient ecosystems and skilled
                lives across Health, Environment and Skill Development — with
                technical education, vocational training and community welfare.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom 4 Core Values — Borderless Top-Rule Columns */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto">
          <ScrollReveal animation="fade-up" delay={140}>
            <p className="text-center text-[10px] sm:text-[11px] font-bold tracking-[0.22em] text-[#D6AD60] uppercase mb-8">
              OUR CORE VALUES
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <ScrollReveal key={val.title} animation="fade-up" delay={160 + idx * 60}>
                  <div className="pt-5 border-t-2 border-[#D6AD60]/50 hover:border-[#D6AD60] transition-colors group space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#1D4ED8] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform flex-shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-bold text-[#D6AD60]">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="font-sans text-sm sm:text-base font-bold text-white leading-snug">
                      {val.title}
                    </h4>
                    <p className="text-xs text-slate-300/85 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider variant="wave" fillColor="#1B3A86" />
    </section>
  );
}
