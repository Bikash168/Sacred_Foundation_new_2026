'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Heart,
  Leaf,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Layers,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { PILLARS } from '@/data/foundationData';

const PILLAR_PHOTOS: Record<
  string,
  Array<{ src: string; title: string; subtitle: string }>
> = {
  health: [
    {
      src: '/images/initiatives/mega-blood-donation.jpg',
      title: 'Mega Blood Donation & Preventive Outreach',
      subtitle:
        'Voluntary blood donation camps with BMC Blood Bank alongside community wellness programs',
    },
    {
      src: '/images/initiatives/swachhta-shramdaan.jpg',
      title: 'Swachhta Clean Campus & Hygiene Drive',
      subtitle: 'Grassroots sanitation and preventive public health mobilization',
    },
  ],
  environment: [
    {
      src: '/images/initiatives/solar-inauguration.jpg',
      title: 'On-Grid Rooftop Solar Power Inauguration',
      subtitle:
        'Decentralized clean solar energy alongside automated composting and MBBR water treatment',
    },
    {
      src: '/images/initiatives/compost-unit.jpg',
      title: 'Automated Composting & Waste Segregation',
      subtitle: 'Converting biomass into organic manure and championing plastic-free campuses',
    },
  ],
  skills: [
    {
      src: '/images/initiatives/bput-research-conclave.jpg',
      title: 'BPUT Research & ODSIC Innovation Conclaves',
      subtitle:
        'Technical engineering conclaves, project competitions, and applied skills excellence',
    },
    {
      src: '/images/initiatives/odisha-womens-conclave.jpg',
      title: 'Women Leadership & Youth Skill Hubs',
      subtitle: 'Garment crafting, upcycling innovation & self-reliance cohorts across Odisha',
    },
  ],
};

function WhatWeDoContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [selectedView, setSelectedView] = useState<'all' | 'health' | 'environment' | 'skills'>(
    tabParam && ['health', 'environment', 'skills'].includes(tabParam)
      ? (tabParam as 'health' | 'environment' | 'skills')
      : 'all'
  );

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['health', 'environment', 'skills'].includes(tab)) {
      setSelectedView(tab as 'health' | 'environment' | 'skills');
    } else if (!tab) {
      setSelectedView('all');
    }
  }, [searchParams]);

  const visiblePillars =
    selectedView === 'all' ? PILLARS : PILLARS.filter((p) => p.id === selectedView);

  const tabMeta: Record<string, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
    health: { label: '01 Health', icon: Heart },
    environment: { label: '02 Environment & Sustainability', icon: Leaf },
    skills: { label: '03 Skill Development', icon: GraduationCap },
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="WHAT WE DO • DINABANDHU FOUNDATION"
        title="Empowering People. Protecting Nature. Building a Healthier Future."
        subtitle="At Dinabandhu Foundation, we believe that a healthier society, a sustainable environment, and a skilled population are the foundations of meaningful development. Our work is centred around three interconnected areas: Health, Environment, and Skill Development. Through awareness initiatives, community engagement, educational activities, and capacity-building programmes, we strive to address essential social challenges and create opportunities for lasting change."
        bottomShape="slant-down"
        bottomColor="#ffffff"
      />

      {/* 2. Sticky Pillar Index Bar */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="flex overflow-x-auto no-scrollbar justify-start sm:justify-center py-2.5 sm:py-3 gap-2 sm:gap-3 px-2">
            <button
              type="button"
              onClick={() => setSelectedView('all')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 flex-shrink-0 ${selectedView === 'all'
                ? 'bg-[#0B1B38] text-[#D6AD60] shadow-lg border border-[#D6AD60]/50 scale-[1.03]'
                : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:bg-blue-50'
                }`}
            >
              <Layers className="w-4 h-4" />
              <span>All 3 Pillars</span>
            </button>

            {PILLARS.map((p) => {
              const isActive = selectedView === p.id;
              const meta = tabMeta[p.id];
              const Icon = meta.icon;

              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedView(p.id as 'health' | 'environment' | 'skills')}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 flex-shrink-0 ${isActive
                    ? 'bg-[#193B8A] text-white shadow-lg shadow-[#193B8A]/25 scale-[1.03]'
                    : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:bg-blue-50'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D6AD60]' : 'text-[#193B8A]'}`} />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Editorial Pillar Sections + Borderless Divided Focus Areas (No Repetitive Cards) */}
      {visiblePillars.map((pillar, pIndex) => {
        const activePhotos = PILLAR_PHOTOS[pillar.id] || PILLAR_PHOTOS.health;
        const isLastPillar = pIndex === visiblePillars.length - 1;
        const nextBg = isLastPillar
          ? '#0B1B38'
          : (pIndex + 1) % 2 === 0
            ? '#F4F7FB'
            : '#ffffff';
        const dividerVariant = isLastPillar
          ? 'slant-up'
          : pIndex === 0
            ? 'wave'
            : 'curve-concave';
        const sectionBg =
          pIndex % 2 === 0
            ? 'bg-[#F4F7FB] bg-texture-grid-light'
            : 'bg-white bg-texture-dots-light';

        return (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`pt-14 pb-24 sm:pt-20 sm:pb-28 ${sectionBg} relative overflow-hidden`}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
              {/* Top Pillar Overview Header (Open Editorial Layout) */}
              <ScrollReveal animation="fade-up">
                <div className="space-y-8">
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-5 pb-6 border-b border-slate-300/70">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                          PILLAR {pillar.pillarNumber}
                        </span>
                        <span className="h-[1px] w-8 bg-[#D6AD60]" />
                      </div>
                      <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
                        {pillar.name}
                      </h2>
                      <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
                        {pillar.shortDesc}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                      <Link
                        href="/get-involved"
                        className="btn-shine bg-[#193B8A] hover:bg-[#0504A5] text-white font-semibold text-xs px-5 py-2.5 rounded-full transition shadow-md"
                      >
                        Support This Pillar
                      </Link>
                      <Link
                        href="/csr-partnerships"
                        className="bg-white hover:bg-blue-50 text-[#0B1B38] font-semibold text-xs px-5 py-2.5 rounded-full border border-[#193B8A]/40 transition"
                      >
                        CSR Collaboration
                      </Link>
                    </div>
                  </div>

                  {/* Open Mission / Vision Split + Field Photos Row */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6 space-y-6">
                      <div className="pl-4 border-l-4 border-[#193B8A] space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#193B8A] block">
                          OUR MISSION
                        </span>
                        <p className="text-xs sm:text-sm md:text-base text-[#0B1B38] font-medium leading-relaxed">
                          {pillar.mission}
                        </p>
                      </div>
                      <div className="pl-4 border-l-4 border-[#D6AD60] space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
                          OUR VISION
                        </span>
                        <p className="text-xs sm:text-sm md:text-base text-[#0B1B38] font-medium leading-relaxed">
                          {pillar.vision}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activePhotos.map((photo, i) => (
                        <figure key={i} className="group space-y-2">
                          <div className="relative aspect-[16/10] w-full bg-[#0B1B38] rounded-2xl overflow-hidden shadow-md border border-slate-200/80">
                            <Image
                              src={photo.src}
                              alt={photo.title}
                              fill
                              sizes="(max-width: 640px) 100vw, 25vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <figcaption>
                            <h4 className="font-serif font-bold text-[#0B1B38] text-xs sm:text-sm group-hover:text-[#193B8A] transition-colors leading-snug">
                              {photo.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                              {photo.subtitle}
                            </p>
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* 8 Focus Areas Rendered as Clean 2-Column Editorial Directory (Zero Boxes!) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-slate-300/80">
                {pillar.focusAreas.map((fa, idx) => (
                  <ScrollReveal
                    key={`${pillar.id}-${fa.number}`}
                    animation="fade-up"
                    delay={idx * 40}
                    className="h-full"
                  >
                    <div className="h-full py-6 border-b border-slate-200/90 space-y-3 group">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-lg sm:text-xl font-bold text-[#D6AD60] flex-shrink-0">
                          {fa.number}
                        </span>
                        <div>
                          <span className="text-[10px] font-mono font-bold text-[#193B8A] uppercase tracking-[0.16em] block">
                            FOCUS AREA {fa.number}
                          </span>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                            {fa.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7 sm:pl-8">
                        {fa.tagline}
                      </p>

                      <ul className="pl-7 sm:pl-8 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-700 pt-1">
                        {fa.initiatives.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <SectionDivider
              variant={dividerVariant}
              fillColor={nextBg}
              accentGold={isLastPillar}
            />
          </section>
        );
      })}

      {/* 4. Bottom Full-Bleed Navy CTA Band */}
      <section className="py-14 sm:py-16 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 flex flex-col lg:flex-row justify-between items-center gap-6 relative z-10">
          <div className="text-center lg:text-left max-w-2xl space-y-2">
            <span className="text-[10px] sm:text-xs text-[#D6AD60] font-bold uppercase tracking-[0.18em] block">
              COLLABORATE WITH US
            </span>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white">
              Partner With Dinabandhu Foundation
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Join our mission across Health, Environment &amp; Sustainability,
              and Skill Development to create measurable, lasting change in
              communities.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 flex-shrink-0">
            <Link
              href="/get-involved"
              className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#e3be74] text-[#0B1B38] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg transition-all"
            >
              <span>Get Involved</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs uppercase tracking-wider px-6 py-3 rounded-full border border-white/25 transition-all"
            >
              <span>About Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function WhatWeDoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0B1B38] text-sm font-medium">
          Loading focus areas...
        </div>
      }
    >
      <WhatWeDoContent />
    </Suspense>
  );
}
