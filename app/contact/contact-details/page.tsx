'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  ArrowRight,
  Plus,
  Minus,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import SocialIcons from '@/components/SocialIcons';
import ContactNavBar from '@/components/ContactNavBar';
import { FOUNDATION_META } from '@/data/foundationData';

const FAQS = [
  {
    q: 'Is Dinabandhu Foundation registered under Section 12AA and 80G?',
    a: 'Yes. Dinabandhu Foundation is a registered trust under the Indian Trust Act 1882 at Bhubaneswar and holds valid certifications under Sections 12AA and 80G of the Indian Income Tax Act 1961, qualifying donors for 50% tax deduction.',
  },
  {
    q: 'How does the foundation ensure transparent utilization of CSR funds?',
    a: 'We operate as an apex integrator under Indevin providing detailed project reports (DPR), audited utilization certificates, baseline-endline impact assessments, and geo-tagged project tracking across our 10 operational districts in Odisha.',
  },
  {
    q: 'Can individuals volunteer or intern with Dinabandhu Foundation?',
    a: 'Absolutely. We welcome college students, working professionals, and community activists to participate in our mobile medical camps, tree plantations, and digital literacy drives.',
  },
  {
    q: 'Where are the foundation’s educational institutions located?',
    a: 'Our flagship engineering and biotechnology institution, Trident Academy of Technology, and the SkillEM vocational development centers are headquartered in Bhubaneswar, Odisha, with field centres spreading across 10 districts.',
  },
];

export default function ContactDetailsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="CONTACT US • CONTACT DETAILS"
        title="Official Contact Details & Support Directory"
        subtitle="Connect with our Bhubaneswar Secretariat, district program coordinators, and official social communication channels."
        bottomShape="curve-concave"
        bottomColor="#ffffff"
      />

      {/* 1. Primary Contact Ledger + Social Links */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Phone,
                label: 'Official Helpline',
                value: FOUNDATION_META.phone,
                sub: 'Bhubaneswar Coordination Desk',
                href: `tel:${FOUNDATION_META.phone.replace(/\s+/g, '')}`,
              },
              {
                icon: Mail,
                label: 'Email Correspondence',
                value: FOUNDATION_META.email,
                sub: 'Responds within 24–48 business hours',
                href: `mailto:${FOUNDATION_META.email}`,
              },
              {
                icon: MapPin,
                label: 'Registered Secretariat',
                value: FOUNDATION_META.address,
                sub: 'Indian Trust Act 1882 Registered Trust',
              },
              {
                icon: Clock,
                label: 'Working Hours',
                value: FOUNDATION_META.hours,
                sub: 'Public & CSR Desk Availability',
              },
            ].map((card, idx) => (
              <ScrollReveal key={card.label} animation="fade-up" delay={idx * 60}>
                <div className="h-full bg-[#F4F7FB] p-6 rounded-2xl border border-slate-200/80 border-t-[3px] border-t-[#193B8A] space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center">
                    <card.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block">
                    {card.label}
                  </span>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="font-serif text-base sm:text-lg font-bold text-[#0B1B38] hover:text-[#193B8A] transition-colors block break-all"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="font-serif text-base sm:text-lg font-bold text-[#0B1B38]">
                      {card.value}
                    </p>
                  )}
                  <p className="text-xs text-slate-600">{card.sub}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#D6AD60]">
                <ShieldCheck className="w-4 h-4" />
                <span>OFFICIAL SOCIAL CHANNELS &amp; TRUST VERIFICATION</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Follow field updates across our 10 Odisha districts or reach the appropriate enquiry
                desk directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact/enquiry-form"
                className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full transition-all"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact/head-office"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-5 py-2.5 rounded-full border border-white/25 transition-all"
              >
                <span>Head Office Details</span>
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
              CONNECT ONLINE
            </span>
            <SocialIcons variant="card" />
          </div>
        </div>
        <SectionDivider variant="wave" fillColor="#F4F7FB" />
      </section>

      {/* 2. Quick FAQs & Cross Navigation */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B3E] block">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
              Quick Answers Before You Write
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 px-6 divide-y divide-slate-200">
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#0B1B38]">
                      {f.q}
                    </h3>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#193B8A] flex-shrink-0" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#193B8A] flex-shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <ContactNavBar currentHref="/contact/contact-details" />
        </div>
      </section>
    </div>
  );
}
