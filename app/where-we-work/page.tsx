'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { ODISHA_DISTRICTS } from '@/data/foundationData';

export default function WhereWeWorkPage() {
  const [selectedDistrict, setSelectedDistrict] = useState(ODISHA_DISTRICTS[0].name);

  const activeDistrictData =
    ODISHA_DISTRICTS.find((d) => d.name === selectedDistrict) || ODISHA_DISTRICTS[0];

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="GEOGRAPHIC FOOTPRINT • 10 ODISHA DISTRICTS"
        title="Where We Work: Across 10 Districts of Odisha"
        subtitle="Our organization is committed to empowering poor, vulnerable, and marginalized communities across coastal, tribal highland, and western dryland belts of Odisha."
        bottomShape="step-gold"
        bottomColor="#1B3A86"
      />

      {/* 2. Borderless Typographic Metrics Strip */}
      <section className="pt-8 pb-20 sm:pt-12 sm:pb-24 bg-[#1B3A86] bg-gradient-to-r from-[#22469E] via-[#1B3A86] to-[#132963] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4 md:gap-0 md:divide-x divide-white/20 text-center">
            {[
              { value: '10', label: 'Districts Served', sub: 'Coastal to Tribal Highlands' },
              { value: '20+', label: 'Field Members', sub: 'Full-time Grassroots Staff' },
              { value: '200+', label: 'Villages Reached', sub: 'Rural Community Connect' },
              { value: '10,000+', label: 'Community Members', sub: 'Benefited across Odisha' },
            ].map((stat, idx) => (
              <ScrollReveal key={stat.label} animation="fade-up" delay={idx * 60}>
                <div className="px-4 py-3 sm:py-4">
                  <span className="font-serif text-2xl sm:text-4xl font-bold text-[#D6AD60] block leading-none">
                    <AnimatedCounter value={stat.value} />
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-white block mt-2">
                    {stat.label}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-blue-100/80 block mt-0.5 line-clamp-1">
                    {stat.sub}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <SectionDivider variant="slant-down" fillColor="#ffffff" />
      </section>

      {/* 3. Interactive Map Showcase & Open District Dossier */}
      <section id="districts" className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Map Column */}
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                        Official Operational Map of Odisha
                      </h3>
                      <p className="text-xs text-slate-500">
                        Highlighted districts signify active field interventions
                      </p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-[#193B8A] text-white rounded-full whitespace-nowrap shadow-sm">
                      10 Districts
                    </span>
                  </div>

                  <div className="relative rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden border border-slate-200 bg-[#F4F7FB] aspect-[4/3] flex items-center justify-center shadow-md">
                    <Image
                      src="/images/odisha-map.png"
                      alt="Official Map of Odisha highlighting Dinabandhu Foundation Operational Districts"
                      width={600}
                      height={480}
                      className="object-contain w-full h-full p-3"
                      priority
                    />
                  </div>

                  <div>
                    <span className="text-[10px] sm:text-xs font-bold text-[#9A7B3E] uppercase tracking-[0.14em] block mb-2.5">
                      Select a district to view localized initiatives:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ODISHA_DISTRICTS.map((d) => (
                        <button
                          key={d.name}
                          type="button"
                          onClick={() => setSelectedDistrict(d.name)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${selectedDistrict === d.name
                            ? 'bg-[#193B8A] text-white shadow-md scale-105'
                            : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A] hover:text-[#193B8A]'
                            }`}
                        >
                          {d.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Open District Dossier Column */}
            <div className="lg:col-span-6 space-y-6 border-t pt-8 lg:border-t-0 lg:pt-0 lg:border-l lg:border-slate-200 lg:pl-10">
              <ScrollReveal animation="fade-left">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                    <div>
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#9A7B3E]">
                        {activeDistrictData.zone}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] mt-1">
                        {activeDistrictData.name} District
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Operational District • Dinabandhu Foundation Odisha Network
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center flex-shrink-0 shadow-md">
                      <MapPin className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200">
                    <div className="pb-4">
                      <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] uppercase tracking-wider block">
                        Core Strategic Focus
                      </span>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38] mt-1">
                        {activeDistrictData.focus}
                      </h4>
                    </div>

                    <div className="py-4">
                      <span className="text-[10px] sm:text-xs font-bold text-[#9A7B3E] uppercase tracking-wider block">
                        Ground Realities &amp; Context
                      </span>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {activeDistrictData.description}
                      </p>
                    </div>

                    <div className="pt-4 pl-4 border-l-4 border-[#193B8A]">
                      <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] uppercase tracking-wider block">
                        Key Grassroots Interventions
                      </span>
                      <p className="text-xs sm:text-sm text-[#0B1B38] font-medium mt-1">
                        {activeDistrictData.keyWork}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap gap-3">
                    <Link
                      href="/get-involved?type=volunteer"
                      className="btn-shine bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full transition shadow-md"
                    >
                      Volunteer in {activeDistrictData.name}
                    </Link>
                    <Link
                      href="/csr-partnerships"
                      className="bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/50 transition"
                    >
                      Sponsor District Project
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Beneficiary Profile Wide Dark Accent Bar */}
          <ScrollReveal animation="fade-up" delay={100}>
            <div
              id="beneficiaries"
              className="bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white p-6 sm:p-8 rounded-2xl border-l-4 border-l-[#D6AD60] relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
                <div className="lg:col-span-4 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6AD60] block">
                    BENEFICIARY PROFILE
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                    Serving Marginalized &amp; Vulnerable Segments
                  </h3>
                </div>
                <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-slate-200">
                  {[
                    'Rural & Tribal Communities',
                    'Coastal Fisherfolk & Farmers',
                    'Women Self-Help Groups (SHGs)',
                    'Unemployed Rural Youth',
                    'Mothers & Infants in Remote Pockets',
                    'Smallholder Climate-Risk Farmers',
                  ].map((seg) => (
                    <li key={seg} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                      <span>{seg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <SectionDivider variant="peaks" fillColor="#F4F7FB" />
      </section>

      {/* 4. Training Centres Section - Photo-First Editorial Figures */}
      <section
        id="training-centres"
        className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="max-w-2xl space-y-2.5 mb-12">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  SKILL HUBS &amp; HEALTH UNITS
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Training Centres &amp; Field Action Hubs
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Strategically placed across Odisha to ensure practical skill
                imparting and last-mile preventive diagnostic outreach.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {[
              {
                src: '/images/drive/photo_35_Facilities12.JPG',
                tag: 'Central Hub',
                title: 'Bhubaneswar Tech Campus',
                desc: 'Advanced high-tech skilling labs, biotechnology research, and CSR command center.',
              },
              {
                src: '/images/drive/photo_37_IMG_20240229_114035.jpg',
                tag: 'Skill Hub',
                title: 'Bhadrak SkillEM Center',
                desc: 'DDU-GKY and PMKVY trade classrooms, sewing and electrical workshops, computer lab.',
              },
              {
                src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
                tag: 'Mobile Clinic',
                title: 'Southern Coastal Health Van',
                desc: 'Mobile preventive medical diagnostics, water quality testing, and maternal health vans.',
              },
              {
                src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
                tag: 'Agro Hub',
                title: 'Koraput Tribal Agro Hub',
                desc: 'Agroforestry training, organic composting workshops, and native sapling distribution.',
              },
            ].map((hub, idx) => (
              <ScrollReveal key={hub.title} animation="fade-up" delay={idx * 60}>
                <figure className="group space-y-3">
                  <div className="relative aspect-[16/10] w-full bg-[#0B1B38] rounded-2xl overflow-hidden shadow-md border border-slate-200/80">
                    <Image
                      src={hub.src}
                      alt={hub.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold uppercase text-[#0B1B38] bg-[#D6AD60] px-2.5 py-0.5 rounded-full shadow-sm">
                        {hub.tag}
                      </span>
                    </div>
                  </div>
                  <figcaption className="pt-1 border-b border-slate-300/70 pb-4">
                    <h4 className="font-serif font-bold text-[#0B1B38] text-base group-hover:text-[#193B8A] transition-colors">
                      {hub.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {hub.desc}
                    </p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <SectionDivider variant="curve-concave" fillColor="#0B1B38" accentGold />
      </section>

      {/* 5. Partner Institutions - 3-Column Dark Institutional Directory */}
      <section
        id="institutions"
        className="py-14 sm:py-20 bg-[#0B1B38] bg-texture-dark-grid text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <ScrollReveal animation="fade-up">
            <div className="max-w-2xl space-y-2.5 mb-12">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#D6AD60] uppercase">
                  INSTITUTIONAL SYNERGY
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Partner Institutions Under Dinabandhu Foundation
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Three pillars of higher education, vocational skilling, and
                grassroots CSR working together.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/15 border-t border-white/15 pt-8 gap-8 md:gap-0">
            {[
              {
                logo: '/images/trident-logo.png',
                tag: 'Higher Education',
                name: 'Trident Academy of Technology',
                desc: 'Flagship technical college offering UG and PG programs in Engineering, Biotech & Computer Applications (10,000+ graduates).',
              },
              {
                logo: '/images/skillem-logo.png',
                tag: 'Skilling Arm',
                name: 'SkillEM',
                desc: 'Central and State government vocational schemes implementation (DDU-GKY, PMKVY) with verified industry job placement linkages.',
              },
              {
                logo: '/images/indevin-logo.png',
                tag: 'CSR Apex Integrator',
                name: 'Indevin',
                desc: 'Corporate social responsibility vertical managing village health camps, climate afforestation, and transparent impact audits.',
              },
            ].map((inst, idx) => (
              <ScrollReveal key={inst.name} animation="fade-up" delay={idx * 80}>
                <div className={`${idx > 0 ? 'md:pl-8' : ''} ${idx < 2 ? 'md:pr-8' : ''} pt-4 md:pt-0 space-y-4`}>
                  <div className="p-2.5 bg-white rounded-xl inline-flex items-center justify-center shadow h-14 px-5 overflow-hidden">
                    <Image
                      src={inst.logo}
                      alt={`${inst.name} Logo`}
                      width={160}
                      height={44}
                      className="max-h-10 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#D6AD60] uppercase tracking-[0.16em] block">
                      {inst.tag}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white mt-1">
                      {inst.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                      {inst.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
