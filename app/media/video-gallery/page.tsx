'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, MapPin, Clock, ExternalLink } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import MediaNavBar from '@/components/MediaNavBar';
import { VIDEO_HIGHLIGHTS } from '@/data/mediaCornerData';

const YOUTUBE_URL = 'https://youtube.com/@DinabandhuFoundation';

export default function VideoGalleryPage() {
  const [filterCat, setFilterCat] = useState<string>('All');

  const videos =
    filterCat === 'All'
      ? VIDEO_HIGHLIGHTS
      : VIDEO_HIGHLIGHTS.filter((v) => v.category === filterCat);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="MEDIA CORNER • VIDEO GALLERY"
        title="Video Documentaries & Field Dispatches"
        subtitle="Watch grassroots stories, mobile clinic journeys, tribal agroforestry profiles, and our 27+ year Odisha institutional legacy."
        bottomShape="step-gold"
        bottomColor="#ffffff"
      />

      {/* 1. Video Collection */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                <span>OFFICIAL DOCUMENTARY CHANNEL</span>
                <span className="h-[1px] w-7 bg-[#D6AD60]" />
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38]">
                Stories Captured From the Field
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Green Skills', 'Public Health', 'Environment', 'Institutional'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    filterCat === cat
                      ? 'bg-[#193B8A] text-white shadow-sm'
                      : 'bg-[#F4F7FB] text-[#0B1B38] border border-slate-200 hover:border-[#193B8A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videos.map((vid, idx) => (
              <ScrollReveal key={vid.id} animation="fade-up" delay={idx * 70}>
                <article className="h-full bg-[#F4F7FB] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col justify-between group">
                  <div>
                    <a
                      href={YOUTUBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative aspect-[16/9] w-full bg-[#0B1B38] overflow-hidden"
                    >
                      <Image
                        src={vid.thumbnail}
                        alt={vid.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute inset-0 bg-[#0B1B38]/35 group-hover:bg-[#0B1B38]/20 transition-colors flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full bg-[#D6AD60] text-[#0B1B38] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className="text-[10px] font-bold uppercase text-[#0B1B38] bg-white/95 px-2.5 py-1 rounded-full shadow-sm">
                          {vid.category}
                        </span>
                      </div>
                      <div className="absolute bottom-3 right-3">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-white bg-[#0B1B38]/85 px-2.5 py-1 rounded-full">
                          <Clock className="w-3 h-3 text-[#D6AD60]" />
                          {vid.duration}
                        </span>
                      </div>
                    </a>

                    <div className="p-6 space-y-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A7B3E]">
                        <MapPin className="w-3 h-3 text-[#193B8A]" />
                        {vid.location}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] leading-snug">
                        {vid.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{vid.summary}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-200/80">
                    <a
                      href={YOUTUBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#193B8A] hover:text-[#0504A5]"
                    >
                      <span>Watch on Official YouTube Channel</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="bg-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D6AD60] block">
                YOUTUBE CHANNEL
              </span>
              <h4 className="font-serif text-lg sm:text-xl font-bold text-white">
                Subscribe to @DinabandhuFoundation
              </h4>
              <p className="text-xs text-slate-300">
                Browse full field documentaries, annual conclaves, and beneficiary testimonials.
              </p>
            </div>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center gap-2 bg-[#D6AD60] hover:bg-[#c59b4e] text-[#0B1B38] text-xs font-bold px-5 py-2.5 rounded-full whitespace-nowrap transition-all"
            >
              <span>Visit YouTube Channel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <MediaNavBar currentHref="/media/video-gallery" />
        </div>
        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
