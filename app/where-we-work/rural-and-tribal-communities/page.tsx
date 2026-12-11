'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Trees, Droplets, HeartPulse, Compass } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import WhereWeWorkNavBar from '@/components/WhereWeWorkNavBar';

const COMMUNITY_PILLARS = [
  {
    icon: Trees,
    title: 'Agroforestry & Forest Produce Value Addition',
    tag: 'Koraput Tribal Highlands',
    desc: 'Supporting indigenous farming families to cultivate native timber/fruit species, build organic composting pits, and process minor forest produce for higher local returns.',
    points: [
      'Native sapling nurseries managed by village groups',
      'Composting & low-cost bio-fertilizer workshops',
      'Value addition & local market linkages',
    ],
  },
  {
    icon: Droplets,
    title: 'Watershed Conservation & Climate Resilience',
    tag: 'Nuapada & Coastal Wetlands',
    desc: 'Building community rainwater harvesting structures in drought-prone western drylands while expanding mangrove and shelterbelt plantations across Puri and Kendrapara.',
    points: [
      'Village rainwater harvesting & pond rejuvenation',
      'Drought-resilient crop planning sessions',
      'Coastal greening against cyclonic erosion',
    ],
  },
  {
    icon: HeartPulse,
    title: 'Last-Mile Health, Nutrition & Safe Water',
    tag: '200+ Villages Statewide',
    desc: 'Bringing mobile preventive diagnostics, safe drinking water testing, maternal nutrition counselling, and household kitchen gardens directly to remote hamlets.',
    points: [
      'Regular mobile clinic & chronic screening drives',
      'Community clean-water testing & sanitation',
      'Nutrition kitchen gardens for mothers & children',
    ],
  },
  {
    icon: Compass,
    title: 'Youth Skilling & SHG Micro-Enterprises',
    tag: 'Bhadrak, Balasore & Rural Belts',
    desc: 'Connecting rural and tribal youth to DDU-GKY/PMKVY trade training and assisting women Self-Help Groups in tailoring, handicrafts, and green enterprises.',
    points: [
      'Hostel/local vocational skill cohorts via SkillEM',
      'SHG bookkeeping, digital literacy & enterprise mentoring',
      'Green repair, solar & nursery livelihood tracks',
    ],
  },
];

export default function RuralAndTribalCommunitiesPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="WHERE WE WORK • RURAL & TRIBAL COMMUNITIES"
        title="Rural & Tribal Communities: Participatory Grassroots Action"
        subtitle="Partnering directly with Gram Sabhas, Women Self-Help Groups, and indigenous highland families across 200+ villages in Odisha."
        bottomShape="curve-convex"
        bottomColor="#ffffff"
      />

      {/* 1. Narrative & Field Photo Collage */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    PARTICIPATORY EMPOWERMENT
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] leading-tight mt-2">
                  Co-Designing Solutions With Villages, Not Just For Them
                </h2>
                <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed pt-2">
                  <p>
                    True rural transformation endures only when communities own the asset and lead
                    the change. Across Koraput&rsquo;s tribal highlands, Nuapada&rsquo;s western
                    drylands, and Bhadrak&rsquo;s riverine villages, our 20+ full-time field
                    members live and work closely with village elders, ASHA workers, and women SHGs.
                  </p>
                  <p>
                    Every intervention begins with household resource assessments—identifying what a
                    village needs most, whether preventive medical vans, safe water testing, soil
                    restoration, or vocational pathways for first-generation young earners.
                  </p>
                </div>

                <ul className="space-y-2 pt-2 text-xs sm:text-sm text-[#0B1B38] font-medium">
                  {[
                    '200+ rural and tribal villages integrated across 10 districts',
                    'Koraput Tribal Agro Hub for agroforestry & organic composting',
                    'Women SHGs strengthened through tailoring & market collectives',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    href="/where-we-work/districts-served"
                    className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all"
                  >
                    <span>Explore Koraput &amp; All 10 Districts</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/get-involved?type=volunteer"
                    className="inline-flex items-center gap-2 bg-[#F4F7FB] hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/35 transition-all"
                  >
                    <span>Join Field Volunteering</span>
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal animation="fade-left">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
                      alt: 'Koraput Tribal Agro Hub Community Field Work',
                      caption: 'Koraput Tribal Agro Outreach',
                    },
                    {
                      src: '/images/pillars/pillar-environment.jpg',
                      alt: 'Community Plantation & Watershed Stewardship',
                      caption: 'Afforestation & Watershed Drives',
                    },
                    {
                      src: '/images/pillars/pillar-health.jpg',
                      alt: 'Rural Health & Nutrition Camp',
                      caption: 'Village Health Screening Camps',
                    },
                    {
                      src: '/images/pillars/pillar-skill.jpg',
                      alt: 'Rural Youth Vocational Training',
                      caption: 'Youth & Women Skill Cohorts',
                    },
                  ].map((img) => (
                    <figure key={img.src} className="space-y-2">
                      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0B1B38] border border-slate-200 shadow-md">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 1024px) 50vw, 25vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="text-[11px] font-semibold text-[#0B1B38] px-1">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
        <SectionDivider variant="wave" fillColor="#F4F7FB" />
      </section>

      {/* 2. Core Rural & Tribal Action Areas + Cross Navigation */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E] block">
              FIELD ACTION PILLARS
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              Sustained Programs in Rural &amp; Tribal Belts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {COMMUNITY_PILLARS.map((item, idx) => (
              <ScrollReveal key={item.title} animation="fade-up" delay={idx * 60}>
                <div className="h-full bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#193B8A] bg-[#F4F7FB] px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <WhereWeWorkNavBar currentHref="/where-we-work/rural-and-tribal-communities" />
        </div>
      </section>
    </div>
  );
}
