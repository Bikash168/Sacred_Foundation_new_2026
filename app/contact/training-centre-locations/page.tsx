'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import ContactNavBar from '@/components/ContactNavBar';
import { ODISHA_DISTRICTS } from '@/data/foundationData';

const CENTRES = [
  {
    src: '/images/drive/photo_35_Facilities12.JPG',
    tag: 'Khordha • Capital Zone',
    name: 'Bhubaneswar Tech Campus & HQ',
    address: 'Bhubaneswar, Khordha District, Odisha',
    services: [
      'Trident Academy of Technology UG/PG Technical Programs',
      'CSR Command Center & Biotech Research Labs',
      'Central Secretariat & Partner Coordination Desk',
    ],
  },
  {
    src: '/images/drive/photo_37_IMG_20240229_114035.jpg',
    tag: 'Bhadrak • Coastal Odisha',
    name: 'Bhadrak SkillEM Training Center',
    address: 'Bhadrak District Field Hub, Coastal Odisha',
    services: [
      'DDU-GKY & PMKVY Trade Classrooms',
      'Electrical, Tailoring, Sewing & Computer Labs',
      'Youth Placement Counselling & Career Guidance',
    ],
  },
  {
    src: '/images/drive/photo_15_472067853_122132348918513320_7317603235333479596_n.jpg',
    tag: 'Ganjam & Coastal Belt',
    name: 'Southern Coastal Mobile Health Unit',
    address: 'Active Outreach Across Ganjam, Puri & Jagatsinghpur',
    services: [
      'Mobile Preventive Medical & Chronic Screening',
      'Drinking Water Quality & Borewell Testing',
      'Maternal Nutrition & Hygiene Awareness Camps',
    ],
  },
  {
    src: '/images/drive/photo_47_IMG_20251219_155359.jpg',
    tag: 'Koraput • Tribal Highlands',
    name: 'Koraput Tribal Agro Hub',
    address: 'Koraput District Highland Outreach Node, Odisha',
    services: [
      'Agroforestry & Native Sapling Distribution',
      'Organic Composting & Bio-Inputs Demonstrations',
      'Tribal Youth Vocational & Livelihood Linkages',
    ],
  },
];

export default function TrainingCentreLocationsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="CONTACT US • TRAINING CENTRE LOCATIONS"
        title="Training Centre & Field Outreach Locations"
        subtitle="Visit our Bhubaneswar campus, Bhadrak SkillEM center, Koraput agro hub, or connect with mobile district teams operating across 10 Odisha districts."
        bottomShape="curve-convex"
        bottomColor="#ffffff"
      />

      {/* 1. Primary 4 Training & Outreach Locations */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CENTRES.map((c, idx) => (
              <ScrollReveal key={c.name} animation="fade-up" delay={idx * 60}>
                <article className="h-full bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
                  <div className="relative aspect-[16/10] w-full bg-[#0B1B38]">
                    <Image
                      src={c.src}
                      alt={c.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-bold uppercase text-[#0B1B38] bg-[#D6AD60] px-3 py-1 rounded-full shadow-sm">
                        {c.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h2 className="font-serif text-xl font-bold text-[#0B1B38]">{c.name}</h2>
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#193B8A]">
                        <MapPin className="w-3.5 h-3.5 text-[#D6AD60] flex-shrink-0" />
                        <span>{c.address}</span>
                      </p>
                      <ul className="space-y-1.5 pt-2 text-xs text-slate-600">
                        {c.services.map((s) => (
                          <li key={s} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-slate-200">
                      <Link
                        href="/contact/admission-training-enquiry"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0504A5]"
                      >
                        <span>Enquire About This Centre</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <SectionDivider variant="peaks" fillColor="#F4F7FB" />
      </section>

      {/* 2. 10 Operational Districts Quick Locator + Cross Navigation */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B3E] block">
              DISTRICT OUTREACH COVERAGE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
              Districts Connected to Our Field Teams
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ODISHA_DISTRICTS.map((d) => (
              <div
                key={d.name}
                className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-1"
              >
                <span className="text-[10px] font-bold uppercase text-[#9A7B3E] block">
                  {d.zone}
                </span>
                <h3 className="font-serif text-base font-bold text-[#0B1B38]">{d.name}</h3>
                <p className="text-[11px] text-slate-600 line-clamp-2">{d.focus}</p>
              </div>
            ))}
          </div>

          <ContactNavBar currentHref="/contact/training-centre-locations" />
        </div>
      </section>
    </div>
  );
}
