'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FileCheck2,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import AnimatedCounter from '@/components/AnimatedCounter';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import ImpactNavBar from '@/components/ImpactNavBar';
import {
  IMPACT_CATEGORIES,
  IMPACT_STORIES,
  ImpactCategoryId,
} from '@/data/impactStoriesData';
import { FOUNDATION_META, UN_SDGS } from '@/data/foundationData';

export default function ImpactEvidenceDataPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ImpactCategoryId>('all');

  const records =
    selectedCategory === 'all'
      ? IMPACT_STORIES
      : IMPACT_STORIES.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="IMPACT STORIES • EVIDENCE & DATA"
        title="Impact Evidence, Field Data & Documented Outcomes"
        subtitle="Every story we publish is backed by baseline context, measurable household outcomes, field photography, and verifiable institutional logs."
        bottomShape="slant-up"
        bottomColor="#1B3A86"
      />

      {/* 1. Headline Audited Metrics Strip */}
      <section className="pt-8 pb-20 sm:pt-12 sm:pb-24 bg-[#1B3A86] bg-gradient-to-r from-[#22469E] via-[#1B3A86] to-[#132963] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-6 gap-x-4 lg:gap-0 lg:divide-x divide-white/20 text-center">
            {FOUNDATION_META.stats.map((stat, idx) => (
              <ScrollReveal key={stat.label} animation="fade-up" delay={idx * 50}>
                <div className="px-3 py-2">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#D6AD60] block leading-none">
                    <AnimatedCounter value={stat.value} />
                  </span>
                  <span className="text-xs font-bold text-white block mt-2">{stat.label}</span>
                  <span className="text-[10px] text-blue-100/80 block mt-0.5">{stat.detail}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <SectionDivider variant="wave" fillColor="#ffffff" />
      </section>

      {/* 2. Verified Stories with Baseline vs. Outcome Evidence */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E]">
                <BarChart3 className="w-4 h-4 text-[#193B8A]" />
                <span>FIELD EVIDENCE DOSSIER</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
                Verified Field Stories Paired With Quantitative Evidence
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Inspect before-and-after baselines, tracked outcome indicators, and source verification
                across our Odisha intervention districts.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-[#193B8A] text-white shadow-md'
                    : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A]'
                }`}
              >
                All Records ({IMPACT_STORIES.length})
              </button>
              {IMPACT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-[#193B8A] text-white shadow-md'
                      : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A]'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {records.map((rec, idx) => (
              <ScrollReveal key={rec.id} animation="fade-up" delay={idx * 40}>
                <article className="bg-[#F4F7FB] rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-3">
                    <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#0B1B38] border border-slate-200">
                      <Image
                        src={rec.image}
                        alt={rec.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 25vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-9 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-[#193B8A] text-white px-2.5 py-1 rounded-full">
                          {rec.categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B1B38] bg-white px-2.5 py-1 rounded-full border border-slate-200">
                          <MapPin className="w-3 h-3 text-[#D6AD60]" />
                          {rec.district}
                        </span>
                        <span className="text-[11px] font-bold text-[#9A7B3E]">{rec.period}</span>
                      </div>
                      <span className="text-[10px] font-bold bg-[#FFF8EB] text-[#9A7B3E] border border-[#D6AD60]/40 px-2.5 py-1 rounded-full">
                        {rec.sdg}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                        {rec.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#193B8A] mt-0.5">
                        {rec.name} • {rec.trade}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {rec.metrics.map((m) => (
                        <div key={m.label} className="bg-white p-3 rounded-xl border border-slate-200">
                          <span className="font-serif text-base font-bold text-[#193B8A] block">
                            {m.value}
                          </span>
                          <span className="text-[11px] text-slate-500">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white p-3.5 rounded-xl border border-slate-200">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-500 block">
                          Baseline Data
                        </span>
                        <p className="text-slate-700 mt-0.5">{rec.baseline}</p>
                      </div>
                      <div className="md:border-l md:border-slate-200 md:pl-3">
                        <span className="text-[10px] font-bold uppercase text-[#193B8A] flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 text-[#D6AD60]" />
                          Verified Outcome
                        </span>
                        <p className="text-[#0B1B38] font-medium mt-0.5">{rec.outcome}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 pt-1">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1B38]">
                        <FileCheck2 className="w-3.5 h-3.5 text-[#193B8A]" />
                        Verification Source: {rec.evidenceSource}
                      </span>
                      <span className="font-bold text-[#193B8A]">{rec.impactMetric}</span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <SectionDivider variant="peaks" fillColor="#F4F7FB" />
      </section>

      {/* 3. SDG Alignment & Annual Reports Pointer */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {UN_SDGS.map((sdg) => (
              <div
                key={sdg.sdg}
                className="bg-white p-5 rounded-2xl border border-slate-200/80 border-t-4 space-y-2.5"
                style={{ borderTopColor: sdg.color }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold text-white px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: sdg.color }}
                  >
                    {sdg.sdg}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#193B8A]" />
                </div>
                <h4 className="font-serif text-base font-bold text-[#0B1B38]">{sdg.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{sdg.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D6AD60] block">
                TRANSPARENCY &amp; FIELD SUBMISSION
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-white">
                Explore Audited Reports or Share Field Documentation
              </h4>
              <p className="text-xs text-slate-300">
                Review institutional audit summaries or contact our Indevin CSR monitoring team with field evidence.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/about/annual-reports"
                className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full whitespace-nowrap transition-all"
              >
                <span>Annual Reports</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-5 py-2.5 rounded-full border border-white/25 whitespace-nowrap transition-all"
              >
                <span>Submit Field Data</span>
              </Link>
            </div>
          </div>

          <ImpactNavBar currentHref="/impact/evidence-data" />
        </div>
      </section>
    </div>
  );
}
