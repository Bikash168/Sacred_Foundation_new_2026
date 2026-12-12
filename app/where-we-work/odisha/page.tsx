'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Compass, MapPin, ShieldCheck, Sprout, Stethoscope, GraduationCap } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import WhereWeWorkNavBar from '@/components/WhereWeWorkNavBar';
import { ODISHA_DISTRICTS } from '@/data/foundationData';

const ODISHA_ZONES = [
  {
    zone: 'Coastal Odisha & Wetlands',
    districts: 'Bhadrak, Puri, Kendrapara, Balasore',
    focus: 'Cyclone resilience, mangrove conservation, coastal nutrition, and women SHG enterprises.',
  },
  {
    zone: 'Central / Capital Zone',
    districts: 'Khordha (Bhubaneswar HQ)',
    focus: 'Flagship technical education, biotechnology research, and statewide CSR command operations.',
  },
  {
    zone: 'Coastal & Mineral Industrial Belt',
    districts: 'Jagatsinghpur, Jajpur, Ganjam',
    focus: 'Industrial trade skilling, safe drinking water drives, and preventive diagnostic outreach.',
  },
  {
    zone: 'Southern Highlands & Western Drylands',
    districts: 'Koraput, Nuapada',
    focus: 'Tribal agroforestry, rainwater harvesting, watershed restoration, and youth livelihood pathways.',
  },
];

export default function OdishaPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="WHERE WE WORK â€¢ ODISHA"
        title="Odisha: Statewide Grassroots Footprint"
        subtitle="Headquartered in Bhubaneswar since 2022, Dinabandhu Foundation bridges coastal deltas, industrial belts, tribal highlands, and western drylands across 10 districts of Odisha."
        bottomShape="step-gold"
        bottomColor="#1B3A86"
      />

      {/* 1. Statewide Reach Metrics */}
      <section className="pt-8 pb-20 sm:pt-12 sm:pb-24 bg-[#1B3A86] bg-gradient-to-r from-[#22469E] via-[#1B3A86] to-[#132963] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4 md:gap-0 md:divide-x divide-white/20 text-center">
            {[
              { value: '10', label: 'Districts Served', sub: 'Across Coastal & Highland Odisha' },
              { value: '200+', label: 'Villages Reached', sub: 'Sustained Gram Sabha Connect' },
              { value: '20+', label: 'Field Members', sub: 'Dedicated Grassroots Staff' },
              { value: '10,000+', label: 'Community Members', sub: 'Lives Impacted Across Odisha' },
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

      {/* 2. Odisha Map & Regional Presence */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    STATEWIDE STRATEGY
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] leading-tight mt-2">
                  From Bhadrak&rsquo;s Heritage Coast to Koraput&rsquo;s Tribal Highlands
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed pt-2">
                  Odisha encompasses diverse ecological and socio-economic realitiesâ€”from
                  cyclone-prone coastal river deltas to rain-fed western drylands and forested
                  southern highlands. Dinabandhu Foundation designs localized interventions tailored
                  to each district&rsquo;s climate vulnerabilities, livelihood traditions, and health gaps.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                  {ODISHA_ZONES.map((z) => (
                    <div
                      key={z.zone}
                      className="p-4 rounded-xl bg-[#F4F7FB] border border-slate-200/80 space-y-1.5"
                    >
                      <div className="flex items-center gap-2 text-[#193B8A]">
                        <Compass className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                        <h3 className="font-serif text-sm font-bold text-[#0B1B38]">{z.zone}</h3>
                      </div>
                      <span className="text-[11px] font-bold text-[#193B8A] block">
                        {z.districts}
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">{z.focus}</p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    href="/where-we-work/districts-served"
                    className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all"
                  >
                    <span>Explore All {ODISHA_DISTRICTS.length} Districts</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/where-we-work/training-centres"
                    className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/40 transition-all"
                  >
                    <span>Visit Training Centres</span>
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <ScrollReveal animation="fade-left">
                <div className="relative rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden border border-slate-200 bg-[#F4F7FB] aspect-[4/3] flex items-center justify-center shadow-lg">
                  <Image
                    src="/images/odisha-map.png"
                    alt="Official Operational Map of Odisha highlighting Dinabandhu Foundation Districts"
                    width={640}
                    height={500}
                    className="object-contain w-full h-full p-4"
                    priority
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1B38]">
                    <MapPin className="w-3.5 h-3.5 text-[#D6AD60]" />
                    Headquarters: Bhubaneswar, Khordha, Odisha
                  </span>
                  <span className="font-bold text-[#193B8A]">27+ Years of Odisha Impact</span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
        <SectionDivider variant="wave" fillColor="#F4F7FB" />
      </section>

      {/* 3. Three Pillars Across Odisha + Cross Navigation */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E] block">
              INTEGRATED DELIVERY MODEL
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              How Our Three Pillars Operate Statewide
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Stethoscope,
                title: 'Preventive Health Outreach',
                href: '/what-we-do/health',
                desc: 'Mobile health vans, diabetes & hypertension screening, water quality testing, and maternal-child nutrition across Ganjam, Jajpur, Jagatsinghpur, and remote blocks.',
              },
              {
                icon: Sprout,
                title: 'Climate & Ecological Resilience',
                href: '/what-we-do/environment-and-sustainability',
                desc: 'Coastal plantation in Puri & Kendrapara, rainwater harvesting in Nuapada, and agroforestry initiatives across Koraput and northern Odisha.',
              },
              {
                icon: GraduationCap,
                title: 'Technical & Vocational Skilling',
                href: '/what-we-do/skill-development',
                desc: 'Higher technical education in Khordha paired with SkillEM DDU-GKY & PMKVY job-linked vocational hubs in Bhadrak, Balasore, and coastal belts.',
              },
            ].map((item, idx) => (
              <ScrollReveal key={item.title} animation="fade-up" delay={idx * 60}>
                <Link
                  href={item.href}
                  className="block h-full bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-[#193B8A]/40 transition-all space-y-3 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A]">
                    <span>Explore Pillar</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-[#0B1B38] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#D6AD60] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-base font-bold text-white">
                  Partner with Us for District-Level CSR Implementation in Odisha
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Indevin acts as an audited CSR apex integrator for 12AA &amp; 80G compliant grassroots projects.
                </p>
              </div>
            </div>
            <Link
              href="/csr-partnerships"
              className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full whitespace-nowrap transition-all"
            >
              <span>CSR Partnerships</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <WhereWeWorkNavBar currentHref="/where-we-work/odisha" />
        </div>
      </section>
    </div>
  );
}
