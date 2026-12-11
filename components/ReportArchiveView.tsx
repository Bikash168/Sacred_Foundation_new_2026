'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, Download, CheckCircle2, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import BlogNavBar from '@/components/BlogNavBar';
import {
  PUBLICATION_SECTIONS,
  PublicationSectionConfig,
} from '@/data/blogPublicationsData';
import { FOUNDATION_META } from '@/data/foundationData';

interface ReportArchiveViewProps {
  sectionId: PublicationSectionConfig['id'];
}

/**
 * Reusable publications archive page rendering Annual Reports, Impact Reports,
 * Newsletters, or Event Reports with highlights and PDF request triggers.
 */
export default function ReportArchiveView({ sectionId }: ReportArchiveViewProps) {
  const section = PUBLICATION_SECTIONS[sectionId];

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow={section.eyebrow}
        title={section.title}
        subtitle={section.subtitle}
        bottomShape="step-gold"
        bottomColor="#ffffff"
      />

      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          {/* Top Overview Strip */}
          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 border-l-4 border-l-[#D6AD60] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6AD60] block">
                PUBLICATION ARCHIVE • {section.navLabel.toUpperCase()}
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                {section.summaryBannerTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {section.summaryBannerText}
              </p>
            </div>
            <Link
              href="/contact/partnership-enquiry"
              className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full whitespace-nowrap transition-all"
            >
              <span>Request Official Copy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Reports List */}
          <div className="space-y-6">
            {section.items.map((rep, idx) => (
              <ScrollReveal key={rep.id} animation="fade-up" delay={idx * 60}>
                <article className="bg-[#F4F7FB] rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="space-y-4 max-w-4xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#193B8A] bg-white px-3 py-1 rounded-full border border-[#D6AD60]/50">
                        <FileText className="w-3 h-3 text-[#9A7B3E]" />
                        {rep.type}
                      </span>
                      <span className="text-xs font-mono font-semibold text-[#9A7B3E]">
                        {rep.period}
                      </span>
                      <span className="text-xs font-mono text-slate-400">• {rep.size}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                      {rep.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {rep.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      {rep.highlights.map((h) => (
                        <li
                          key={h}
                          className="bg-white p-3 rounded-xl border border-slate-200/80 flex items-start gap-2 text-xs text-[#0B1B38]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex-shrink-0 lg:pt-2">
                    <a
                      href={`mailto:${FOUNDATION_META.email}?subject=Request%20${encodeURIComponent(rep.title)}`}
                      className="btn-shine inline-flex items-center gap-2 bg-[#0B1B38] hover:bg-[#193B8A] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 text-[#D6AD60]" />
                      <span>Request PDF</span>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <BlogNavBar currentHref={section.href} />
        </div>
        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
