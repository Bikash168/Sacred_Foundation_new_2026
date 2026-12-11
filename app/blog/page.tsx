'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, ArrowRight, MapPin, Calendar, Tag } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';

interface BlogPost {
  id: string;
  category: 'women' | 'skills' | 'health';
  categoryLabel: string;
  title: string;
  authorOrSubject: string;
  district: string;
  sdg: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'puspalata-shg',
    category: 'women',
    categoryLabel: 'Women’s Self-Reliance',
    title: 'A Young Woman Finding Her Voice Through Tailoring & Micro-Enterprise',
    authorOrSubject: 'Puspalata Mohanty',
    district: 'Puri District',
    sdg: 'SDG 5 & 10',
    date: 'November 2026',
    readTime: '4 min read',
    excerpt:
      'Leading a 12-member Self-Help Group supplying school uniforms to local institutions, earning steady independent income and speaking with confidence in her panchayat.',
    content: [
      'Before joining Dinabandhu Foundation’s local stitching and micro-enterprise workshop, most women in Puspalata Mohanty’s coastal village had never managed independent savings or formal buyer orders.',
      'Through practical apparel design training, group bookkeeping, and market linkage workshops, Puspalata organized a 12-member Women’s Self-Help Group producing school uniforms and reusable cloth bags for neighboring schools.',
      'Today, the group manages regular monthly supply contracts with 100% micro-credit discipline—demonstrating how dignity of livelihood empowers women to participate confidently in household and community decisions.',
    ],
  },
  {
    id: 'ranjan-solar',
    category: 'skills',
    categoryLabel: 'Green Skills & Livelihoods',
    title: 'Staying in His Village: A Solar Technician’s Journey',
    authorOrSubject: 'Ranjan Barik',
    district: 'Bhadrak District',
    sdg: 'SDG 1 & 13',
    date: 'October 2026',
    readTime: '3 min read',
    excerpt:
      'Trained under the SkillEM green skills program, Ranjan now manages decentralized solar rooftops across 6 neighboring villages without needing to migrate to distant cities.',
    content: [
      'Like many young graduates across rural Bhadrak, Ranjan Barik once assumed steady technical employment meant migrating hundreds of kilometers away to metropolitan cities.',
      'After completing hands-on solar installation, inverter diagnostics, and clean-energy maintenance training through Dinabandhu Foundation’s SkillEM vertical, he launched a local maintenance service covering 6 surrounding villages.',
      'With over 45 rooftop solar installations supported locally, green skilling turned clean energy adoption into sustainable village-level entrepreneurship.',
    ],
  },
  {
    id: 'sanatan-water',
    category: 'health',
    categoryLabel: 'Public Health & Water',
    title: 'Eradicating Monsoon Diarrhea Through Community Water Audits',
    authorOrSubject: 'Sanatan Nayak & Village Council',
    district: 'Ganjam District',
    sdg: 'SDG 3 & 6',
    date: 'September 2026',
    readTime: '4 min read',
    excerpt:
      'Collaborated with Dinabandhu Foundation mobile health outreach to test tube wells, repair pipeline leakages, and equip rural families with practical water sanitization practices.',
    content: [
      'Every monsoon, recurring water-borne illnesses disrupted schooling and household health in rural pockets of Ganjam district.',
      'Working alongside Dinabandhu Foundation’s preventive health outreach team, local volunteers tested village borewells, flagged damaged distribution lines for immediate repair, and organized door-to-door chlorination and safe storage demonstrations.',
      'Within one season, participating hamlets reported stronger sanitation habits and significantly healthier families.',
    ],
  },
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogPost['category']>('all');
  const [expandedId, setExpandedId] = useState<string | null>(BLOG_POSTS[0].id);

  const visiblePosts =
    selectedCategory === 'all'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  const featuredPost = visiblePosts[0];
  const secondaryPosts = visiblePosts.slice(1);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="BLOG • VOICES FROM ODISHA"
        title="Stories of Change & Grassroots Reflections"
        subtitle="Personal journeys of youth, women’s self-help groups, artisans, and community stewards building resilient livelihoods across Odisha."
        bottomShape="peaks"
        bottomColor="#ffffff"
      />

      {/* 2. Filter Bar */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="flex overflow-x-auto no-scrollbar justify-start sm:justify-center gap-2 py-2.5 sm:py-3 px-2">
            {[
              { id: 'all', label: `All Blogs (${BLOG_POSTS.length})` },
              { id: 'women', label: 'Women’s Self-Reliance' },
              { id: 'skills', label: 'Green Skills' },
              { id: 'health', label: 'Public Health & Water' },
            ].map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id as 'all' | BlogPost['category'])}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0B1B38] to-[#193B8A] text-white shadow-md scale-[1.03] border border-[#D6AD60]/50'
                      : 'bg-[#F4F7FB] text-[#0B1B38] hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  <BookOpen className={`w-3.5 h-3.5 ${isActive ? 'text-[#D6AD60]' : 'text-[#193B8A]'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Editorial Blog Stream (Featured Lead Story + Clean Article Rows) */}
      <section className="pt-12 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
          {/* Featured Lead Story */}
          {featuredPost && (
            <ScrollReveal animation="fade-up">
              <article className="p-6 sm:p-10 bg-[#F4F7FB] border-l-4 border-[#D6AD60] rounded-r-3xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#193B8A]">
                    <Tag className="w-3.5 h-3.5 text-[#9A7B3E]" />
                    <span>FEATURED STORY • {featuredPost.categoryLabel}</span>
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {featuredPost.date} • {featuredPost.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] leading-snug">
                  {featuredPost.title}
                </h2>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#193B8A]" />
                    {featuredPost.district}
                  </span>
                  <span>
                    Featured: <strong className="text-[#0B1B38]">{featuredPost.authorOrSubject}</strong>
                  </span>
                  <span className="text-[#9A7B3E] font-semibold">{featuredPost.sdg}</span>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {featuredPost.excerpt}
                </p>

                {expandedId === featuredPost.id && (
                  <div className="pt-4 border-t border-slate-200/80 space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {featuredPost.content.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedId(expandedId === featuredPost.id ? null : featuredPost.id)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0B1B38] transition-colors"
                  >
                    <span>{expandedId === featuredPost.id ? 'Collapse Full Story' : 'Read Full Story'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          )}

          {/* Clean Divided Article List */}
          {secondaryPosts.length > 0 && (
            <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
              {secondaryPosts.map((post) => {
                const isExpanded = expandedId === post.id;
                return (
                  <article key={post.id} className="py-7 sm:py-8 space-y-3 group">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-3">
                        <span className="font-bold uppercase tracking-wider text-[#9A7B3E]">
                          {post.categoryLabel}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500 inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#193B8A]" />
                          {post.district}
                        </span>
                      </div>
                      <span className="font-mono text-slate-500 inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#9A7B3E]" />
                        {post.date} • {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {post.excerpt}
                    </p>

                    {isExpanded && (
                      <div className="pt-3 space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed border-l-2 border-[#193B8A] pl-4">
                        {post.content.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>
                    )}

                    <div className="pt-2 flex items-center justify-between text-xs">
                      <span className="text-slate-500">
                        Featured: <strong className="text-[#0B1B38]">{post.authorOrSubject}</strong> ({post.sdg})
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : post.id)}
                        className="inline-flex items-center gap-1 font-bold text-[#193B8A] hover:text-[#0B1B38] transition-colors"
                      >
                        <span>{isExpanded ? 'Show Less' : 'Read Story'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Bottom Full-Width Navy Strip */}
          <div className="p-6 sm:p-8 bg-[#0B1B38] bg-gradient-to-r from-[#0B1B38] via-[#132959] to-[#0B1B38] rounded-2xl text-white flex flex-col sm:flex-row justify-between items-center gap-4 shadow-xl border-l-4 border-l-[#D6AD60] relative overflow-hidden">
            <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
            <div className="relative z-10 text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D6AD60] block">
                SHARE OR CONTRIBUTE
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
                Want to Volunteer or Feature a Community Initiative?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 relative z-10">
              <Link
                href="/get-involved"
                className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#e3be74] text-[#0B1B38] font-bold text-xs px-5 py-2.5 rounded-full shadow-md transition-all"
              >
                <span>Get Involved</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/impact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-5 py-2.5 rounded-full border border-white/25 transition-all"
              >
                <span>Impact Stories</span>
              </Link>
            </div>
          </div>
        </div>

        <SectionDivider variant="curve-concave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
