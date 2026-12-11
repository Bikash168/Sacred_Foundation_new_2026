'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  Compass,
  Target,
  GraduationCap,
  Wrench,
  HeartPulse,
  Users,
  Leaf,
  HandHeart,
  ShieldCheck,
  Scale,
  HeartHandshake,
  Sprout,
  BookOpenCheck,
  Download,
  ArrowRight,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { FOUNDATION_META } from '@/data/foundationData';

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

const AREAS_OF_WORK = [
  {
    num: '01',
    title: 'Education',
    desc: 'Formal education, primary education and English education.',
    icon: GraduationCap,
  },
  {
    num: '02',
    title: 'Skill Development',
    desc: 'Skill development, vocational education and job-linked training.',
    icon: Wrench,
  },
  {
    num: '03',
    title: 'Public Health',
    desc: 'Contributing to public health and community well-being.',
    icon: HeartPulse,
  },
  {
    num: '04',
    title: 'Women’s Empowerment',
    desc: 'Supporting the socio-economic empowerment of women.',
    icon: Users,
  },
  {
    num: '05',
    title: 'Environment',
    desc: 'Contributing towards environmental awareness and sustainability.',
    icon: Leaf,
  },
  {
    num: '06',
    title: 'CSR & Social Development',
    desc: 'Promoting transparent and impactful use of CSR funds through grassroots implementers.',
    icon: HandHeart,
  },
];

const CORE_VALUES = [
  {
    title: 'Transparency & Accountability',
    description:
      'Transparent, accountable and high-impact deployment of every fund entrusted to us across Schedule VII CSR mandates.',
    icon: Scale,
    accent: '#193B8A',
  },
  {
    title: 'Inclusive Progress',
    description:
      'Equal access to world-standard opportunities for rural women, tribal youth and underprivileged communities.',
    icon: HeartHandshake,
    accent: '#D6AD60',
  },
  {
    title: 'Sustainability',
    description:
      'Climate action, native afforestation and green skills that keep progress lasting for present and future generations.',
    icon: Sprout,
    accent: '#193B8A',
  },
  {
    title: 'Empowerment Through Learning',
    description:
      'Education, aggressive positive thinking and practical skills that turn potential into dignified, steady livelihoods.',
    icon: BookOpenCheck,
    accent: '#D6AD60',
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

const ANNUAL_REPORTS = [
  {
    title: 'Annual Audited Report 2025–26',
    type: 'Statutory Report',
    period: 'FY 2025-26',
    size: '2.4 MB • PDF',
    desc: 'Comprehensive financial statements, 12AA & 80G compliance audit, governance report, and beneficiary reach across 10 Odisha districts.',
  },
  {
    title: 'Impact Assessment Report: Green Skills & Youth Livelihoods',
    type: 'Impact Report',
    period: '2024–2026',
    size: '3.8 MB • PDF',
    desc: 'Detailed analysis of 2,000+ trained youth, employment linkages, income upliftment data, and UN SDG alignment.',
  },
  {
    title: 'Grassroots Health & Water Screening Report',
    type: 'Field Study',
    period: '2025–2026',
    size: '1.9 MB • PDF',
    desc: 'Findings from mobile preventive clinics in Ganjam, Koraput and Puri on seasonal water-borne diseases and community nutrition.',
  },
  {
    title: 'Indevin CSR Apex Portfolio & Corporate Partnership Guide',
    type: 'CSR Deck',
    period: 'Current Edition',
    size: '4.1 MB • PDF',
    desc: 'Guidelines for corporate donors, CSR project matrices, monitoring methodologies, and tax-exemption mechanisms.',
  },
];

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. HEADER BANNER */}
      <PageHeader
        eyebrow="ABOUT US"
        title="Building Education, Skills and Social Progress"
        subtitle="Dinabandhu Foundation works towards quality education, skill development and the socio-economic empowerment of underserved communities."
        bottomShape="wave"
        bottomColor="#ffffff"
      />

      {/* 2. OUR STORY & FOUNDER PORTRAIT */}
      <section
        id="story"
        className="scroll-mt-24 pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    OUR BACKGROUND
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1B38] leading-tight mt-2.5">
                  Our Background
                </h2>

                <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed mt-4">
                  <p>
                    Dinabandhu Foundation was conceptualised and founded by{' '}
                    <strong className="text-[#0B1B38]">Mrs. Shovana Devi</strong>{' '}
                    in the memory of her late husband{' '}
                    <strong className="text-[#0B1B38]">Mr. Dinabandhu Panigrahi</strong>{' '}
                    in 1999.
                  </p>
                  <p>
                    Mr. Panigrahi came from an extremely humble background in
                    the district of Bhadrak in coastal Odisha, India. He was
                    extremely passionate about getting educated to the highest
                    level, although he had lost his parents in early childhood.
                    His determination eventually enabled him to acquire a
                    Master&rsquo;s Degree in Education from Patna University and
                    then another Master&rsquo;s Degree in Education from the
                    University of Leeds in the United Kingdom.
                  </p>
                  <p>
                    He had been a student at Leeds with a Commonwealth
                    Scholarship granted to him by the British Government in
                    1946. He had been in educational administration, focusing on
                    primary education, secondary education and adult education.
                    He was responsible for setting up a school in his own native
                    village, which went on to do very well eventually.
                  </p>
                </div>

                {/* Editorial pullquote line without heavy card */}
                <blockquote className="pl-4 border-l-4 border-[#D6AD60] text-xs sm:text-sm text-[#0B1B38] italic mt-6">
                  Founded in 1999 • Inspiring education, research, and socio-economic empowerment from coastal Bhadrak across Odisha.
                </blockquote>
              </ScrollReveal>
            </div>

            {/* Founder Archival Portrait Cameo Card */}
            <div id="founder" className="scroll-mt-24 lg:col-span-5">
              <ScrollReveal animation="fade-left">
                <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white rounded-t-[4.5rem] rounded-b-2xl p-6 sm:p-8 shadow-2xl border border-white/15 border-t-4 border-t-[#D6AD60] space-y-5 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                  <div className="absolute top-0 right-0 w-36 h-36 bg-[#D6AD60]/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="w-28 h-28 sm:w-36 sm:h-36 mx-auto rounded-full overflow-hidden shadow-xl ring-4 ring-[#D6AD60]/40 border-2 border-[#D6AD60] group-hover:scale-105 transition-transform bg-[#f5efe3] relative z-10">
                    <Image
                      src="/images/dinabandhu-panigrahi.jpg"
                      alt="Late Sri Dinabandhu Panigrahi"
                      width={160}
                      height={160}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  <div className="space-y-1 relative z-10">
                    <span className="text-[10px] sm:text-xs uppercase font-bold tracking-[0.16em] text-[#D6AD60] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30">
                      IN LOVING MEMORY
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-white pt-1.5">
                      Late Sri Dinabandhu Panigrahi
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D6AD60] font-mono font-semibold">
                      1917–1997
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-200 text-left border-t border-white/15 pt-4 relative z-10">
                    <li>
                      • <strong className="text-white">Commonwealth Scholar</strong>{' '}
                      (University of Leeds, UK, 1946)
                    </li>
                    <li>
                      • <strong className="text-white">Master&rsquo;s in Education</strong>{' '}
                      (Patna University &amp; University of Leeds)
                    </li>
                    <li>• Educational Administration: Primary, Secondary &amp; Adult Education</li>
                    <li>• Pioneer Village School Founder in Bhadrak, Odisha</li>
                  </ul>

                  <div className="pt-3 text-xs text-slate-300 border-t border-white/15 relative z-10">
                    <span>Conceptualised &amp; Founded By: </span>
                    <strong className="text-[#D6AD60]">Mrs. Shovana Devi (1999)</strong>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <SectionDivider variant="slant-down" fillColor="#F4F7FB" />
      </section>

      {/* 3. LEADERSHIP & GOVERNANCE - OPEN SPLIT PROFILES */}
      <section
        id="governance"
        className="scroll-mt-24 pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden"
      >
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
                Our Management
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Meet the dedicated leadership guiding Dinabandhu Foundation
                towards educational excellence and sustainable social development.
              </p>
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

        <SectionDivider variant="slant-up" fillColor="#0B1B38" accentGold />
      </section>

      {/* 4. THE TRUST & LEGAL STATUS - FULL-BLEED DARK NAVY CONSTITUTION BAND */}
      <section
        id="trust"
        className="scroll-mt-24 pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <div id="legal" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold text-[#D6AD60] uppercase tracking-[0.18em]">
                <ShieldCheck className="w-4 h-4" />
                <span>STATUTORY CONSTITUTION</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                The Trust
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <p>
                  Mrs. Shovana Devi formed{' '}
                  <strong className="text-white">
                    Dinabandhu Foundation for Educational Research and Socio
                    Economic Development (Dinabandhu Foundation)
                  </strong>{' '}
                  as a trust, which was registered under the{' '}
                  <strong className="text-[#D6AD60]">
                    Indian Trust Act, 1882
                  </strong>
                  , by the registering authority at Bhubaneswar. She appointed
                  Dr. B. B. Panigrahi and Mrs. Smita Panigrahi as trustees of
                  the foundation.
                </p>
                <p>
                  The trust has eventually been registered under{' '}
                  <strong className="text-[#D6AD60]">
                    Sections 12AA and 80G
                  </strong>{' '}
                  of the Indian Income-tax Act, 1961.
                </p>
                <p>
                  <strong className="text-white">
                    Trident Academy of Technology
                  </strong>
                  , the college under the trust, is engaged in formal
                  education at undergraduate and postgraduate levels in the
                  areas of Engineering, Biotechnology and Computer Applications.
                </p>
                <p>
                  The foundation has also ventured into skill development and
                  vocational education, implementing government-sponsored
                  schemes like{' '}
                  <strong className="text-white">DDU-GKY and PMKVY</strong>{' '}
                  with its brand of{' '}
                  <strong className="text-[#D6AD60]">SkillEM</strong>.
                </p>
                <p>
                  Towards its duty for the underprivileged, the foundation,
                  with the brand{' '}
                  <strong className="text-[#D6AD60]">&ldquo;indevin&rdquo;</strong>,
                  is on its way to contribute in the fields of primary
                  education, English education, vocational education, public
                  health, women&rsquo;s empowerment and the environment.
                </p>
                <p>
                  Fundraising for these activities is targeted towards the CSR
                  spending of the corporate sector. The foundation intends to
                  work as an apex body, ensuring the right kind of spending of
                  CSR funds through grassroots implementers in India.
                </p>
              </div>
            </div>

            {/* Clean Statutory Ledger Rows (No Stacked Cards) */}
            <div className="lg:col-span-5 lg:pt-10">
              <div className="border-t border-b border-white/20 divide-y divide-white/15 text-xs sm:text-sm">
                <div className="py-4 flex justify-between items-baseline gap-4">
                  <strong className="text-white font-semibold">Indian Trust Act, 1882</strong>
                  <span className="text-[#D6AD60] text-xs text-right">Bhubaneswar (Est. 1999)</span>
                </div>
                <div className="py-4 flex justify-between items-baseline gap-4">
                  <strong className="text-white font-semibold">Sections 12AA &amp; 80G</strong>
                  <span className="text-[#D6AD60] text-xs text-right">Income-tax Act, 1961</span>
                </div>
                <div className="py-4 flex justify-between items-baseline gap-4">
                  <strong className="text-white font-semibold">Trident Academy of Technology</strong>
                  <span className="text-slate-300 text-xs text-right">Engineering, Biotech &amp; MCA</span>
                </div>
                <div className="py-4 flex justify-between items-baseline gap-4">
                  <strong className="text-white font-semibold">SkillEM Vertical</strong>
                  <span className="text-slate-300 text-xs text-right">DDU-GKY &amp; PMKVY Skilling</span>
                </div>
                <div className="py-4 flex justify-between items-baseline gap-4">
                  <strong className="text-white font-semibold">indevin Vertical</strong>
                  <span className="text-slate-300 text-xs text-right">CSR Apex Integrator</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SectionDivider variant="curve-convex" fillColor="#F4F7FB" />
      </section>

      {/* 5. VISION, MISSION & CORE VALUES */}
      <section
        id="vision"
        className="scroll-mt-24 pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-300/80">
            {/* Vision Column */}
            <ScrollReveal animation="fade-right">
              <div className="pb-10 md:pb-0 md:pr-10 space-y-4">
                <div className="inline-flex items-center gap-2.5 text-[#193B8A]">
                  <Compass className="w-5 h-5" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em]">DIRECTION</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                  Our Vision
                </h2>
                <div className="w-12 h-[2px] bg-[#193B8A]" />
                <div className="space-y-4 pt-2 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed">
                  <p className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-1" />
                    <span>
                      To excel in imparting various kinds of education to Indian
                      students, ensuring quality with a delivery mechanism which
                      is world standard.
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-1" />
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
              <div className="pt-10 md:pt-0 md:pl-10 space-y-4">
                <div className="inline-flex items-center gap-2.5 text-[#9A7B3E]">
                  <Target className="w-5 h-5" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em]">PURPOSE</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                  Our Mission
                </h2>
                <div className="w-12 h-[2px] bg-[#D6AD60]" />
                <ul className="space-y-3 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To foster holistic excellence in the new generation of
                      students.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To instill in them, the power of aggressive positive
                      thinking, insatiable desire for information and knowledge,
                      a penchant for out-of-the-box ideation and capacity of
                      execution.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To contribute to the society with honesty and integrity
                      through innovative research in the multidisciplinary areas
                      of evolving and upcoming technologies.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
                    <span>
                      To act as an apex integrator ensuring proper spending on
                      CSR funds to achieve the desired impacts in the relevant
                      fields, ensuring transparency.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#B69148] flex-shrink-0 mt-0.5" />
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

          {/* Core Values Subsection (#core-values) */}
          <div id="core-values" className="scroll-mt-28 pt-12 border-t border-slate-300/80 space-y-8">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  OUR GUIDING PRINCIPLES
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                Core Values That Anchor Every Initiative
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {CORE_VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <ScrollReveal key={val.title} animation="fade-up" delay={idx * 60}>
                    <div
                      className="pt-5 border-t-4 space-y-3 group"
                      style={{ borderTopColor: val.accent }}
                    >
                      <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#193B8A] flex items-center justify-center shadow-sm group-hover:bg-[#0B1B38] group-hover:text-[#D6AD60] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-lg font-bold text-[#0B1B38]">
                        {val.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>

        <SectionDivider variant="peaks" fillColor="#ffffff" />
      </section>

      {/* 6. OUR TEAM (#team) - PHOTO-FIRST FIELD EXECUTION DIRECTORY */}
      <section
        id="team"
        className="scroll-mt-24 pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="max-w-2xl space-y-2.5 mb-12">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  OUR TEAM
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Dedicated Team &amp; Field Execution Force
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                With a dedicated team of 20 professionals across Odisha, our personnel blend academic expertise, technical skills training, and grassroots social work.
              </p>
            </div>
          </ScrollReveal>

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

        <SectionDivider variant="curve-convex" fillColor="#F4F7FB" />
      </section>

      {/* 7. OUR AREAS OF WORK - NUMBERED EDITORIAL INDEX */}
      <section
        id="areas-of-work"
        className="scroll-mt-24 pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <ScrollReveal animation="fade-up">
            <div className="max-w-2xl space-y-2.5 mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  CORE CONTRIBUTIONS
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Our Areas of Work
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Through its educational, vocational and social development
                initiatives, the foundation&rsquo;s areas of contribution
                include:
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-200">
            {AREAS_OF_WORK.map((area, idx) => {
              const Icon = area.icon;
              return (
                <ScrollReveal key={area.title} animation="fade-up" delay={idx * 50} className="h-full">
                  <div
                    className={`h-full py-6 sm:py-7 border-b border-slate-200 flex items-start gap-4 sm:gap-5 group hover:bg-white/80 transition-colors px-2 sm:px-4 ${
                      idx % 2 === 0 ? 'md:border-r md:border-slate-200 md:pr-8' : 'md:pl-8'
                    }`}
                  >
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-[#D6AD60] leading-none pt-0.5 flex-shrink-0 w-9">
                      {area.num}
                    </span>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#193B8A] flex-shrink-0" />
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                          {area.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {area.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <SectionDivider variant="slant-down" fillColor="#ffffff" />
      </section>

      {/* 8. ANNUAL REPORTS (#annual-reports) - AUDITED PUBLICATIONS LEDGER */}
      <section
        id="annual-reports"
        className="scroll-mt-24 pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  AUDITED PUBLICATIONS
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] tracking-tight">
                Annual Reports &amp; Statutory Filings
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Access audited financial accounts, Section 12AA &amp; 80G compliance reports, and field assessment studies.
              </p>
            </div>

            <Link
              href="/media?tab=reports"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0B1B38] transition-colors flex-shrink-0"
            >
              <span>View Full Publications Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
            {ANNUAL_REPORTS.map((rep) => (
              <div
                key={rep.title}
                className="py-5 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F4F7FB]/70 px-2 sm:px-4 transition-colors"
              >
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#193B8A] bg-[#F4F7FB] px-2.5 py-0.5 rounded-full border border-[#D6AD60]/40">
                      {rep.type}
                    </span>
                    <span className="text-xs font-mono text-slate-500">{rep.period}</span>
                    <span className="text-[11px] font-mono text-slate-400">• {rep.size}</span>
                  </div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38]">
                    {rep.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {rep.desc}
                  </p>
                </div>

                <div className="flex-shrink-0">
                  <a
                    href={`mailto:${FOUNDATION_META.email}?subject=Request%20Report%20${encodeURIComponent(rep.title)}`}
                    className="btn-shine inline-flex items-center gap-1.5 bg-[#0B1B38] hover:bg-[#193B8A] text-white text-xs font-semibold px-4 py-2 rounded-full transition-all shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5 text-[#D6AD60]" />
                    <span>Request PDF</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <SectionDivider variant="step-gold" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
