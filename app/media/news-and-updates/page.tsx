'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import SocialIcons from '@/components/SocialIcons';
import MediaNavBar from '@/components/MediaNavBar';
import { NEWS_DISPATCHES } from '@/data/mediaCornerData';

const CATEGORIES = [
  'All',
  'Skill Development',
  'Public Health',
  'Environment',
  'CSR Partnership',
  'Women Empowerment',
];

export default function NewsAndUpdatesPage() {
  const [selectedCat, setSelectedCat] = useState('All');

  const filteredNews =
    selectedCat === 'All'
      ? NEWS_DISPATCHES
      : NEWS_DISPATCHES.filter((n) => n.category === selectedCat);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="MEDIA CORNER • NEWS & UPDATES"
        title="News, Field Dispatches & Institutional Updates"
        subtitle="Stay informed on Dinabandhu Foundation’s green skills cohorts, mobile preventive health vans, afforestation drives, and Odisha community milestones."
        bottomShape="slant-down"
        bottomColor="#ffffff"
      />

      {/* 1. Dispatches Feed */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                <span>DISPATCH ARCHIVE</span>
                <span className="h-[1px] w-7 bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
                Recent Grassroots Updates
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    selectedCat === cat
                      ? 'bg-[#193B8A] text-white shadow-sm'
                      : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#F4F7FB] rounded-2xl border border-slate-200 divide-y divide-slate-200 shadow-sm overflow-hidden">
            {filteredNews.map((item, i) => (
              <ScrollReveal key={item.id} animation="fade-up" delay={i * 50}>
                <article className="p-6 sm:p-7 hover:bg-white/80 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-4 items-center group">
                  <div className="lg:col-span-3 space-y-1.5">
                    <span className="inline-block text-[10px] font-bold text-[#193B8A] uppercase tracking-wider bg-white px-2.5 py-0.5 rounded-full border border-[#D6AD60]/50">
                      {item.category}
                    </span>
                    <div className="text-xs text-slate-500 font-mono block pt-1">{item.date}</div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A7B3E]">
                      <MapPin className="w-3 h-3" />
                      {item.district}
                    </span>
                  </div>

                  <div className="lg:col-span-7 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.tag}
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.snippet}</p>
                  </div>

                  <div className="lg:col-span-2 lg:text-right">
                    <Link
                      href="/contact/enquiry-form"
                      className="text-xs font-bold text-[#193B8A] hover:text-[#0B1B38] inline-flex items-center gap-1"
                    >
                      <span>Media Enquiry</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132C63] to-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 border border-[#D6AD60]/40 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6AD60]">
                REAL-TIME UPDATES
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
                Follow Ground Operations on Official Channels
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Weekly updates from mobile medical vans, nursery plantations, and SkillEM cohorts.
              </p>
            </div>
            <div className="flex-shrink-0">
              <SocialIcons variant="footer" />
            </div>
          </div>

          <MediaNavBar currentHref="/media/news-and-updates" />
        </div>
        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
