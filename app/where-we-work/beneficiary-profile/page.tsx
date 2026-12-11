'use client';

import React from 'react';
import Link from 'next/link';
import {
  Users,
  Anchor,
  HeartHandshake,
  GraduationCap,
  Baby,
  Sprout,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import WhereWeWorkNavBar from '@/components/WhereWeWorkNavBar';
import { UN_SDGS } from '@/data/foundationData';

const BENEFICIARY_SEGMENTS = [
  {
    icon: Users,
    title: 'Rural & Tribal Communities',
    districts: 'Koraput, Nuapada, Bhadrak & Interior Blocks',
    need: 'Limited access to formal financial credit, preventive clinics, and sustainable market value chains.',
    intervention:
      'Participatory agroforestry, non-timber forest produce value addition, clean water testing, and mobile health outreach.',
  },
  {
    icon: Anchor,
    title: 'Coastal Fisherfolk & Farmers',
    districts: 'Puri, Kendrapara, Balasore, Jagatsinghpur',
    need: 'Frequent cyclones, salinity intrusion, seasonal livelihood disruption, and storm vulnerability.',
    intervention:
      'Coastal mangrove & native tree plantation, disaster resilience training, and climate-resilient livelihood diversification.',
  },
  {
    icon: HeartHandshake,
    title: 'Women Self-Help Groups (SHGs)',
    districts: 'Puri, Bhadrak, Kendrapara, Ganjam',
    need: 'Need for steady household supplementary income, tailoring skills, and market linkages for artisanal products.',
    intervention:
      'Producer collectives, cooperative enterprises, tailoring & handicraft value-addition training, and micro-enterprise support.',
  },
  {
    icon: GraduationCap,
    title: 'Unemployed Rural Youth',
    districts: 'Bhadrak, Khordha, Balasore, Jajpur, Ganjam',
    need: 'Migration pressure due to lack of industry-aligned vocational certification and digital literacy.',
    intervention:
      'SkillEM DDU-GKY & PMKVY trade courses, electrical/solar/digital readiness labs, and verified employer placement.',
  },
  {
    icon: Baby,
    title: 'Mothers & Infants in Remote Pockets',
    districts: 'Ganjam, Jagatsinghpur, Koraput, Nuapada',
    need: 'Anaemia, nutritional deficiencies, unsafe drinking water, and delayed antenatal or infant care.',
    intervention:
      'Southern Coastal Health Van diagnostics, maternal-child nutrition camps, hygiene workshops, and kitchen garden kits.',
  },
  {
    icon: Sprout,
    title: 'Smallholder Climate-Risk Farmers',
    districts: 'Nuapada, Balasore, Koraput',
    need: 'Erratic monsoons, soil depletion, groundwater stress, and input cost vulnerability.',
    intervention:
      'Rainwater harvesting structures, organic composting workshops, drought-resilient cropping, and green nursery skills.',
  },
];

export default function BeneficiaryProfilePage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="WHERE WE WORK • BENEFICIARY PROFILE"
        title="Beneficiary Profile: Serving Vulnerable Communities"
        subtitle="Focusing our resources on poor, marginalized, and climate-exposed households across 200+ villages in 10 districts of Odisha."
        bottomShape="peaks"
        bottomColor="#ffffff"
      />

      {/* 1. Six Core Beneficiary Profiles */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                PRIORITY COMMUNITY SEGMENTS
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              Who We Serve &amp; How Each Program Helps
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Over 10,000 community members benefit across Health, Environment, and Skill
              Development interventions designed specifically around household realities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BENEFICIARY_SEGMENTS.map((seg, idx) => (
              <ScrollReveal key={seg.title} animation="fade-up" delay={idx * 50}>
                <article className="h-full bg-[#F4F7FB] p-6 rounded-2xl border border-slate-200/80 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center shadow-sm">
                        <seg.icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-[#193B8A] bg-white px-3 py-1 rounded-full border border-slate-200">
                        {seg.districts.split(',')[0]} &amp; Belt
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#0B1B38]">{seg.title}</h3>

                    <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
                      <p>
                        <strong className="text-[#0B1B38]">Key Challenge:</strong> {seg.need}
                      </p>
                      <p>
                        <strong className="text-[#193B8A]">Our Response:</strong> {seg.intervention}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80 flex items-center gap-1.5 text-[11px] font-semibold text-[#0B1B38]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D6AD60] flex-shrink-0" />
                    <span>{seg.districts}</span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <SectionDivider variant="curve-concave" fillColor="#F4F7FB" />
      </section>

      {/* 2. SDG Alignment & Impact CTA */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 border-l-4 border-l-[#D6AD60] space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6AD60] block">
                  UN SUSTAINABLE DEVELOPMENT GOALS
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                  Measurable Equity Aligned with Global SDGs
                </h3>
              </div>
              <Link
                href="/impact"
                className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full whitespace-nowrap transition-all"
              >
                <span>Read Impact Stories</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {UN_SDGS.map((sdg) => (
                <div
                  key={sdg.sdg}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-1.5"
                >
                  <span
                    className="inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: sdg.color }}
                  >
                    {sdg.sdg}
                  </span>
                  <h4 className="font-serif text-sm font-bold text-white">{sdg.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{sdg.description}</p>
                </div>
              ))}
            </div>
          </div>

          <WhereWeWorkNavBar currentHref="/where-we-work/beneficiary-profile" />
        </div>
      </section>
    </div>
  );
}
