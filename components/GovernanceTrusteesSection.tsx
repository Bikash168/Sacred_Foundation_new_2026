'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface TrusteeCard {
  initials: string;
  photo?: string;
  name: string;
  role: string;
  bio: string;
}

const TRUSTEE_CARDS: TrusteeCard[] = [
  {
    initials: 'BP',
    photo: '/images/bb-panigrahi.jpg',
    name: 'Dr. B.B. Panigrahi, IRS (Retd.)',
    role: 'TRUSTEE',
    bio: "Governing Trustee of Dinabandhu Foundation, guiding the Trust's mission and accountability.",
  },
  {
    initials: 'SP',
    photo: '/images/smitarani-panigrahi.jpg',
    name: 'Mrs. Smita Panigrahi',
    role: 'TRUSTEE',
    bio: "Governing Trustee of Dinabandhu Foundation, guiding the Trust's mission and accountability.",
  },
];

export default function GovernanceTrusteesSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-white bg-texture-dots-light relative overflow-x-clip">
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Left Leadership Heading & CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <ScrollReveal animation="fade-right">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 sm:w-8 h-[1.5px] bg-[#D6AD60]" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                  OUR MANAGEMENT &amp; BOARD OF TRUSTEES
                </span>
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight mt-2.5">
                Governed with Vision, Integrity and Accountability
              </h2>

              <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#193B8A] my-4" />

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Registered under the Indian Trust Act 1882 and certified under
                Sections 12AA &amp; 80G.
              </p>

              <div className="pt-4">
                <Link
                  href="/about#governance"
                  className="inline-flex items-center gap-2 border border-[#193B8A]/65 hover:bg-[#193B8A] text-[#0B1B38] hover:text-white font-semibold text-xs sm:text-[13px] px-6 py-2.5 sm:py-3 rounded-full bg-white shadow-sm hover:shadow-md transition-all group"
                >
                  <span>Read Our Heritage &amp; Governance</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Clean Divided Leadership Directory Rows (Zero Boxed Dome Cards) */}
          <div className="lg:col-span-7 border-t border-b border-slate-200 divide-y divide-slate-200">
            {TRUSTEE_CARDS.map((card, idx) => (
              <ScrollReveal key={card.name} animation="fade-up" delay={idx * 70}>
                <div className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center gap-5 group hover:bg-[#F4F7FB]/60 px-2 sm:px-4 rounded-xl transition-colors">
                  {card.photo ? (
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-[#0F2761] border-2 border-[#D6AD60] ring-4 ring-[#D6AD60]/20 shadow-md group-hover:scale-105 transition-all duration-300 flex-shrink-0">
                      <Image
                        src={card.photo}
                        alt={card.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-[#0F2761] border-2 border-[#D6AD60] ring-4 ring-[#D6AD60]/15 text-white font-sans text-2xl font-bold flex items-center justify-center shadow-md group-hover:scale-105 transition-all duration-300 flex-shrink-0">
                      {card.initials}
                    </div>
                  )}

                  <div className="space-y-1.5 flex-1">
                    <span className="block text-[10px] font-bold tracking-[0.14em] text-[#193B8A] uppercase">
                      {card.role}
                    </span>
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                      {card.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.bio}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <SectionDivider variant="step-gold" fillColor="#0B1B38" accentGold />
    </section>
  );
}
