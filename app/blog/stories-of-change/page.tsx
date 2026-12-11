'use client';

import React, { useState } from 'react';
import { BookOpen, ArrowRight, MapPin, Calendar, Tag } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import BlogNavBar from '@/components/BlogNavBar';
import { BLOG_STORIES, BlogArticle } from '@/data/blogPublicationsData';

export default function StoriesOfChangePage() {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | BlogArticle['category']
  >('all');
  const [expandedId, setExpandedId] = useState<string | null>(BLOG_STORIES[0].id);

  const visiblePosts =
    selectedCategory === 'all'
      ? BLOG_STORIES
      : BLOG_STORIES.filter((p) => p.category === selectedCategory);

  const featuredPost = visiblePosts[0];
  const secondaryPosts = visiblePosts.slice(1);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="BLOG • STORIES OF CHANGE"
        title="Blog / Stories of Change From Rural Odisha"
        subtitle="Long-form grassroots narratives showcasing how youth, women’s self-help groups, and rural councils reshape village resilience."
        bottomShape="peaks"
        bottomColor="#ffffff"
      />

      {/* Category Filter Pills */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="flex overflow-x-auto no-scrollbar justify-start sm:justify-center gap-2 py-2.5 sm:py-3 px-2">
            {[
              { id: 'all', label: `All Stories (${BLOG_STORIES.length})` },
              { id: 'women', label: 'Women’s Self-Reliance' },
              { id: 'skills', label: 'Green Skills' },
              { id: 'health', label: 'Public Health & Water' },
              { id: 'environment', label: 'Environment & Farming' },
            ].map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(cat.id as 'all' | BlogArticle['category'])
                  }
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0B1B38] to-[#193B8A] text-white shadow-md border border-[#D6AD60]/50'
                      : 'bg-[#F4F7FB] text-[#0B1B38] hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  <BookOpen
                    className={`w-3.5 h-3.5 ${isActive ? 'text-[#D6AD60]' : 'text-[#193B8A]'}`}
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Stream */}
      <section className="pt-12 pb-20 sm:pt-20 sm:pb-24 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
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
                    Featured:{' '}
                    <strong className="text-[#0B1B38]">{featuredPost.authorOrSubject}</strong>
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
                    <span>
                      {expandedId === featuredPost.id ? 'Collapse Full Story' : 'Read Full Story'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          )}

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
                        Featured: <strong className="text-[#0B1B38]">{post.authorOrSubject}</strong>{' '}
                        ({post.sdg})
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

          <BlogNavBar currentHref="/blog/stories-of-change" />
        </div>
        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
