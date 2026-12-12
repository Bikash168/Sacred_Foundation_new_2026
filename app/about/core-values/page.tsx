'use client';

import React from 'react';
import Link from 'next/link';
import {
  Scale,
  HeartHandshake,
  Sprout,
  BookOpenCheck,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';

const CORE_VALUES = [
  {
    num: '01',
    title: 'Transparency & Accountability',
    description:
      'Transparent, accountable and high-impact deployment of every fund entrusted to us. Every rupee is backed by utilization certificates, audited statements, and measurable community outcomes.',
    icon: Scale,
    accent: '#193B8A',
  },
  {
    num: '02',
    title: 'Inclusive Progress',
    description:
      'Equal access to world-standard opportunities for rural women, tribal youth, coastal communities, and underprivileged familiesâ€”training men and women side by side.',
    icon: HeartHandshake,
    accent: '#D6AD60',
  },
  {
    num: '03',
    title: 'Sustainability & Ecological Care',
    description:
      'Climate action, native afforestation, watershed conservation, and green skills that protect our soil and water while building lasting self-reliance.',
    icon: Sprout,
    accent: '#193B8A',
  },
  {
    num: '04',
    title: 'Empowerment Through Learning',
    description:
      'Instilling aggressive positive thinking, curiosity, out-of-the-box ideation, and practical execution capacity that turn potential into dignified careers.',
    icon: BookOpenCheck,
    accent: '#D6AD60',
  },
  {
    num: '05',
    title: 'Honesty & Integrity in Research',
    description:
      'Conducting rigorous, ethical research in biotechnology, engineering, and sustainable rural interventions with faculty expertise and scientific rigor.',
    icon: ShieldCheck,
    accent: '#193B8A',
  },
  {
    num: '06',
    title: 'Compassionate Grassroots Execution',
    description:
      'Working directly with village councils, Self-Help Groups, and local educators so communities take proud ownership of their own progress.',
    icon: Sparkles,
    accent: '#D6AD60',
  },
];

export default function CoreValuesPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US â€¢ CORE VALUES"
        title="Principles That Guide Every Classroom, Clinic & Village Program"
        subtitle="Built on Dr. B. B. Panigrahi, IRS (Retd.)â€™s ethos of honesty, hard work, aggressive positive thinking, and transparent social stewardship."
        bottomShape="peaks"
        bottomColor="#ffffff"
      />

      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <ScrollReveal key={val.title} animation="fade-up" delay={idx * 60}>
                  <div
                    className="pt-6 border-t-4 space-y-3 group"
                    style={{ borderTopColor: val.accent }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#F4F7FB] border border-slate-200 text-[#193B8A] flex items-center justify-center group-hover:bg-[#0B1B38] group-hover:text-[#D6AD60] transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-serif text-xl font-bold text-[#D6AD60]">
                        {val.num}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                      {val.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
              See how these values translate into transparent statutory compliance and audited CSR partnerships across Odisha.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about/legal-status"
                className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-semibold px-5 py-2.5 rounded-full shadow-md transition-all"
              >
                <span>Legal Status &amp; Registrations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/about/annual-reports"
                className="inline-flex items-center gap-2 bg-[#F4F7FB] hover:bg-blue-50 text-[#0B1B38] text-xs font-semibold px-5 py-2.5 rounded-full border border-slate-200 transition-all"
              >
                <span>Annual Reports</span>
              </Link>
            </div>
          </div>
        </div>

        <SectionDivider variant="step-gold" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
