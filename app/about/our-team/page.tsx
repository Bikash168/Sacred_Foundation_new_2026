'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';

const LEADERSHIP_PROFILES = [
  {
    name: 'Dr. B. B. Panigrahi, IRS (Retd.)',
    photo: '/images/bb-panigrahi.jpg',
    role1: 'Chief Mentor, Trident Group of Institutions',
    role2: 'Chief Executive Officer, Dinabandhu Foundation (Indevin & SkillEM)',
    paragraphs: [
      'The management of the foundation is presently led by Dr. B. B. Panigrahi, a retired senior bureaucrat of the Government of India. He had a distinguished career of 35 years in the Indian Revenue Service (IRS).',
      "A visionary philanthropist and successful strategist, Dr. Panigrahi has always been a pillar of support to the foundation on a pro-bono basis. Following his retirement, he has been directly leading the foundation's activities.",
      "His vision has enabled nearly 10,000 technical and professional students to obtain university degrees in Engineering, Management, Biotechnology and Computer Applications over the last 20 years, helping them pursue employment opportunities. His vision also led to the development of the foundation's skill development and sustainable social intervention initiatives.",
      'Dr. Panigrahi holds a Postgraduate Degree in Solid State Physics, a Graduate Degree in Law and a Ph.D. in Business Administration.',
    ],
    credentials: [
      '35 Years IRS Career',
      'Ph.D. in Business Administration',
      'PG Solid State Physics • LL.B.',
      'Pro-Bono Chief Mentor & CEO',
    ],
  },
  {
    name: 'Smt. Smitarani Panigrahi',
    photo: '/images/smitarani-panigrahi.jpg',
    role1: 'Chairperson, Trident Group of Institutions',
    role2: 'Managing Trustee, Dinabandhu Foundation',
    paragraphs: [
      'Mrs. Smitarani Panigrahi is one of the founding trustees of the foundation and has been leading its activities as Chairperson since its inception. She is a noted social activist and has been directly responsible for building the educational institutions under the Trident Group of Institutions through a self-financing model.',
      'She played a key role in conceptualising and establishing "Indevin", the foundation\'s vertical for social re-engineering and innovative implementation of Corporate Social Responsibility (CSR) activities.',
      'She also serves as a Director of M/s Trident Softech Private Limited and M/s Spatial Planning and Analysis Research Center Private Limited. Additionally, she is the Managing Partner of the EPC contract firm M/s Inland Engineers.',
      'Mrs. Panigrahi holds a Postgraduate Degree in Life Sciences and has been directly responsible for promoting the growth of biotechnology under the foundation.',
    ],
    credentials: [
      'Founding Managing Trustee',
      'PG in Life Sciences',
      'Founder of Indevin CSR Vertical',
      'Chairperson, Trident Group',
    ],
  },
];

const TEAM_UNITS = [
  {
    src: '/images/drive/photo_1__MG_2324.JPG',
    tag: 'Leadership',
    title: 'Trustees & Directors',
    desc: 'Guiding institutional strategy, higher technical education standards, and transparent governance.',
  },
  {
    src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
    tag: 'Ecology',
    title: 'Ecological Specialists',
    desc: 'Leading native plantation drives, watershed management, soil conservation, and school eco-clubs.',
  },
  {
    src: '/images/drive/photo_38_IMG_20250712_125403.jpg',
    tag: 'SkillEM',
    title: 'Master Trainers & Mobilizers',
    desc: 'Executing DDU-GKY, PMKVY, solar installation, and women SHG trade courses with job linkages.',
  },
  {
    src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
    tag: 'Health',
    title: 'Field Health Coordinators',
    desc: 'Managing mobile health screening clinics, maternal nutrition, and safe drinking-water awareness.',
  },
];

export default function OurTeamPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US • OUR TEAM & MANAGEMENT"
        title="Our Management & Grassroots Execution Force"
        subtitle="Meet the visionary trustees and dedicated 20-member field team guiding Dinabandhu Foundation across Odisha."
        bottomShape="curve-concave"
        bottomColor="#F4F7FB"
      />

      {/* 1. Open Split Management Profiles */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="max-w-2xl space-y-2.5 mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  LEADERSHIP &amp; GOVERNANCE
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Our Management &amp; Board of Trustees
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-300/80 border-t border-slate-200 pt-8">
            {LEADERSHIP_PROFILES.map((leader, i) => (
              <ScrollReveal
                key={leader.name}
                animation={i === 0 ? 'fade-right' : 'fade-left'}
                delay={i * 100}
              >
                <div className={`${i === 0 ? 'pb-8 lg:pb-0 lg:pr-10' : 'pt-8 lg:pt-0 lg:pl-10'} space-y-5`}>
                  <div className="flex items-start gap-4 pb-4 border-b border-slate-200/80">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden bg-[#0F2761] border-2 border-[#D6AD60] ring-4 ring-[#D6AD60]/15 flex-shrink-0 shadow-md">
                      <Image
                        src={leader.photo}
                        alt={leader.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                        {leader.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#193B8A] mt-0.5">
                        {leader.role1}
                      </p>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        {leader.role2}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {leader.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  <div className="pt-3 flex flex-wrap gap-2">
                    {leader.credentials.map((c) => (
                      <span
                        key={c}
                        className="px-3 py-1 bg-white/80 rounded-full text-[11px] font-semibold text-[#0B1B38] border border-slate-200"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <SectionDivider variant="wave" fillColor="#ffffff" />
      </section>

      {/* 2. Field Execution Force */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  FIELD FORCE
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
                20+ Dedicated Professionals Across Odisha
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Blending engineering faculty rigor, government-certified skilling mastery, and compassionate grassroots health coordination.
              </p>
            </div>

            <Link
              href="/get-involved"
              className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-md transition-all flex-shrink-0"
            >
              <span>Join Our Team / Volunteer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {TEAM_UNITS.map((member, idx) => (
              <ScrollReveal key={member.title} animation="fade-up" delay={idx * 60}>
                <figure className="group space-y-3">
                  <div className="relative aspect-[16/10] w-full bg-[#0B1B38] rounded-2xl overflow-hidden shadow-md border border-slate-200/80">
                    <Image
                      src={member.src}
                      alt={member.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B1B38] bg-[#D6AD60] px-2.5 py-0.5 rounded-full shadow-sm">
                        {member.tag}
                      </span>
                    </div>
                  </div>
                  <figcaption className="border-b border-slate-200 pb-4">
                    <h3 className="font-serif font-bold text-[#0B1B38] text-base group-hover:text-[#193B8A] transition-colors">
                      {member.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {member.desc}
                    </p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <SectionDivider variant="step-gold" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
