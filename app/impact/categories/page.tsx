'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Award, ArrowRight, FileCheck2, MapPin, Layers } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import ImpactNavBar from '@/components/ImpactNavBar';
import {
  IMPACT_CATEGORIES,
  IMPACT_STORIES,
  ImpactCategoryId,
} from '@/data/impactStoriesData';

export default function ImpactCategoriesPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | ImpactCategoryId>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? IMPACT_CATEGORIES
      : IMPACT_CATEGORIES.filter((c) => c.id === activeFilter);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="IMPACT STORIES • SEGREGATED BY CATEGORY"
        title="Impact Stories by Focus Category"
        subtitle="Explore grassroots stories organized cleanly across Green Skills & Clean Energy, Preventive Health & Water, Women SHGs & Livelihoods, and Environment & Climate Action."
        bottomShape="curve-concave"
        bottomColor="#ffffff"
      />

      {/* Category Filter + Segregated Category Sections */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-14">
          {/* Category Segregator Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#9A7B3E]">
              <Layers className="w-4 h-4 text-[#193B8A]" />
              <span>Filter Stories by Category</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFilter === 'all'
                    ? 'bg-[#193B8A] text-white shadow-md'
                    : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A]'
                }`}
              >
                All Categories ({IMPACT_STORIES.length})
              </button>
              {IMPACT_CATEGORIES.map((cat) => {
                const count = IMPACT_STORIES.filter((s) => s.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveFilter(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      activeFilter === cat.id
                        ? 'bg-[#193B8A] text-white shadow-md'
                        : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A]'
                    }`}
                  >
                    {cat.shortTitle} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Segregated Sections */}
          <div className="space-y-16">
            {visibleCategories.map((cat) => {
              const catStories = IMPACT_STORIES.filter((s) => s.category === cat.id);
              return (
                <div key={cat.id} className="space-y-7">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-l-4 border-l-[#D6AD60] pl-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
                        {cat.kpiHeadline}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                        {cat.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                        {cat.description}
                      </p>
                    </div>
                    <Link
                      href={cat.slug}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0504A5] whitespace-nowrap"
                    >
                      <span>Open Dedicated {cat.shortTitle} Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    {catStories.map((story, idx) => (
                      <ScrollReveal key={story.id} animation="fade-up" delay={idx * 60}>
                        <article className="h-full bg-[#F4F7FB] rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm flex flex-col justify-between">
                          <div>
                            <div className="relative aspect-[16/9] w-full bg-[#0B1B38]">
                              <Image
                                src={story.image}
                                alt={story.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover"
                              />
                              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-[#0B1B38]/85 text-white px-2.5 py-1 rounded-full">
                                  <MapPin className="w-3 h-3 text-[#D6AD60]" />
                                  {story.district}
                                </span>
                                <span className="text-[10px] font-bold bg-[#D6AD60] text-[#0B1B38] px-2.5 py-1 rounded-full">
                                  {story.period}
                                </span>
                              </div>
                            </div>

                            <div className="p-6 space-y-3">
                              <div className="text-[11px] font-bold text-[#193B8A]">
                                {story.name} • {story.trade}
                              </div>
                              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] leading-snug">
                                {story.title}
                              </h3>
                              <blockquote className="text-xs sm:text-sm text-slate-600 italic border-l-2 border-[#D6AD60] pl-3 py-0.5 leading-relaxed">
                                &ldquo;{story.quote}&rdquo;
                              </blockquote>
                            </div>
                          </div>

                          <div className="px-6 pb-6 pt-3 border-t border-slate-200/80 space-y-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#0B1B38]">
                              <Award className="w-4 h-4 text-[#B69148] flex-shrink-0" />
                              <span>{story.impactMetric}</span>
                            </div>
                            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                              <span className="inline-flex items-center gap-1">
                                <FileCheck2 className="w-3.5 h-3.5 text-[#193B8A]" />
                                {story.evidenceSource}
                              </span>
                              <span className="font-bold text-[#9A7B3E]">{story.sdg}</span>
                            </div>
                          </div>
                        </article>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <ImpactNavBar currentHref="/impact/categories" />
        </div>

        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
