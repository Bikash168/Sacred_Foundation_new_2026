'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Building2, Clock, Phone, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import ContactNavBar from '@/components/ContactNavBar';
import { FOUNDATION_META } from '@/data/foundationData';

export default function HeadOfficePage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="CONTACT US â€¢ HEAD OFFICE"
        title="Bhubaneswar Central Headquarters & Registered Trust Office"
        subtitle="Administrative home of Dinabandhu Foundation since 2022â€”coordinating technical education, Indevin CSR operations, and 10 district field teams across Odisha."
        bottomShape="step-gold"
        bottomColor="#ffffff"
      />

      {/* 1. HQ Overview Split */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    CENTRAL SECRETARIAT â€¢ KHORDHA
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] leading-tight mt-2">
                  Apex Coordination Desk in Bhubaneswar, Odisha
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed pt-2">
                  Our registered Head Office in Bhubaneswar houses the Foundation&rsquo;s Trustee
                  Secretariat, the Indevin CSR Project Monitoring Desk, statutory finance &amp;
                  audit compliance records, and coordination links with Trident Academy of
                  Technology and SkillEM.
                </p>

                <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-xs sm:text-sm pt-2">
                  <div className="py-3.5 flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-bold text-[#0B1B38]">Legal Entity</dt>
                      <dd className="text-slate-600">{FOUNDATION_META.fullName}</dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-bold text-[#0B1B38]">Location</dt>
                      <dd className="text-slate-600">{FOUNDATION_META.headquarters}</dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-bold text-[#0B1B38]">Office Hours</dt>
                      <dd className="text-slate-600">{FOUNDATION_META.hours}</dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                    <div>
                      <dt className="font-bold text-[#0B1B38]">Telephone &amp; Email</dt>
                      <dd className="text-slate-600">
                        {FOUNDATION_META.phone} â€¢{' '}
                        <a
                          href={`mailto:${FOUNDATION_META.email}`}
                          className="text-[#193B8A] font-semibold hover:underline"
                        >
                          {FOUNDATION_META.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    href="/contact/enquiry-form"
                    className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all"
                  >
                    <span>Schedule an Office Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/contact/training-centre-locations"
                    className="inline-flex items-center gap-2 bg-[#F4F7FB] hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/35 transition-all"
                  >
                    <span>View Field Training Centres</span>
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal animation="fade-left">
                <div className="relative aspect-[16/10] w-full rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden shadow-xl border border-slate-200 bg-[#0B1B38]">
                  <Image
                    src="/images/drive/photo_35_Facilities12.JPG"
                    alt="Bhubaneswar Tech Campus & Dinabandhu Foundation Headquarters"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="p-5 rounded-2xl bg-[#0B1B38] text-white flex items-start gap-3 border-l-4 border-l-[#D6AD60]">
                  <ShieldCheck className="w-5 h-5 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="font-serif text-sm sm:text-base font-bold text-white">
                      Registered Under Indian Trust Act, 1882 (Est. 2022)
                    </h3>
                    <p className="text-xs text-slate-300">
                      Holding active Section 12AA &amp; Section 80G status for tax-exempt institutional
                      and CSR partnerships.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
        <SectionDivider variant="wave" fillColor="#F4F7FB" />
      </section>

      {/* 2. Desks at HQ + Cross Navigation */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Indevin CSR Compliance Desk',
                desc: 'Project design, Schedule VII utilization reports, and CSR board coordination.',
                href: '/contact/partnership-enquiry',
                cta: 'Open Partnership Desk',
              },
              {
                title: 'SkillEM & Academic Admissions',
                desc: 'Vocational batch schedules, DDU-GKY/PMKVY enrollment, and Trident degree guidance.',
                href: '/contact/admission-training-enquiry',
                cta: 'Open Admissions Desk',
              },
              {
                title: 'District Field Coordination',
                desc: 'Connect with grassroots teams serving Bhadrak, Koraput, Nuapada, Ganjam, and Puri.',
                href: '/contact/training-centre-locations',
                cta: 'See Centre Locations',
              },
            ].map((desk) => (
              <div
                key={desk.title}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h4 className="font-serif text-lg font-bold text-[#0B1B38]">{desk.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{desk.desc}</p>
                </div>
                <Link
                  href={desk.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0504A5] pt-2"
                >
                  <span>{desk.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <ContactNavBar currentHref="/contact/head-office" />
        </div>
      </section>
    </div>
  );
}
