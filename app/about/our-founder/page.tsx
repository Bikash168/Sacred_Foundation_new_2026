'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, GraduationCap, BookOpen, Award } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';

export default function OurFounderPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US • OUR FOUNDER & INSPIRATION"
        title="Dr. B. B. Panigrahi, IRS (Retd.)"
        subtitle="A Commonwealth Scholar from coastal Bhadrak whose lifelong devotion to education inspired Dr. B. B. Panigrahi, IRS (Retd.) to establish Dinabandhu Foundation in 2022."
        bottomShape="step-gold"
        bottomColor="#ffffff"
      />

      {/* 1. Portrait Tablet & Full Biography */}
      {/* 2. Founding Visionary & Trust Perpetuation */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6 text-center">
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full overflow-hidden border-4 border-[#D6AD60] shadow-lg bg-white">
            <Image
              src="/images/bb-panigrahi.jpg"
              alt="Dr. B. B. Panigrahi, IRS (Retd.)"
              width={160}
              height={160}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase block">
            CARRYING THE TORCH FORWARD
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
            Founded by Dr. B. B. Panigrahi, IRS (Retd.) in 2022
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-3xl mx-auto">
            In 2022, Dr. B. B. Panigrahi, IRS (Retd.) conceptualised Dinabandhu Foundation for
            Educational Research and Socio Economic Development as a living
            tribute to her late husband&rsquo;s ideals—appointing Dr. B. B.
            Panigrahi and Mrs. Smita Panigrahi as trustees to carry forward his
            commitment to quality education, livelihoods, and community service.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/about/our-team"
              className="btn-shine inline-flex items-center gap-2 bg-[#0B1B38] hover:bg-[#193B8A] text-white text-xs font-semibold px-6 py-3 rounded-full shadow-md transition-all"
            >
              <span>Meet Our Trustees &amp; Team</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D6AD60]" />
            </Link>
            <Link
              href="/about/our-story"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#0B1B38] text-xs font-semibold px-6 py-3 rounded-full border border-slate-200 transition-all"
            >
              <span>Read Full Foundation Story</span>
            </Link>
          </div>
        </div>

        <SectionDivider variant="curve-convex" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
