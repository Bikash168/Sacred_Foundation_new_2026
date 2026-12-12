'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import TrustBadges from '@/components/TrustBadges';

export default function LegalStatusPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US â€¢ LEGAL STATUS & REGISTRATIONS"
        title="Statutory Constitution, Trust Registration & Tax Exemptions"
        subtitle="Registered under the Indian Trust Act, 1882 at Bhubaneswar and certified under Sections 12AA and 80G of the Indian Income-tax Act, 1961."
        bottomShape="step-gold"
        bottomColor="#F4F7FB"
      />

      <TrustBadges />

      {/* Full Constitution & Ledger */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold text-[#D6AD60] uppercase tracking-[0.18em]">
                <ShieldCheck className="w-4 h-4" />
                <span>THE TRUST CONSTITUTION</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                The Trust &amp; Legal Mandate
              </h2>
              <div className="space-y-3.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <p>
                  Dr. B. B. Panigrahi, IRS (Retd.) formed{' '}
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
                  areas of Engineering, Biotechnology and Computer
                  Applications.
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

            <div className="lg:col-span-5 lg:pt-8 space-y-6">
              <dl className="border-t border-b border-white/20 divide-y divide-white/15 text-xs sm:text-sm">
                <div className="py-4 flex flex-wrap justify-between items-baseline gap-2">
                  <dt className="font-semibold text-white">Registration Act</dt>
                  <dd className="text-[#D6AD60]">Indian Trust Act, 1882</dd>
                </div>
                <div className="py-4 flex flex-wrap justify-between items-baseline gap-2">
                  <dt className="font-semibold text-white">Registering Jurisdiction</dt>
                  <dd className="text-slate-200">Bhubaneswar, Odisha</dd>
                </div>
                <div className="py-4 flex flex-wrap justify-between items-baseline gap-2">
                  <dt className="font-semibold text-white">Tax Exemption</dt>
                  <dd className="text-[#D6AD60]">Section 12AA Certified</dd>
                </div>
                <div className="py-4 flex flex-wrap justify-between items-baseline gap-2">
                  <dt className="font-semibold text-white">Donor Tax Relief</dt>
                  <dd className="text-[#D6AD60]">Section 80G (50% Exemption)</dd>
                </div>
                <div className="py-4 flex flex-wrap justify-between items-baseline gap-2">
                  <dt className="font-semibold text-white">CSR Eligibility</dt>
                  <dd className="text-slate-200">Schedule VII Compliant Apex Body</dd>
                </div>
                <div className="py-4 flex flex-wrap justify-between items-baseline gap-2">
                  <dt className="font-semibold text-white">Year of Formation</dt>
                  <dd className="text-slate-200">2022</dd>
                </div>
              </dl>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                  <span>Quarterly utilization certificates &amp; audited financials</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D6AD60] flex-shrink-0" />
                  <span>Geo-tagged project verification across 10 districts</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/about/annual-reports"
                  className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#e3be74] text-[#0B1B38] font-bold text-xs px-5 py-2.5 rounded-full transition-all"
                >
                  <span>Annual Reports</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/csr-partnerships"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-5 py-2.5 rounded-full border border-white/25 transition-all"
                >
                  <span>CSR Partnerships</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
