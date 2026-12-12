'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Send,
} from 'lucide-react';
import TrustBadges from '@/components/TrustBadges';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { FOUNDATION_META } from '@/data/foundationData';

const CSR_HIGHLIGHTS = [
  {
    num: '01',
    title: '12AA & 80G Certification',
    desc: 'Immediate 50% tax deductions for contributing entities under the Indian Income Tax Act 1961.',
  },
  {
    num: '02',
    title: 'Complete Financial Auditing & Real-time Transparency',
    desc: 'Quarterly utilization certificates, audited expense books, geo-tagged field records, and baseline-endline impact assessment.',
  },
  {
    num: '03',
    title: 'Multi-Disciplinary Academic & Engineering Backing',
    desc: 'Backed by faculty and laboratory resources of Trident Academy of Technology for environmental testing, water validation, and high-tech skilling.',
  },
  {
    num: '04',
    title: 'Presence in 10 High-Priority Odisha Districts',
    desc: 'Direct village network across Bhadrak, Khordha, Puri, Ganjam, Balasore, Kendrapara, Jagatsinghpur, Jajpur, Koraput, and Nuapada.',
  },
];

export default function CSRPartnershipsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    designation: '',
    email: '',
    phone: '',
    csrPillar: 'Skill Development & Green Jobs',
    districtPreference: 'Any / Need Assessment Based',
    estimatedBudget: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="CORPORATE SOCIAL RESPONSIBILITY (CSR) DESK"
        title="Partner With Dinabandhu Foundation for High-Impact CSR Programs"
        subtitle="As a Section 12AA & 80G registered apex body, we ensure transparent, accountable, and audited deployment of corporate CSR funds across Health, Environment, Education, and Skill Development in Odisha."
        bottomShape="step-gold"
        bottomColor="#F4F7FB"
      />

      {/* 2. Trust Badges */}
      <TrustBadges />

      {/* 3. Apex Integrator Value Proposition - Clean Numbered Checklist + Statutory Ledger */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal animation="fade-right">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span>INDEVIN CSR VERTICAL</span>
                    <span className="h-[1px] w-10 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] leading-tight">
                    Why Corporations Choose Dinabandhu Foundation as Their CSR Apex Partner
                  </h2>
                  <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
                    Under the brand <strong className="text-[#0B1B38]">&ldquo;Indevin&rdquo;</strong>, Dinabandhu Foundation acts as an apex integrator for corporate CSR mandates. We bridge the gap between corporate boards and grassroots communities, ensuring 100% statutory compliance under Schedule VII of the Indian Companies Act, 2013.
                  </p>
                </div>

                {/* Divided Numbered Editorial Rows (No Stacked Cards) */}
                <div className="divide-y divide-slate-200 border-t border-b border-slate-200 mt-6">
                  {CSR_HIGHLIGHTS.map((item) => (
                    <div key={item.num} className="py-4 sm:py-5 flex items-start gap-4">
                      <span className="font-serif text-lg sm:text-xl font-bold text-[#D6AD60] flex-shrink-0 pt-0.5">
                        {item.num}
                      </span>
                      <div className="space-y-1">
                        <strong className="font-serif text-[#0B1B38] text-sm sm:text-base block">
                          {item.title}
                        </strong>
                        <span className="text-xs sm:text-sm text-slate-600 leading-relaxed block">
                          {item.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Single Signature Dark Statutory Credentials Plaque with Ledger Rows */}
            <div className="lg:col-span-5">
              <ScrollReveal animation="fade-left">
                <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132C63] to-[#0B1B38] text-white rounded-tl-[3.25rem] rounded-br-[3.25rem] rounded-tr-xl rounded-bl-xl p-6 sm:p-8 shadow-[0_24px_60px_-18px_rgba(11,27,56,0.45)] border border-[#D6AD60]/40 space-y-5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                  <div className="absolute inset-0 bg-texture-noise pointer-events-none" />

                  <div className="flex items-center gap-3.5 relative z-10 pb-3 border-b border-white/15">
                    <div className="p-3 bg-[#D6AD60]/15 text-[#D6AD60] rounded-2xl border border-[#D6AD60]/30 shadow-lg">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-white">Statutory Credentials</h3>
                      <p className="text-xs text-slate-300">Indian Trust &amp; Tax Authorities</p>
                    </div>
                  </div>

                  <dl className="divide-y divide-white/15 text-xs text-slate-200 relative z-10">
                    <div className="py-3 flex flex-wrap justify-between items-center gap-x-4 gap-y-1">
                      <dt>Trust Act Registration</dt>
                      <dd className="font-bold text-white text-right">Indian Trust Act 1882</dd>
                    </div>
                    <div className="py-3 flex flex-wrap justify-between items-center gap-x-4 gap-y-1">
                      <dt>Income Tax Exemption</dt>
                      <dd className="font-bold text-[#D6AD60] text-right">Section 12AA Regd.</dd>
                    </div>
                    <div className="py-3 flex flex-wrap justify-between items-center gap-x-4 gap-y-1">
                      <dt>Donor Tax Deduction</dt>
                      <dd className="font-bold text-[#D6AD60] text-right">Section 80G Certified</dd>
                    </div>
                    <div className="py-3 flex flex-wrap justify-between items-center gap-x-4 gap-y-1">
                      <dt>Jurisdiction</dt>
                      <dd className="font-bold text-white text-right">Bhubaneswar, Odisha</dd>
                    </div>
                    <div className="py-3 flex flex-wrap justify-between items-center gap-x-4 gap-y-1">
                      <dt>Year of Establishment</dt>
                      <dd className="font-bold text-white text-right">2022 (27+ Years Legacy)</dd>
                    </div>
                  </dl>

                  <div className="pt-2 relative z-10">
                    <a
                      href={`mailto:${FOUNDATION_META.email}?subject=CSR%20Partnership%20Enquiry`}
                      className="btn-shine w-full flex items-center justify-center gap-2 bg-[#D6AD60] hover:bg-[#e3be74] text-[#0B1B38] font-bold py-3.5 rounded-full transition-all text-xs uppercase tracking-wider shadow-lg transform hover:-translate-y-0.5"
                    >
                      <span>Direct Email to CSR Secretariat</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <SectionDivider variant="slant-down" fillColor="#ffffff" />
      </section>

      {/* 4. Corporate Inquiry Form */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <ScrollReveal animation="zoom-in">
            <div className="bg-white rounded-[2.5rem] rounded-tr-md rounded-bl-md p-6 sm:p-10 lg:p-12 border border-slate-200 border-t-4 border-t-[#193B8A] shadow-[0_24px_60px_-20px_rgba(11,27,56,0.14)] space-y-8 relative overflow-hidden">
              <div className="text-center space-y-2.5">
                <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                  <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  <span>PROPOSAL &amp; PARTNERSHIP INTAKE</span>
                  <span className="h-[1px] w-7 bg-[#D6AD60]" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                  Submit a Corporate CSR Collaboration Request
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
                  Share your corporate CSR priorities. Our institutional planning team in Bhubaneswar will prepare a customized DPR (Detailed Project Report) within 3 working days.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#F4F7FB] border border-[#D6AD60]/60 rounded-2xl text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-serif text-xl font-bold text-[#0B1B38]">Thank You For Reaching Out!</h4>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Your CSR partnership inquiry has been logged with the Dinabandhu Foundation CSR Desk. Our team will contact you at{' '}
                    <strong className="text-[#193B8A]">{formData.email}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Company / Organization Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Tata Power / Vedanta / Tech Mahindra"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Contact Person &amp; Designation *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contactPerson}
                        onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                        placeholder="e.g. Ananya Das, Head of CSR"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="csr@company.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Phone / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Focus Area of Interest
                      </label>
                      <select
                        value={formData.csrPillar}
                        onChange={(e) => setFormData({ ...formData, csrPillar: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      >
                        <option>Skill Development &amp; Green Jobs</option>
                        <option>Public Health &amp; Mobile Diagnostic Clinics</option>
                        <option>Environment, Native Tree Plantation &amp; Water</option>
                        <option>Women SHG Micro-Enterprise Upliftment</option>
                        <option>Primary &amp; English Education Enhancement</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Estimated Project Budget
                      </label>
                      <input
                        type="text"
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        placeholder="e.g. â‚¹10 Lakhs - â‚¹50 Lakhs"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                      Project Scope / Specific Mandate
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your organization's CSR mandate, preferred districts or timelines..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-shine w-full bg-gradient-to-r from-[#0B1B38] via-[#193B8A] to-[#0B1B38] hover:from-[#193B8A] hover:to-[#0B1B38] text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-[#D6AD60]/40 transform hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4 text-[#D6AD60]" />
                    <span>Submit CSR Partnership Request</span>
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>

        <SectionDivider variant="curve-convex" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
