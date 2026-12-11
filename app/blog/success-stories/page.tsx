'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Award, MapPin, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import BlogNavBar from '@/components/BlogNavBar';
import { BLOG_STORIES } from '@/data/blogPublicationsData';

export default function SuccessStoriesPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="BLOG • SUCCESS STORIES"
        title="Verified Community & Beneficiary Success Stories"
        subtitle="Real breakthroughs achieved by SkillEM trainees, Women Self-Help Groups, farmers, and village councils across Odisha."
        bottomShape="curve-concave"
        bottomColor="#ffffff"
      />

      {/* 1. Milestone Case Studies Grid */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_STORIES.map((story, idx) => (
              <ScrollReveal key={story.id} animation="fade-up" delay={idx * 70}>
                <article className="h-full bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col justify-between">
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
                          {story.sdg}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block">
                        {story.categoryLabel} • {story.date}
                      </span>
                      <h2 className="font-serif text-xl font-bold text-[#0B1B38] leading-snug">
                        {story.title}
                      </h2>
                      <p className="text-xs font-semibold text-[#193B8A]">
                        Protagonist: {story.authorOrSubject}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {story.content[0]} {story.content[2]}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#0B1B38]">
                      <Award className="w-4 h-4 text-[#B69148] flex-shrink-0" />
                      <span>{story.outcomeStat}</span>
                    </span>
                    <Link
                      href="/blog/stories-of-change"
                      className="inline-flex items-center gap-1 font-bold text-[#193B8A] hover:text-[#0504A5] whitespace-nowrap"
                    >
                      <span>Full Essay</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D6AD60] block">
                EVIDENCE &amp; IMPACT DATA
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
                Explore Quantified Impact Data &amp; Baseline Metrics
              </h3>
            </div>
            <Link
              href="/impact/evidence-data"
              className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full whitespace-nowrap transition-all"
            >
              <span>View Evidence Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <BlogNavBar currentHref="/blog/success-stories" />
        </div>
        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
