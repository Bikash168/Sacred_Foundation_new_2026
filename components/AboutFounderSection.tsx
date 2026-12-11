'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

export default function AboutFounderSection() {
  return (
    <section
      id="hero-next-section"
      className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-white bg-texture-dots-light relative overflow-hidden"
    >
      {/* Subtle ambient glow accents */}
      <div
        className="absolute top-12 -left-24 w-72 h-72 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-0 w-80 h-80 bg-[#193B8A]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 relative z-10">
        <div className="bg-[#F4F7FB]/80 border border-slate-200/80 border-l-4 border-l-[#D6AD60] rounded-3xl p-7 sm:p-10 lg:p-14 shadow-[0_18px_45px_-18px_rgba(11,27,56,0.12)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Circular Portrait of Dr. Biswabijoyee Panigrahi */}
            <div className="md:col-span-4 flex justify-center">
              <ScrollReveal animation="fade-right">
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden border-[3px] border-[#D6AD60] ring-8 ring-white shadow-2xl bg-slate-100">
                  <Image
                    src="/images/bb-panigrahi.jpg"
                    alt="Dr. Biswabijoyee Panigrahi — Founder"
                    fill
                    sizes="(max-width: 640px) 176px, (max-width: 1024px) 208px, 240px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: A Message from Our Founder */}
            <div className="md:col-span-8 space-y-4 text-center md:text-left">
              <ScrollReveal animation="fade-left">
                <div className="inline-flex items-center gap-2.5 justify-center md:justify-start">
                  <span className="w-6 h-[1.5px] bg-[#D6AD60]" />
                  <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                    FOUNDER&rsquo;S MESSAGE
                  </span>
                </div>

                <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-tight mt-2">
                  A Message from Our Founder
                </h2>

                <blockquote className="text-sm sm:text-base lg:text-[17px] text-slate-600 leading-relaxed pt-3">
                  &ldquo;At SACRED Foundation, our goal has always been to create a
                  meaningful impact in the lives of those affected by
                  environmental and social challenges. Our journey is rooted in
                  the belief that through resilience, compassion, and innovation,
                  we can empower communities to build a better future. Together,
                  we are striving to create sustainable solutions that not only
                  benefit our generation but future generations to come.&rdquo;
                </blockquote>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200/80">
                  <div>
                    <p className="font-sans text-base sm:text-lg font-bold text-[#0B1B38]">
                      - Dr. Biswabijoyee Panigrahi
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>

      <SectionDivider variant="slant-down" fillColor="#F4F7FB" />
    </section>
  );
}
