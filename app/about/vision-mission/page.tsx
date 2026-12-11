'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Target, CheckCircle2, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';

export default function VisionMissionPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US • VISION & MISSION"
        title="World-Standard Education & Grassroots Socio-Economic Empowerment"
        subtitle="Guided by aggressive positive thinking, academic excellence, honest research, and transparent CSR stewardship."
        bottomShape="curve-convex"
        bottomColor="#ffffff"
      />

      {/* Open Split Vision & Mission */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-300/80">
            {/* Vision Column */}
            <ScrollReveal animation="fade-right">
              <div className="pb-10 md:pb-0 md:pr-10 space-y-5">
                <div className="inline-flex items-center gap-2.5 text-[#193B8A]">
                  <Compass className="w-5 h-5" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em]">DIRECTION</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
                  Our Vision
                </h2>
                <div className="w-12 h-[2px] bg-[#193B8A]" />
                <div className="space-y-5 pt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
                  <p className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <span>
                      To excel in imparting various kinds of education to Indian
                      students, ensuring quality with a delivery mechanism which
                      is world standard.
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <span>
                      To contribute towards raising of income-earning
                      capability and livelihood of rural and urban poor by
                      focusing on skill development with job linkage, including
                      self-employment, and to work towards socio-economic
                      empowerment of the underprivileged in general.
                    </span>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Mission Column */}
            <ScrollReveal animation="fade-left">
              <div className="pt-10 md:pt-0 md:pl-10 space-y-5">
                <div className="inline-flex items-center gap-2.5 text-[#9A7B3E]">
                  <Target className="w-5 h-5" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em]">PURPOSE</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
                  Our Mission
                </h2>
                <div className="w-12 h-[2px] bg-[#D6AD60]" />
                <ul className="space-y-4 pt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To foster holistic excellence in the new generation of
                      students.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To instill in them, the power of aggressive positive
                      thinking, insatiable desire for information and knowledge,
                      a penchant for out-of-the-box ideation and capacity of
                      execution.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To contribute to the society with honesty and integrity
                      through innovative research in the multidisciplinary areas
                      of evolving and upcoming technologies.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To act as an apex integrator ensuring proper spending on
                      CSR funds to achieve the desired impacts in the relevant
                      fields, ensuring transparency.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To become one of the best training organisations for
                      effective implementation of skill development schemes of
                      Central and State Governments.
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <SectionDivider variant="slant-up" fillColor="#F4F7FB" />
      </section>

      {/* Strategic Translation Strip */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
              FROM VISION TO ACTION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
              How Our Mission Comes Alive Across Odisha
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-300/80 border-t border-b border-slate-300/80">
            <div className="py-6 md:pr-8 space-y-2">
              <span className="font-serif text-lg font-bold text-[#193B8A] block">01 • Higher Education</span>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Trident Academy of Technology equips students across Engineering, Biotechnology, and Computer Applications with world-standard academic rigor.
              </p>
            </div>
            <div className="py-6 md:px-8 space-y-2">
              <span className="font-serif text-lg font-bold text-[#193B8A] block">02 • SkillEM Vocational</span>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Government-aligned DDU-GKY &amp; PMKVY skilling centers bridge education and sustainable employment across 10 Odisha districts.
              </p>
            </div>
            <div className="py-6 md:pl-8 space-y-2">
              <span className="font-serif text-lg font-bold text-[#193B8A] block">03 • Indevin CSR Apex</span>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Audited corporate CSR integration powering public health, women&rsquo;s empowerment, primary education, and environmental action.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/about/core-values"
              className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-semibold px-6 py-3 rounded-full shadow-md transition-all"
            >
              <span>Explore Core Values</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/what-we-do"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-semibold px-6 py-3 rounded-full border border-slate-200 transition-all"
            >
              <span>Explore What We Do</span>
            </Link>
          </div>
        </div>

        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
