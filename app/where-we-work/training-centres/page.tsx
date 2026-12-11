'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Wrench, Laptop, Stethoscope, Sprout } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import WhereWeWorkNavBar from '@/components/WhereWeWorkNavBar';

const TRAINING_HUBS = [
  {
    src: '/images/drive/photo_35_Facilities12.JPG',
    tag: 'Central Hub • Khordha',
    title: 'Bhubaneswar Tech Campus',
    desc: 'Advanced high-tech skilling labs, biotechnology research, engineering infrastructure, and the Foundation’s central CSR command center.',
    programs: [
      'AICTE & BPUT Higher Technical Degrees',
      'CSR Project Monitoring & Research Labs',
      'Innovation & Digital Literacy Coaching',
    ],
  },
  {
    src: '/images/drive/photo_37_IMG_20240229_114035.jpg',
    tag: 'Skill Hub • Bhadrak',
    title: 'Bhadrak SkillEM Center',
    desc: 'DDU-GKY and PMKVY trade classrooms featuring hands-on electrical, tailoring, sewing, and modern computer literacy laboratories.',
    programs: [
      'DDU-GKY & PMKVY Certified Trade Courses',
      'Women Tailoring & Micro-Enterprise Training',
      'Placement-Linked Job Readiness Counselling',
    ],
  },
  {
    src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
    tag: 'Mobile Clinic • Southern Coast',
    title: 'Southern Coastal Health Van',
    desc: 'Mobile preventive medical diagnostics, drinking water quality testing, and maternal-child wellness outreach reaching Ganjam and coastal villages.',
    programs: [
      'Preventive Diabetes & BP Screening',
      'Safe Water Testing & Hygiene Awareness',
      'Rural Maternal & Infant Nutrition Support',
    ],
  },
  {
    src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
    tag: 'Agro Hub • Koraput',
    title: 'Koraput Tribal Agro Hub',
    desc: 'Highland field center hosting agroforestry training, organic composting demonstrations, kitchen gardens, and native sapling distribution.',
    programs: [
      'Agroforestry & Forest Produce Value Addition',
      'Organic Composting & Bio-Inputs Workshops',
      'Tribal Youth Vocational & Livelihood Linkages',
    ],
  },
];

const FACILITY_PILLARS = [
  {
    icon: Wrench,
    title: 'Vocational Trade Workshops',
    detail: 'Practical classrooms for electrical, welding, industrial trades, tailoring, and sustainable repair skills.',
  },
  {
    icon: Laptop,
    title: 'Digital & Career Readiness Labs',
    detail: 'Computer literacy, soft-skills grooming, and direct industry placement linkages for rural youth.',
  },
  {
    icon: Stethoscope,
    title: 'Mobile Preventive Health Units',
    detail: 'Diagnostic field outreach bridging last-mile gaps in screenings, clean water testing, and nutrition.',
  },
  {
    icon: Sprout,
    title: 'Agro-Ecology & Green Training',
    detail: 'Demonstrating solar maintenance, native nurseries, composting, and climate-resilient farming.',
  },
];

export default function TrainingCentresPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="WHERE WE WORK • TRAINING CENTRES"
        title="Training Centres & Field Action Hubs"
        subtitle="Strategically positioned campuses, DDU-GKY/PMKVY skill labs, agro-ecology hubs, and mobile medical vans serving rural and coastal Odisha."
        bottomShape="wave"
        bottomColor="#ffffff"
      />

      {/* 1. Flagship 4 Hubs Showcase */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                SKILL HUBS &amp; HEALTH UNITS
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              Four Core Nodes Across Odisha
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Combining institutional infrastructure in Bhubaneswar with decentralized rural centres
              so youth, women, and farmers receive training close to home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TRAINING_HUBS.map((hub, idx) => (
              <ScrollReveal key={hub.title} animation="fade-up" delay={idx * 60}>
                <article className="h-full bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
                  <div className="relative aspect-[16/10] w-full bg-[#0B1B38] overflow-hidden">
                    <Image
                      src={hub.src}
                      alt={hub.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold uppercase text-[#0B1B38] bg-[#D6AD60] px-3 py-1 rounded-full shadow-sm">
                        {hub.tag}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-bold text-[#0B1B38]">{hub.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{hub.desc}</p>
                    </div>

                    <ul className="space-y-1.5 pt-3 border-t border-slate-200 text-xs text-slate-700">
                      {hub.programs.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <SectionDivider variant="curve-concave" fillColor="#F4F7FB" />
      </section>

      {/* 2. Capabilities & Enrollment */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACILITY_PILLARS.map((item, idx) => (
              <ScrollReveal key={item.title} animation="fade-up" delay={idx * 60}>
                <div className="h-full bg-white p-5 rounded-2xl border border-slate-200/80 space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#0B1B38]">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/get-involved"
              className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all"
            >
              <span>Enroll or Volunteer at a Centre</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/what-we-do/skill-development"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/40 transition-all"
            >
              <span>View Skill Development Curriculum</span>
            </Link>
          </div>

          <WhereWeWorkNavBar currentHref="/where-we-work/training-centres" />
        </div>
      </section>
    </div>
  );
}
