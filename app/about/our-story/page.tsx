'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Calendar, Award, Users } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';

const MILESTONES = [
  {
    year: '1917â€“1997',
    title: 'The Inspiration: Dr. B. B. Panigrahi, IRS (Retd.)',
    desc: 'Born in humble circumstances in Bhadrak, Odisha, Dr. B. B. Panigrahi, IRS (Retd.) overcame early parental loss to earn a Commonwealth Scholarship (1946) to the University of Leeds, UK, and pioneered primary, secondary, and adult education in coastal Odisha.',
  },
  {
    year: '2022',
    title: 'Foundation Established in Bhubaneswar',
    desc: 'Dr. B. B. Panigrahi, IRS (Retd.) conceptualised and registered Dinabandhu Foundation for Educational Research and Socio Economic Development under the Indian Trust Act, 1882, appointing Dr. B. B. Panigrahi and Mrs. Smita Panigrahi as trustees.',
  },
  {
    year: '2000s',
    title: 'Trident Academy of Technology & Technical Excellence',
    desc: 'Under Dr. B. B. Panigrahi and Smt. Smitarani Panigrahi, Trident Academy of Technology grew into a flagship center empowering nearly 10,000 students in Engineering, Biotechnology, Management, and Computer Applications.',
  },
  {
    year: 'SkillEM & Indevin',
    title: 'Scaling Grassroots Skilling & CSR Apex Integration',
    desc: 'Expanded into Central and State government vocational skilling (DDU-GKY & PMKVY) via SkillEM and corporate CSR grassroots execution under Indevin across 10 districts and 200+ villages in Odisha.',
  },
];

export default function OurStoryPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US â€¢ OUR STORY"
        title="Our Story: Conceptualised in 2022 for Educational & Social Progress"
        subtitle="From a coastal village school vision in Bhadrak to empowering 10,000+ community members and graduates across 10 districts of Odisha."
        bottomShape="wave"
        bottomColor="#ffffff"
      />

      {/* 1. Narrative & Heritage Split */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    OUR BACKGROUND
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1B38] leading-tight mt-2">
                  Rooted in Coastal Odisha, Built for Lasting Empowerment
                </h2>
                <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed pt-2">
                  <p>
                    Dinabandhu Foundation was conceptualised and founded by{' '}
                    <strong className="text-[#0B1B38]">Dr. B. B. Panigrahi, IRS (Retd.)</strong>{' '}
                    in the memory of her late husband{' '}
                    <strong className="text-[#0B1B38]">Mr. Dr. B. B. Panigrahi, IRS (Retd.)</strong>{' '}
                    in 2022.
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

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    href="/about/our-founder"
                    className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-md transition-all"
                  >
                    <span>Meet Our Founder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/about/vision-mission"
                    className="inline-flex items-center gap-2 bg-[#F4F7FB] hover:bg-blue-50 text-[#0B1B38] text-xs font-semibold px-5 py-2.5 rounded-full border border-[#193B8A]/30 transition-all"
                  >
                    <span>Read Vision &amp; Mission</span>
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <ScrollReveal animation="fade-left">
                <div className="relative aspect-[4/3] w-full rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl overflow-hidden shadow-2xl border border-slate-200 bg-[#0B1B38]">
                  <Image
                    src="/images/pillars/pillar-skill.jpg"
                    alt="Dinabandhu Foundation Academic & Skill Legacy"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200 text-center pt-2">
                  <div>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38] block">2022</span>
                    <span className="text-[11px] text-slate-500">Year Established</span>
                  </div>
                  <div>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#193B8A] block">10,000+</span>
                    <span className="text-[11px] text-slate-500">Students &amp; Youth</span>
                  </div>
                  <div>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#9A7B3E] block">10</span>
                    <span className="text-[11px] text-slate-500">Odisha Districts</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <SectionDivider variant="slant-down" fillColor="#F4F7FB" />
      </section>

      {/* 2. Chronological Heritage Timeline */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
          <ScrollReveal animation="fade-up">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                <span>JOURNEY ACROSS DECADES</span>
                <span className="h-[1px] w-7 bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                Key Milestones in Our 27+ Year Journey
              </h2>
            </div>
          </ScrollReveal>

          <div className="border-t border-b border-slate-300/80 divide-y divide-slate-300/80">
            {MILESTONES.map((m, idx) => (
              <ScrollReveal key={m.year} animation="fade-up" delay={idx * 60}>
                <div className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                  <div className="md:col-span-3 flex items-center gap-2 text-[#193B8A]">
                    <Calendar className="w-4 h-4 text-[#9A7B3E] flex-shrink-0" />
                    <span className="font-serif text-lg sm:text-xl font-bold">{m.year}</span>
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                      {m.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-5 text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#9A7B3E]" />
                <span>12AA &amp; 80G Certified Trust</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#193B8A]" />
                <span>Three Integrated Verticals</span>
              </span>
            </div>
            <Link
              href="/about/legal-status"
              className="inline-flex items-center gap-1 font-bold text-[#193B8A] hover:text-[#0B1B38]"
            >
              <span>View Legal Status &amp; Constitution</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <SectionDivider variant="curve-concave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
