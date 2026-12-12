'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Building2, Handshake, ShieldCheck } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import WhereWeWorkNavBar from '@/components/WhereWeWorkNavBar';

const INSTITUTIONS = [
  {
    logo: '/images/trident-logo.png',
    tag: 'Higher & Technical Education',
    name: 'Trident Academy of Technology',
    role: 'Flagship College Under the Trust (Bhubaneswar)',
    desc: 'Offering AICTE-approved and BPUT-affiliated undergraduate and postgraduate programs in Engineering, Biotechnology, Computer Applications, and Managementâ€”having produced over 10,000 professionals over two decades.',
    highlights: [
      '10,000+ Technical & Professional Alumni Network',
      'Pioneer in Biotechnology Education in Odisha',
      'High-Tech Research Labs & Innovation Incubation',
      'Self-Financing Sustainability Model Supporting Social Work',
    ],
  },
  {
    logo: '/images/skillem-logo.png',
    tag: 'Vocational Skilling Arm',
    name: 'SkillEM',
    role: 'Empowering Rural & Urban Youth Through Certified Trades',
    desc: 'Implementing Central and State government vocational skilling mandates including DDU-GKY and PMKVY with practical workshops, green skills training, and direct industry placement linkages across Odisha.',
    highlights: [
      'DDU-GKY & PMKVY Trade Classroom Delivery',
      '2,000+ Youth Trained in Green & Technical Skills',
      'Women Tailoring, Computer Literacy & Electrical Tracks',
      'End-to-End Employer Placement & Post-Placement Tracking',
    ],
  },
  {
    logo: '/images/indevin-logo.png',
    tag: 'CSR Apex Integrator',
    name: 'Indevin',
    role: 'Social Re-Engineering & Transparent CSR Execution Vertical',
    desc: 'Conceptualised under Smt. Smitarani Panigrahiâ€™s leadership, Indevin serves as an accountable apex partner for corporate CSR deploymentâ€”executing village health camps, watershed initiatives, and climate afforestation with audited impact.',
    highlights: [
      'Audited CSR Project Design & Compliance Reporting',
      'Mobile Preventive Healthcare & Safe Water Programs',
      'Community Afforestation & Coastal Ecology Drives',
      'Direct Gram Panchayat & SHG Participatory Execution',
    ],
  },
];

const SYNERGY_ECOSYSTEM = [
  {
    icon: Building2,
    title: 'Academic Research Meets Village Need',
    desc: 'Faculty and biotechnology/engineering labs at Trident Academy of Technology inform water-testing protocols, sustainable farming inputs, and technical curriculum design.',
  },
  {
    icon: Handshake,
    title: 'Government & Corporate CSR Alignment',
    desc: 'SkillEM and Indevin align state/central schemes (DDU-GKY, PMKVY) with Schedule VII CSR mandates for multi-year, scalable district transformation.',
  },
  {
    icon: ShieldCheck,
    title: '12AA & 80G Compliant Governance',
    desc: 'Operating under Indian Trust Act 1882 registration since 2022 with complete statutory transparency, audited utilization, and measurable outcomes.',
  },
];

export default function PartnerInstitutionsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="WHERE WE WORK â€¢ PARTNER INSTITUTIONS"
        title="Partner Institutions & Institutional Synergy"
        subtitle="Higher education, vocational skilling, and transparent corporate CSR execution working together as one unified ecosystem across Odisha."
        bottomShape="step-gold"
        bottomColor="#0B1B38"
      />

      {/* 1. Core Partner Institutions Directory (Dark Navy Showcase) */}
      <section className="pt-10 pb-24 sm:pt-14 sm:pb-28 bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#D6AD60] uppercase">
                INSTITUTIONAL SYNERGY
              </span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
              Three Verticals Under Dinabandhu Foundation
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Led pro-bono by Chief Mentor Dr. B. B. Panigrahi, IRS (Retd.) and Chairperson Smt.
              Smitarani Panigrahi, our institutions link world-standard education with grassroots upliftment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {INSTITUTIONS.map((inst, idx) => (
              <ScrollReveal key={inst.name} animation="fade-up" delay={idx * 70}>
                <article className="h-full bg-white/5 backdrop-blur-md border border-white/15 rounded-2xl p-6 space-y-5 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="p-2.5 bg-white rounded-xl inline-flex items-center justify-center shadow h-14 px-5 overflow-hidden">
                      <Image
                        src={inst.logo}
                        alt={`${inst.name} Logo`}
                        width={170}
                        height={44}
                        className="max-h-10 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-[#D6AD60] uppercase tracking-[0.16em] block">
                        {inst.tag}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white mt-1">{inst.name}</h3>
                      <p className="text-[11px] text-blue-200 font-medium mt-0.5">{inst.role}</p>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{inst.desc}</p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-white/15 text-xs text-slate-200">
                    {inst.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <SectionDivider variant="slant-down" fillColor="#F4F7FB" />
      </section>

      {/* 2. Ecosystem & Collaboration */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SYNERGY_ECOSYSTEM.map((item, idx) => (
              <ScrollReveal key={item.title} animation="fade-up" delay={idx * 60}>
                <div className="h-full bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/csr-partnerships"
              className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all"
            >
              <span>Explore CSR &amp; Institutional Partnerships</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/about/our-team"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/40 transition-all"
            >
              <span>Meet Institutional Leadership</span>
            </Link>
          </div>

          <WhereWeWorkNavBar currentHref="/where-we-work/partner-institutions" />
        </div>
      </section>
    </div>
  );
}
