'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import WhereWeWorkNavBar from '@/components/WhereWeWorkNavBar';
import { ODISHA_DISTRICTS } from '@/data/foundationData';

export default function DistrictsServedPage() {
  const [selectedDistrict, setSelectedDistrict] = useState(ODISHA_DISTRICTS[0].name);

  const activeDistrictData =
    ODISHA_DISTRICTS.find((d) => d.name === selectedDistrict) || ODISHA_DISTRICTS[0];

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="WHERE WE WORK • DISTRICTS SERVED"
        title="10 Districts Served Across Odisha"
        subtitle="Select any operational district on our interactive Odisha footprint to inspect ground realities, regional context, and localized community programs."
        bottomShape="curve-concave"
        bottomColor="#ffffff"
      />

      {/* 1. Interactive Map & Active District Dossier */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Map Column */}
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                        Official Operational Map of Odisha
                      </h2>
                      <p className="text-xs text-slate-500">
                        Highlighted districts signify active field interventions
                      </p>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 bg-[#193B8A] text-white rounded-full whitespace-nowrap shadow-sm">
                      {ODISHA_DISTRICTS.length} Districts
                    </span>
                  </div>

                  <div className="relative rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden border border-slate-200 bg-[#F4F7FB] aspect-[4/3] flex items-center justify-center shadow-md">
                    <Image
                      src="/images/odisha-map.png"
                      alt="Official Map of Odisha highlighting Dinabandhu Foundation Operational Districts"
                      width={600}
                      height={480}
                      className="object-contain w-full h-full p-3"
                      priority
                    />
                  </div>

                  <div>
                    <span className="text-[10px] sm:text-xs font-bold text-[#9A7B3E] uppercase tracking-[0.14em] block mb-2.5">
                      Select a district to view localized initiatives:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {ODISHA_DISTRICTS.map((d) => (
                        <button
                          key={d.name}
                          type="button"
                          onClick={() => setSelectedDistrict(d.name)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                            selectedDistrict === d.name
                              ? 'bg-[#193B8A] text-white shadow-md scale-105'
                              : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A] hover:text-[#193B8A]'
                          }`}
                        >
                          {d.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Active District Dossier Column */}
            <div className="lg:col-span-6 space-y-6 border-t pt-8 lg:border-t-0 lg:pt-0 lg:border-l lg:border-slate-200 lg:pl-10">
              <ScrollReveal animation="fade-left">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                    <div>
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#9A7B3E]">
                        {activeDistrictData.zone}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] mt-1">
                        {activeDistrictData.name} District
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        Operational District • Dinabandhu Foundation Odisha Network
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center flex-shrink-0 shadow-md">
                      <MapPin className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200">
                    <div className="pb-4">
                      <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] uppercase tracking-wider block">
                        Core Strategic Focus
                      </span>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38] mt-1">
                        {activeDistrictData.focus}
                      </h4>
                    </div>

                    <div className="py-4">
                      <span className="text-[10px] sm:text-xs font-bold text-[#9A7B3E] uppercase tracking-wider block">
                        Ground Realities &amp; Context
                      </span>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                        {activeDistrictData.description}
                      </p>
                    </div>

                    <div className="pt-4 pl-4 border-l-4 border-[#193B8A]">
                      <span className="text-[10px] sm:text-xs font-bold text-[#193B8A] uppercase tracking-wider block">
                        Key Grassroots Interventions
                      </span>
                      <p className="text-xs sm:text-sm text-[#0B1B38] font-medium mt-1">
                        {activeDistrictData.keyWork}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-wrap gap-3">
                    <Link
                      href="/get-involved?type=volunteer"
                      className="btn-shine bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full transition shadow-md"
                    >
                      Volunteer in {activeDistrictData.name}
                    </Link>
                    <Link
                      href="/csr-partnerships"
                      className="bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full border border-[#193B8A]/50 transition"
                    >
                      Sponsor District Project
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <SectionDivider variant="peaks" fillColor="#F4F7FB" />
      </section>

      {/* 2. Complete 10-District Directory */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
              <span>DISTRICT-BY-DISTRICT DIRECTORY</span>
              <span className="h-[1px] w-7 bg-[#D6AD60]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              Complete Profile of Our 10 Districts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Click any district title to inspect it in the interactive dossier above.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-slate-300/80">
            {ODISHA_DISTRICTS.map((district, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <ScrollReveal key={district.name} animation="fade-up" delay={idx * 40}>
                  <div className="py-6 border-b border-slate-200/90 space-y-2.5 group">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-lg sm:text-xl font-bold text-[#D6AD60]">
                          {num}
                        </span>
                        <div>
                          <span className="text-[10px] font-mono font-bold text-[#193B8A] uppercase tracking-[0.14em] block">
                            {district.zone}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDistrict(district.name);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors text-left"
                          >
                            {district.name} District
                          </button>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#193B8A] transition-colors flex-shrink-0 mt-1" />
                    </div>

                    <p className="text-xs font-bold text-[#0B1B38] pl-7 sm:pl-8">
                      Focus: {district.focus}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7 sm:pl-8">
                      {district.description}
                    </p>
                    <p className="text-xs text-[#193B8A] font-medium pl-7 sm:pl-8">
                      Interventions: {district.keyWork}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <WhereWeWorkNavBar currentHref="/where-we-work/districts-served" />
        </div>
      </section>
    </div>
  );
}
