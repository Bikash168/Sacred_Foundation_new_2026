'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import MediaNavBar from '@/components/MediaNavBar';
import { CAMPAIGN_EVENTS } from '@/data/mediaCornerData';

export default function EventsAndCampaignsPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="MEDIA CORNER • EVENTS & CAMPAIGNS"
        title="Grassroots Events, Drives & Public Campaigns"
        subtitle="Join conferences, bi-weekly coastal health yatras, monthly DDU-GKY/PMKVY youth mobilization drives, and statewide clean-water campaigns across Odisha."
        bottomShape="curve-concave"
        bottomColor="#ffffff"
      />

      {/* 1. Campaigns Showcase */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
              <span>FIELD CALENDAR</span>
              <span className="h-[1px] w-7 bg-[#D6AD60]" />
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
              Upcoming &amp; Recurring Field Initiatives
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Bringing youth, women Self-Help Groups, panchayat elders, and health specialists
              together on the ground.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CAMPAIGN_EVENTS.map((ev, i) => (
              <ScrollReveal key={ev.id} animation="fade-up" delay={i * 70}>
                <figure className="h-full bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col justify-between group">
                  <div>
                    <div className="relative aspect-[16/9] w-full bg-[#0B1B38] overflow-hidden">
                      <Image
                        src={ev.image}
                        alt={ev.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] sm:text-xs font-bold text-[#D6AD60] bg-[#0B1B38]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#D6AD60]/40 shadow-sm">
                          {ev.type}
                        </span>
                      </div>
                    </div>

                    <figcaption className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[#9A7B3E] font-semibold">
                          <Calendar className="w-3.5 h-3.5" />
                          {ev.date}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#193B8A]" />
                          {ev.location}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ev.desc}</p>
                    </figcaption>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-200/80 flex items-center justify-between">
                    <Link
                      href="/get-involved/volunteer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0504A5]"
                    >
                      <span>Participate as Volunteer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/contact/enquiry-form"
                      className="text-xs font-semibold text-slate-500 hover:text-[#0B1B38]"
                    >
                      Host in Your Block
                    </Link>
                  </div>
                </figure>
              </ScrollReveal>
            ))}
          </div>

          <MediaNavBar currentHref="/media/events-and-campaigns" />
        </div>
        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
