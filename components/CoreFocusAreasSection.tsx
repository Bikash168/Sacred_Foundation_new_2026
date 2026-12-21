'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  HeartPulse,
  GraduationCap,
  Leaf,
  Check,
  ArrowRight,
  LucideIcon,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface FocusCard {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  items: string[];
  href: string;
  image: string;
  imageAlt: string;
  collageImages?: { src: string; alt: string }[];
  icon: LucideIcon;
  topBorderClass: string;
  iconBgClass: string;
}

const FOCUS_CARDS: FocusCard[] = [
  {
    id: 'focus-health',
    number: '01',
    title: 'Health & Community Well-being',
    tag: 'PREVENTIVE CARE & SANITATION',
    description:
      'Promoting community health awareness, preventive healthcare, maternal-child nutrition, clean drinking water, voluntary blood donation camps, and sanitation drives across rural hamlets.',
    items: [
      'Community Health Awareness',
      'Preventive Healthcare & Screenings',
      'Nutrition & Food Security',
      'Safe Water & Swachhta Hygiene',
    ],
    href: '/what-we-do/health',
    image: '/images/initiatives/blood-donation-camp-1.jpg',
    imageAlt: 'Voluntary Blood Donation Camp & Youth Red Cross Care Team',
    icon: HeartPulse,
    topBorderClass: 'border-t-[#193B8A]',
    iconBgClass: 'bg-[#193B8A]',
  },
  {
    id: 'focus-skills',
    number: '02',
    title: 'Education & Skill Development',
    tag: 'LIVELIHOODS & TECHNICAL EXCELLENCE',
    description:
      'Industry-aligned SkillEM vocational certifications (DDU-GKY & PMKVY), digital literacy, women entrepreneurship, and higher technical education via Trident Academy of Technology.',
    items: [
      'Vocational & Technical Training',
      'Digital Literacy & Youth Readiness',
      'Women SHG Entrepreneurship',
      'BPUT & Innovation Conclaves',
    ],
    href: '/what-we-do/skill-development',
    image: '/images/initiatives/bput-research-conclave.jpg',
    imageAlt: 'BPUT Research Conclave & Skill Development Showcase',
    collageImages: [
      {
        src: '/images/initiatives/climate-clock-team.jpg',
        alt: 'Students with 1.5°C Climate Clock Initiative',
      },
      {
        src: '/images/initiatives/ro-technical-training.jpg',
        alt: 'Technical & Vocational Skill Training Session',
      },
      {
        src: '/images/initiatives/bput-hackathon-2026.jpg',
        alt: 'BPUT Hackathon 2026 Winners & Mentors',
      },
    ],
    icon: GraduationCap,
    topBorderClass: 'border-t-[#D6AD60]',
    iconBgClass: 'bg-[#0B1B38]',
  },
  {
    id: 'focus-environment',
    number: '03',
    title: 'Environment & Sustainability',
    tag: 'CLEAN ENERGY & CLIMATE ACTION',
    description:
      'Safeguarding coastal and rural ecosystems through on-grid rooftop solar infrastructure, automated organic composting, MBBR sewage water recycling, waste segregation, and native afforestation.',
    items: [
      'Rooftop Solar Clean Energy',
      'Automated Organic Composting',
      'MBBR Water Recycling & Green House',
      'Waste Segregation & Afforestation',
    ],
    href: '/what-we-do/environment-and-sustainability',
    image: '/images/initiatives/coastal-cleanup-day.jpg',
    imageAlt: 'International Ocean Coastal Clean Up Day Drive',
    collageImages: [
      {
        src: '/images/initiatives/coastal-cleanup-day.jpg',
        alt: 'International Ocean Coastal Clean Up Day Drive',
      },
      {
        src: '/images/initiatives/rooftop-solar-founders.jpg',
        alt: 'Rooftop Solar Clean Energy Installation',
      },
    ],
    icon: Leaf,
    topBorderClass: 'border-t-[#193B8A]',
    iconBgClass: 'bg-[#193B8A]',
  },
];

export default function CoreFocusAreasSection() {
  const scrollToCard = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#F4F7FB] bg-texture-grid-light relative overflow-x-clip">
      <div
        className="absolute -top-24 right-1/4 w-96 h-96 bg-[#193B8A]/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 left-1/4 w-80 h-80 bg-[#D6AD60]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT SIDE: Constant / Sticky Heading & Core Narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 sm:w-8 h-[1.5px] bg-[#D6AD60]" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#9A7B3E] uppercase">
                CORE FOCUS AREAS
              </span>
            </div>

            <h2 className="font-sans text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-[#0B1B38] leading-tight">
              Three Areas. One Purpose: Healthier, Greener, Skilled Communities
            </h2>

            <div className="w-12 h-[2px] bg-[#D6AD60]" />

            <div className="space-y-3 text-xs sm:text-sm md:text-[15px] text-slate-600 leading-relaxed">
              <p>
                We believe that a healthier society, a sustainable environment,
                and a skilled population are the foundations of meaningful
                development.
              </p>
              <p>
                Across 10 Odisha districts and 200+ rural and coastal villages,
                our three pillars reinforce one another to build dignified,
                climate-resilient livelihoods.
              </p>
            </div>

            {/* Quick Index Switcher Anchors */}
            <div className="pt-2 space-y-2 border-t border-slate-200/90">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block pt-2">
                Jump to Focus Area
              </span>
              <div className="flex flex-wrap gap-2">
                {FOCUS_CARDS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => scrollToCard(c.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-[#193B8A] text-xs font-bold text-[#0B1B38] hover:text-[#193B8A] shadow-sm transition-all"
                  >
                    <span className="text-[#D6AD60]">{c.number}</span>
                    <span>{c.title.split(' & ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/what-we-do"
                className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow-md transition-all"
              >
                <span>Explore All Focus Programs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: Scrollable 3 Architectural Cards Column */}
          <div className="lg:col-span-7 space-y-7 sm:space-y-8">
            {FOCUS_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <ScrollReveal key={card.number} animation="fade-up" delay={idx * 70}>
                  <article
                    id={card.id}
                    className={`bg-white rounded-tl-[2.75rem] rounded-br-[2.75rem] rounded-tr-xl rounded-bl-xl overflow-hidden shadow-[0_14px_40px_-14px_rgba(11,27,56,0.12)] border border-slate-200/80 border-t-[3px] ${card.topBorderClass} hover:shadow-xl transition-all duration-300 group flex flex-col`}
                  >
                    {/* Full-Width Natural Aspect Photo Banner or Collage */}
                    <div className="relative w-full bg-[#0B1B38] overflow-hidden">
                      {'collageImages' in card && card.collageImages ? (
                        <div className="grid grid-cols-2 gap-1 bg-white">
                          {card.collageImages.map((img, i) => (
                            <div
                              key={i}
                              className={`overflow-hidden ${
                                i === 2 ? 'col-span-2' : ''
                              }`}
                            >
                              <Image
                                src={img.src}
                                alt={img.alt}
                                width={i === 2 ? 1200 : 600}
                                height={i === 2 ? 500 : 400}
                                sizes={
                                  i === 2
                                    ? '(max-width: 1024px) 100vw, 55vw'
                                    : '(max-width: 1024px) 50vw, 28vw'
                                }
                                className={`w-full object-cover block group-hover:scale-[1.03] transition-transform duration-500 ${
                                  i === 2 ? 'h-48 sm:h-56' : 'h-36 sm:h-44'
                                }`}
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <Image
                          src={card.image}
                          alt={card.imageAlt}
                          width={1200}
                          height={600}
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="w-full h-auto block group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      )}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <div
                          className={`w-9 h-9 rounded-xl ${card.iconBgClass} text-white flex items-center justify-center shadow-md`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white/95 text-[#0B1B38] shadow-sm">
                          {card.number}
                        </span>
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-5 sm:p-6 flex flex-col justify-between space-y-3.5">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E]">
                            {card.tag}
                          </span>
                          <span className="font-sans text-2xl font-bold text-slate-200 select-none leading-none">
                            {card.number}
                          </span>
                        </div>

                        <h3 className="font-sans text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors leading-snug">
                          {card.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {card.description}
                        </p>

                        <ul className="grid grid-cols-1 xs:grid-cols-2 gap-x-3 gap-y-1.5 pt-2 text-[11px] sm:text-xs text-slate-700">
                          {card.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-1.5">
                              <Check className="w-3.5 h-3.5 text-[#B69148] flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-slate-100">
                        <Link
                          href={card.href}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0504A5] transition-colors group/link"
                        >
                          <span>Explore this area</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>

      <SectionDivider variant="curve-convex" fillColor="#ffffff" />
    </section>
  );
}
