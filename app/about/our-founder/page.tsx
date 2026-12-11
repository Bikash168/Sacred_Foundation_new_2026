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
        title="Late Sri Dinabandhu Panigrahi (1917–1997)"
        subtitle="A Commonwealth Scholar from coastal Bhadrak whose lifelong devotion to education inspired Mrs. Shovana Devi to establish Dinabandhu Foundation in 1999."
        bottomShape="step-gold"
        bottomColor="#ffffff"
      />

      {/* 1. Portrait Tablet & Full Biography */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <ScrollReveal animation="fade-right">
                <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132959] to-[#0B1B38] text-white rounded-t-[4.5rem] rounded-b-2xl p-6 sm:p-8 shadow-2xl border border-white/15 border-t-4 border-t-[#D6AD60] space-y-5 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                  <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full overflow-hidden shadow-xl ring-4 ring-[#D6AD60]/40 border-2 border-[#D6AD60] bg-[#f5efe3] relative z-10">
                    <Image
                      src="/images/dinabandhu-panigrahi.jpg"
                      alt="Late Sri Dinabandhu Panigrahi"
                      width={180}
                      height={180}
                      className="w-full h-full object-cover object-top"
                      priority
                    />
                  </div>

                  <div className="space-y-1 relative z-10">
                    <span className="text-[10px] sm:text-xs uppercase font-bold tracking-[0.16em] text-[#D6AD60] bg-white/10 px-3 py-1 rounded-full border border-[#D6AD60]/30">
                      OUR GUIDING INSPIRATION
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-white pt-1.5">
                      Late Sri Dinabandhu Panigrahi
                    </h2>
                    <p className="text-xs sm:text-sm text-[#D6AD60] font-mono font-semibold">
                      1917–1997 • Bhadrak, Odisha
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-slate-200 text-left border-t border-white/15 pt-4 relative z-10">
                    <li>
                      • <strong className="text-white">Commonwealth Scholar</strong> (University of Leeds, UK, 1946)
                    </li>
                    <li>
                      • <strong className="text-white">Master&rsquo;s in Education</strong> (Patna University &amp; University of Leeds)
                    </li>
                    <li>• Pioneer in Primary, Secondary &amp; Adult Education</li>
                    <li>• Village School Founder in Coastal Bhadrak</li>
                  </ul>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal animation="fade-left">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    BIOGRAPHY &amp; LEGACY
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B1B38] leading-tight mt-2">
                  From Humble Beginnings in Bhadrak to International Scholarship
                </h2>

                <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed pt-2">
                  <p>
                    Mr. Dinabandhu Panigrahi came from an extremely humble
                    background in the district of Bhadrak in coastal Odisha,
                    India. He was extremely passionate about getting educated to
                    the highest level, although he had lost his parents in early
                    childhood.
                  </p>
                  <p>
                    His determination eventually enabled him to acquire a
                    Master&rsquo;s Degree in Education from{' '}
                    <strong className="text-[#0B1B38]">Patna University</strong>{' '}
                    and then another Master&rsquo;s Degree in Education from the{' '}
                    <strong className="text-[#0B1B38]">
                      University of Leeds in the United Kingdom
                    </strong>
                    . He had been a student at Leeds with a Commonwealth
                    Scholarship granted to him by the British Government in
                    1946.
                  </p>
                  <p>
                    Returning home, he dedicated his life to educational
                    administration, focusing deeply on primary education,
                    secondary education and adult education. He was personally
                    responsible for setting up a school in his own native
                    village, which went on to do very well and shaped
                    generations of rural learners.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-1">
                    <GraduationCap className="w-5 h-5 text-[#193B8A]" />
                    <strong className="block font-serif text-sm text-[#0B1B38]">1946 Scholar</strong>
                    <span className="text-xs text-slate-500">University of Leeds, UK</span>
                  </div>
                  <div className="space-y-1">
                    <BookOpen className="w-5 h-5 text-[#9A7B3E]" />
                    <strong className="block font-serif text-sm text-[#0B1B38]">Adult Literacy</strong>
                    <span className="text-xs text-slate-500">Primary to Secondary Reform</span>
                  </div>
                  <div className="space-y-1">
                    <Award className="w-5 h-5 text-[#193B8A]" />
                    <strong className="block font-serif text-sm text-[#0B1B38]">Est. 1999</strong>
                    <span className="text-xs text-slate-500">Founded by Mrs. Shovana Devi</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <SectionDivider variant="slant-down" fillColor="#F4F7FB" />
      </section>

      {/* 2. Founding Visionary & Trust Perpetuation */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-6 text-center">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase block">
            CARRYING THE TORCH FORWARD
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
            Founded by Mrs. Shovana Devi in 1999
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed max-w-3xl mx-auto">
            In 1999, Mrs. Shovana Devi conceptualised Dinabandhu Foundation for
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
