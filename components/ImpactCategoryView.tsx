'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Award, ArrowRight, FileCheck2, MapPin, TrendingUp } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import ImpactNavBar from '@/components/ImpactNavBar';
import {
  IMPACT_CATEGORIES,
  IMPACT_STORIES,
  ImpactCategoryId,
} from '@/data/impactStoriesData';

interface ImpactCategoryViewProps {
  categoryId: ImpactCategoryId;
}

/**
 * Reusable detailed impact category page rendering segregated grassroots stories
 * paired with baseline/outcome evidence, verified metrics, and field photography.
 */
export default function ImpactCategoryView({ categoryId }: ImpactCategoryViewProps) {
  const category =
    IMPACT_CATEGORIES.find((c) => c.id === categoryId) || IMPACT_CATEGORIES[0];
  const stories = IMPACT_STORIES.filter((s) => s.category === categoryId);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow={category.eyebrow}
        title={`${category.title}: Field Stories & Evidence`}
        subtitle={category.description}
        bottomShape="step-gold"
        bottomColor="#ffffff"
      />

      {/* 1. Category Highlight & Stories with Evidence */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          {/* Summary Banner */}
          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 border-l-4 border-l-[#D6AD60] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6AD60] block">
                CATEGORY IMPACT SNAPSHOT
              </span>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-white">
                {category.kpiHeadline}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">{category.kpiSubtext}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/impact/evidence-data"
                className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full transition-all"
              >
                <span>View All Evidence &amp; Data</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/impact/categories"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-5 py-2.5 rounded-full border border-white/25 transition-all"
              >
                <span>All Story Categories</span>
              </Link>
            </div>
          </div>

          {/* Evidence-Backed Stories */}
          <div className="space-y-10">
            {stories.map((story, idx) => (
              <ScrollReveal key={story.id} animation="fade-up" delay={idx * 70}>
                <article className="bg-[#F4F7FB] rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
                  {/* Photo Column */}
                  <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0B1B38]">
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B38]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold bg-[#0B1B38]/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        <MapPin className="w-3 h-3 text-[#D6AD60]" />
                        {story.district} District
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#D6AD60] text-[#0B1B38] px-2.5 py-1 rounded-full">
                        {story.sdg}
                      </span>
                    </div>
                  </div>

                  {/* Story + Quantitative Evidence Column */}
                  <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#193B8A]">
                        <span>{story.location}</span>
                        <span className="text-[#9A7B3E]">{story.period}</span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38] leading-snug">
                        {story.title}
                      </h3>

                      <div className="text-xs font-semibold text-[#193B8A]">
                        Participant: {story.name} • {story.trade}
                      </div>

                      <blockquote className="text-xs sm:text-sm text-slate-700 italic border-l-3 border-[#D6AD60] pl-4 py-1 leading-relaxed bg-white/70 rounded-r-lg">
                        &ldquo;{story.quote}&rdquo;
                      </blockquote>

                      {/* Quantitative Evidence Strip */}
                      <div className="grid grid-cols-1 xs:grid-cols-3 gap-3 pt-1">
                        {story.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="bg-white p-3 rounded-xl border border-slate-200/80"
                          >
                            <span className="font-serif text-base sm:text-lg font-bold text-[#193B8A] block">
                              {m.value}
                            </span>
                            <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Baseline vs Outcome Evidence */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white p-4 rounded-xl border border-slate-200/80">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                            Baseline Before Program
                          </span>
                          <p className="text-slate-700 mt-1 leading-relaxed">{story.baseline}</p>
                        </div>
                        <div className="sm:border-l sm:border-slate-200 sm:pl-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#193B8A] flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 text-[#D6AD60]" />
                            Documented Outcome
                          </span>
                          <p className="text-[#0B1B38] font-medium mt-1 leading-relaxed">
                            {story.outcome}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#0B1B38]">
                        <Award className="w-4 h-4 text-[#B69148] flex-shrink-0" />
                        <span>{story.impactMetric}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                        <FileCheck2 className="w-3.5 h-3.5 text-[#193B8A] flex-shrink-0" />
                        <span>Evidence: {story.evidenceSource}</span>
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ImpactNavBar currentHref={category.slug} />
        </div>

        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
