'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, ArrowRight, Heart, Leaf, GraduationCap } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider, { DividerVariant } from '@/components/SectionDivider';
import { PILLARS } from '@/data/foundationData';

const PILLAR_PHOTOS: Record<
  string,
  Array<{ src: string; title: string; subtitle: string }>
> = {
  health: [
    {
      src: '/images/initiatives/mega-blood-donation.jpg',
      title: 'Mega Blood Donation Camp (NSS & Youth Red Cross)',
      subtitle:
        'Organized with BMC Blood Bank and Sri Satya Sai Seva Organization for community health resilience',
    },
    {
      src: '/images/initiatives/blood-donation-camp-1.jpg',
      title: 'Voluntary Blood Donation & Youth Care Volunteers',
      subtitle: 'Trained student volunteers supporting blood donors and medical teams',
    },
    {
      src: '/images/initiatives/swachhta-shramdaan.jpg',
      title: 'Swachhta Cleanliness & Hygiene Drive',
      subtitle: 'Community sanitation mobilization keeping environments clean and disease-free',
    },
    {
      src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
      title: 'Mobile Diagnostic Clinic in Action',
      subtitle: 'Preventive doctor screenings across coastal hamlets',
    },
  ],
  environment: [
    {
      src: '/images/initiatives/solar-inauguration.jpg',
      title: 'On-Grid Rooftop Solar System Inauguration',
      subtitle:
        'Clean renewable solar installation inaugurated by Chairperson Smt. Smitarani Panigrahi',
    },
    {
      src: '/images/initiatives/compost-unit.jpg',
      title: 'Automated Organic Composting Machine',
      subtitle: 'Zero-waste organic biomass conversion into eco-friendly agricultural compost',
    },
    {
      src: '/images/initiatives/stp-water-plant.jpg',
      title: 'Sewage Treatment Plant (MBBR & UV Recycling)',
      subtitle: 'Advanced biofilm & UV wastewater treatment supporting water conservation',
    },
    {
      src: '/images/initiatives/waste-segregation-bins.jpg',
      title: 'Dry, Wet & Plastic Source Waste Segregation',
      subtitle: 'Three-stream recycling culture across campus and rural awareness drives',
    },
    {
      src: '/images/initiatives/greenhouse-saffron.jpg',
      title: 'Climate-Controlled Saffron & Exotic Crop Green House',
      subtitle: 'Protected agricultural innovation advancing resource efficiency',
    },
    {
      src: '/images/initiatives/polyhouse-organic.jpg',
      title: 'Medicinal & Organic Poly House Cultivation',
      subtitle: 'Sustainable horticulture for medicinal flora, orchids & organic produce',
    },
  ],
  skills: [
    {
      src: '/images/initiatives/bput-research-conclave.jpg',
      title: 'BPUT Research Conclave 2023 at Trident Campus',
      subtitle:
        'Uniting faculty, technical students, and industry mentors in applied engineering innovation',
    },
    {
      src: '/images/initiatives/odsic-project-competition.jpg',
      title: 'ODSIC 2024 Diploma Students Project Competition',
      subtitle: 'Hands-on technical prototyping & innovation awards for emerging engineers',
    },
    {
      src: '/images/initiatives/trash-to-craft.jpg',
      title: 'Best-Out-Of-Waste Creative Upcycling Showcase',
      subtitle: 'Youth developing sustainable green-design fashion & recycled prototypes',
    },
    {
      src: '/images/initiatives/odisha-womens-conclave.jpg',
      title: 'Odisha Women’s Conclave Youth Leadership',
      subtitle: 'Women and youth leaders participating in state-level empowerment forums',
    },
  ],
};

const PILLAR_LINKS: Array<{
  id: 'health' | 'environment' | 'skills';
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  headerShape: DividerVariant;
  midShape: DividerVariant;
  footerShape: DividerVariant;
}> = [
  {
    id: 'health',
    label: 'Health',
    href: '/what-we-do/health',
    icon: Heart,
    headerShape: 'wave',
    midShape: 'slant-down',
    footerShape: 'curve-concave',
  },
  {
    id: 'environment',
    label: 'Environment and Sustainability',
    href: '/what-we-do/environment-and-sustainability',
    icon: Leaf,
    headerShape: 'curve-convex',
    midShape: 'peaks',
    footerShape: 'step-gold',
  },
  {
    id: 'skills',
    label: 'Skill Development',
    href: '/what-we-do/skill-development',
    icon: GraduationCap,
    headerShape: 'slant-up',
    midShape: 'curve-concave',
    footerShape: 'wave',
  },
];

interface PillarDetailViewProps {
  pillarId: 'health' | 'environment' | 'skills';
}

export default function PillarDetailView({ pillarId }: PillarDetailViewProps) {
  const pillar = PILLARS.find((p) => p.id === pillarId) || PILLARS[0];
  const meta = PILLAR_LINKS.find((l) => l.id === pillarId) || PILLAR_LINKS[0];
  const photos = PILLAR_PHOTOS[pillarId] || PILLAR_PHOTOS.health;

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow={`WHAT WE DO • PILLAR ${pillar.pillarNumber}`}
        title={pillar.name}
        subtitle={pillar.shortDesc}
        bottomShape={meta.headerShape}
        bottomColor="#ffffff"
      />

      {/* 2. Mission, Vision & Action Documentation Split */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Mission, Vision & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal animation="fade-right">
                <div className="space-y-6">
                  <div className="pl-4 border-l-4 border-[#193B8A] space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#193B8A] block">
                      OUR MISSION
                    </span>
                    <p className="text-xs sm:text-sm md:text-base text-[#0B1B38] font-medium leading-relaxed">
                      {pillar.mission}
                    </p>
                  </div>

                  <div className="pl-4 border-l-4 border-[#D6AD60] space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
                      OUR VISION
                    </span>
                    <p className="text-xs sm:text-sm md:text-base text-[#0B1B38] font-medium leading-relaxed">
                      {pillar.vision}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href="/get-involved"
                      className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white font-semibold text-xs px-5 py-2.5 rounded-full transition shadow-md"
                    >
                      <span>Support {meta.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/csr-partnerships"
                      className="inline-flex items-center gap-2 bg-[#F4F7FB] hover:bg-blue-50 text-[#0B1B38] font-semibold text-xs px-5 py-2.5 rounded-full border border-[#193B8A]/30 transition"
                    >
                      <span>CSR Collaboration</span>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Field Documentation Photos */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {photos.map((photo, idx) => (
                <ScrollReveal key={photo.title} animation="fade-up" delay={idx * 70}>
                  <figure className="group space-y-2.5">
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
                      <h3 className="font-serif font-bold text-[#0B1B38] text-xs sm:text-sm group-hover:text-[#193B8A] transition-colors leading-snug">
                        {photo.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                        {photo.subtitle}
                      </p>
                    </figcaption>
                  </figure>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        <SectionDivider variant={meta.midShape} fillColor="#F4F7FB" />
      </section>

      {/* 3. 8 Dedicated Focus Areas Numbered Editorial Directory */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
              <span>GROUND-LEVEL INTERVENTIONS</span>
              <span className="h-[1px] w-7 bg-[#D6AD60]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              8 Focus Areas Under {pillar.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Comprehensive community campaigns, training drives, and measurable village outreach across Odisha.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-slate-300/80">
            {pillar.focusAreas.map((fa, idx) => (
              <ScrollReveal
                key={fa.number}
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

          {/* Cross-navigation to other 2 What We Do pillars */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-300/60">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A7B3E]">
              Explore All Focus Pillars:
            </span>
            <div className="flex flex-wrap gap-2.5">
              {PILLAR_LINKS.map((link) => {
                const Icon = link.icon;
                const isCurrent = link.id === pillarId;
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      isCurrent
                        ? 'bg-[#0B1B38] text-[#D6AD60] shadow-sm'
                        : 'bg-white text-[#0B1B38] border border-slate-200 hover:border-[#193B8A] hover:text-[#193B8A]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <SectionDivider variant={meta.footerShape} fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
