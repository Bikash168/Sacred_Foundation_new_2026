'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  HeartHandshake,
  Handshake,
  HandCoins,
  Building2,
  LucideIcon,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface ActionCard {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: LucideIcon;
}

const ACTION_CARDS: ActionCard[] = [
  {
    title: 'Volunteer With Us',
    description:
      'Join our field teams, youth skilling workshops and community drives, or apply for an internship on the ground.',
    ctaLabel: 'Become a volunteer',
    href: '/get-involved?type=volunteer',
    icon: HeartHandshake,
  },
  {
    title: 'Partner With Us',
    description:
      'Collaborate on research and grassroots programmes, or build a long-term partnership across our 10-district network.',
    ctaLabel: 'Explore partnerships',
    href: '/get-involved?type=collaborate',
    icon: Handshake,
  },
  {
    title: 'Support Our Mission',
    description:
      'Corporate CSR partners and donors contribute through a 12AA & 80G certified trust with transparent fund execution.',
    ctaLabel: 'Support our work',
    href: '/csr-partnerships',
    icon: HandCoins,
  },
  {
    title: 'Contact Our Team',
    description:
      'Questions about programmes, partnerships or volunteering? Reach our Bhubaneswar team Mon–Sat, 10:00 AM – 6:00 PM IST.',
    ctaLabel: 'Get in touch',
    href: '/contact',
    icon: Building2,
  },
];

export default function GetInvolvedCtaSection() {
  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#0B1B38] text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-environment.jpg"
          alt="Dinabandhu Foundation Solar Clean Energy Infrastructure"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1B38]/90 via-[#0E2246]/85 to-[#0B1B38]/95" />
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10 space-y-14">
        {/* Asymmetric Split: Heading Left + 4 Open Interactive List Rows Right (Zero 4-Card Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-5">
            <ScrollReveal animation="fade-right">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 sm:w-8 h-[1.5px] bg-[#D6AD60]/80" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#D6AD60] uppercase">
                  GET INVOLVED TODAY
                </span>
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-white leading-tight mt-2.5">
                If You Believe in This Dream, Come Walk With Us
              </h2>

              <div className="w-10 h-[2px] bg-gradient-to-r from-[#D6AD60] to-[#3B82F6] my-4" />

              <p className="text-xs sm:text-sm text-slate-200/85 leading-relaxed">
                Whether you want to volunteer, partner as a corporate CSR donor,
                collaborate on research or intern on the ground — there is a
                meaningful role for you.
              </p>

              {/* Statutory Spotlight Quote Inline */}
              <div className="pt-4 mt-4 border-t border-white/15 space-y-2">
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#D6AD60] uppercase block">
                  SECTION 12AA &amp; 80G CERTIFIED APEX BODY
                </span>
                <h3 className="font-sans text-lg sm:text-xl font-bold text-white leading-snug">
                  Partner With Dinabandhu Foundation for CSR &amp; Grassroots Programs
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  As a registered trust under the Indian Trust Act 1882, we
                  ensure transparent, accountable and high-impact deployment of
                  corporate CSR funds across health, environment, education and
                  skill development in Odisha.
                </p>
                <div className="pt-3 flex flex-wrap gap-3">
                  <Link
                    href="/csr-partnerships"
                    className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c89d4c] text-[#0B1B38] font-bold text-xs sm:text-[13px] px-5 sm:px-6 py-2.5 rounded-full shadow-md transition-all group"
                  >
                    <span>Explore CSR Collaboration</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/get-involved"
                    className="inline-flex items-center justify-center border border-white/35 hover:border-white hover:bg-white/10 text-white font-semibold text-xs sm:text-[13px] px-5 sm:px-6 py-2.5 rounded-full transition-all"
                  >
                    Volunteer / Internship
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: 4 Clean Divided Action Strip Rows */}
          <div className="lg:col-span-7 border-t border-b border-white/15 divide-y divide-white/15">
            {ACTION_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <ScrollReveal key={card.title} animation="fade-up" delay={idx * 70}>
                  <Link
                    href={card.href}
                    className="py-6 px-3 sm:px-5 flex items-start sm:items-center justify-between gap-5 hover:bg-white/[0.06] hover:pl-6 transition-all duration-200 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#D6AD60] text-[#0B1B38] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform flex-shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-sans text-base sm:text-lg font-bold text-white group-hover:text-[#D6AD60] transition-colors">
                          {card.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed max-w-lg">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D6AD60] group-hover:text-white whitespace-nowrap flex-shrink-0">
                      <span className="hidden sm:inline">{card.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider variant="wave" fillColor="#F4F7FB" />
    </section>
  );
}
