'use client';

import React from 'react';
import Link from 'next/link';
import { Newspaper, Download, Mail, Phone, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import MediaNavBar from '@/components/MediaNavBar';
import { PRESS_HIGHLIGHTS } from '@/data/mediaCornerData';
import { FOUNDATION_META } from '@/data/foundationData';

const PRESS_REPORTS = [
  {
    title: 'Annual Audited Report 2025–26',
    type: 'Statutory Report',
    period: 'FY 2025-26',
    size: '2.4 MB • PDF',
  },
  {
    title: 'Impact Assessment Report: Green Skills & Youth Livelihoods',
    type: 'Impact Dossier',
    period: '2024–2026',
    size: '3.8 MB • PDF',
  },
  {
    title: 'Indevin CSR Apex Portfolio & Corporate Partnership Guide',
    type: 'CSR Deck',
    period: 'Current Edition',
    size: '4.1 MB • PDF',
  },
];

export default function PressCoveragePage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="MEDIA CORNER • PRESS COVERAGE"
        title="Press Coverage, Releases & Official Media Kit"
        subtitle="Read media features covering Dinabandhu Foundation’s grassroots impact in Odisha, request official fact sheets, or connect with our communications desk."
        bottomShape="curve-concave"
        bottomColor="#ffffff"
      />

      {/* 1. Featured Press Mentions */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
              <span>IN THE NEWS</span>
              <span className="h-[1px] w-7 bg-[#D6AD60]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              Highlighted Press Mentions &amp; Editorial Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PRESS_HIGHLIGHTS.map((item, idx) => (
              <ScrollReveal key={item.id} animation="fade-up" delay={idx * 70}>
                <article className="h-full bg-[#F4F7FB] p-6 rounded-2xl border border-slate-200/80 border-t-[3px] border-t-[#193B8A] space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#193B8A] bg-white px-2.5 py-1 rounded-full border border-slate-200">
                        {item.category}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{item.date}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#0B1B38] leading-snug">
                      {item.headline}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center gap-2 text-xs font-semibold text-[#9A7B3E]">
                    <Newspaper className="w-4 h-4 flex-shrink-0" />
                    <span>{item.publication}</span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Official Press & Statutory Fact Sheets */}
          <div className="bg-[#F4F7FB] rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
                MEDIA KIT &amp; FACT SHEETS
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                Downloadable Press Briefs &amp; Audited Reports
              </h3>
            </div>

            <div className="divide-y divide-slate-200 bg-white rounded-xl border border-slate-200">
              {PRESS_REPORTS.map((rep) => (
                <div
                  key={rep.title}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase text-[#193B8A]">
                      <span>{rep.type}</span>
                      <span className="text-slate-400">•</span>
                      <span className="font-mono text-slate-500">{rep.period}</span>
                      <span className="text-slate-400">•</span>
                      <span className="font-mono text-slate-400">{rep.size}</span>
                    </div>
                    <h4 className="font-serif text-base font-bold text-[#0B1B38]">{rep.title}</h4>
                  </div>

                  <a
                    href={`mailto:${FOUNDATION_META.email}?subject=Press%20Kit%20Request:%20${encodeURIComponent(rep.title)}`}
                    className="btn-shine inline-flex items-center gap-1.5 bg-[#0B1B38] hover:bg-[#193B8A] text-white text-xs font-semibold px-4 py-2 rounded-full whitespace-nowrap transition-all"
                  >
                    <Download className="w-3.5 h-3.5 text-[#D6AD60]" />
                    <span>Request Press Copy</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Media Relations Contact Box */}
          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6AD60] block">
                COMMUNICATIONS &amp; PRESS DESK
              </span>
              <h4 className="font-serif text-xl font-bold text-white">
                Journalists, Feature Writers &amp; Documentary Inquiries
              </h4>
              <div className="flex flex-wrap gap-4 text-xs text-slate-200 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#D6AD60]" />
                  {FOUNDATION_META.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#D6AD60]" />
                  {FOUNDATION_META.phone}
                </span>
              </div>
            </div>
            <Link
              href="/contact/enquiry-form"
              className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full whitespace-nowrap transition-all"
            >
              <span>Contact Press Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <MediaNavBar currentHref="/media/press-coverage" />
        </div>
        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
