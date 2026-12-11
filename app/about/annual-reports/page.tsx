'use client';

import React from 'react';
import Link from 'next/link';
import { Download, ArrowRight, FileText } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { FOUNDATION_META } from '@/data/foundationData';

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
    desc: 'Detailed analysis of 2,000+ trained youth, employment linkages, income upliftment data, and alignment with UN SDGs 1, 3, 10 & 13.',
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
  {
    title: 'Quarterly Field Newsletter: Voices from Coastal Odisha',
    type: 'Newsletter',
    period: 'Q3 2026',
    size: '1.2 MB • PDF',
    desc: 'Highlights from village SHG handloom training, farm pond rejuvenation, and solar rooftop installations.',
  },
  {
    title: 'Event Report: Annual Skilling & Developed Odisha 2036 Conclave',
    type: 'Event Report',
    period: 'August 2026',
    size: '2.1 MB • PDF',
    desc: 'Proceedings and whitepaper on public-private CSR models for rural employment in Eastern India.',
  },
];

export default function AnnualReportsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US • ANNUAL REPORTS & DISCLOSURES"
        title="Audited Annual Reports, Impact Assessments & Newsletters"
        subtitle="Access Dinabandhu Foundation’s statutory financial records, CSR governance decks, and field impact studies."
        bottomShape="slant-down"
        bottomColor="#ffffff"
      />

      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-3">
                <FileText className="w-4 h-4 text-[#193B8A]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  PUBLICATIONS LEDGER
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                Statutory Financials &amp; Program Publications
              </h2>
            </div>

            <Link
              href="/media?tab=reports"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0B1B38] flex-shrink-0"
            >
              <span>Open Media Corner Publications</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
            {ANNUAL_REPORTS.map((rep) => (
              <div
                key={rep.title}
                className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F4F7FB]/70 px-2 sm:px-4 transition-colors"
              >
                <div className="space-y-1.5 max-w-3xl">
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

          <div className="p-6 sm:p-8 bg-[#F4F7FB] rounded-2xl border-l-4 border-[#D6AD60] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <strong className="font-serif text-base sm:text-lg text-[#0B1B38] block">
                Need Custom CSR Utilization Certificates or Legal Copies?
              </strong>
              <span className="text-xs sm:text-sm text-slate-600">
                Corporate compliance teams can reach out directly to our Bhubaneswar secretariat for 12AA, 80G, and CSR-1 filings.
              </span>
            </div>
            <Link
              href="/csr-partnerships"
              className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-semibold px-5 py-2.5 rounded-full flex-shrink-0"
            >
              <span>CSR Secretariat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <SectionDivider variant="curve-concave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
