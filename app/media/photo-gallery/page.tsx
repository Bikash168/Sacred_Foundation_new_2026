'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Calendar, MapPin, Maximize2, X } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import MediaNavBar from '@/components/MediaNavBar';
import { GALLERY_PHOTOS, GalleryPhoto } from '@/data/galleryImages';

export default function PhotoGalleryPage() {
  const [galleryCategory, setGalleryCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const filteredPhotos =
    galleryCategory === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === galleryCategory);

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="MEDIA CORNER • PHOTO GALLERY"
        title="Field Photo Gallery: Grassroots Action in Focus"
        subtitle="Visual documentation of mobile medical clinics, solar & vocational training labs, coastal plantations, and Women Self-Help Groups across Odisha."
        bottomShape="curve-convex"
        bottomColor="#ffffff"
      />

      {/* 1. Filterable Interactive Photo Gallery */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-10">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {[
              { id: 'all', label: `All Photos (${GALLERY_PHOTOS.length})` },
              { id: 'skilling', label: 'Skill Development' },
              { id: 'health', label: 'Public Health' },
              { id: 'environment', label: 'Environment' },
              { id: 'community', label: 'Community Welfare' },
              { id: 'campus', label: 'Campus & Facilities' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setGalleryCategory(cat.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                  galleryCategory === cat.id
                    ? 'bg-[#193B8A] text-white shadow-md border border-[#193B8A]'
                    : 'bg-[#F4F7FB] text-[#0B1B38] hover:border-[#D6AD60] border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredPhotos.map((photo, i) => (
              <ScrollReveal key={photo.id} animation="fade-up" delay={(i % 6) * 50}>
                <figure
                  onClick={() => setSelectedPhoto(photo)}
                  className="cursor-pointer group space-y-2.5"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#0B1B38] rounded-2xl overflow-hidden shadow-md border border-slate-200/80">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B38]/80 via-transparent to-[#0B1B38]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3.5 text-white">
                      <span className="text-[11px] font-semibold bg-[#0B1B38]/90 text-[#D6AD60] border border-[#D6AD60]/40 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Maximize2 className="w-3 h-3" />
                        <span>Zoom</span>
                      </span>
                      <span className="text-[10px] font-mono bg-black/60 px-2 py-0.5 rounded">
                        {photo.date}
                      </span>
                    </div>
                    <div className="absolute top-2.5 left-2.5">
                      <span className="text-[10px] font-bold tracking-wider text-[#0B1B38] bg-white/95 backdrop-blur-md px-2.5 py-0.5 rounded-full shadow-sm border border-[#D6AD60]/50">
                        {photo.categoryLabel}
                      </span>
                    </div>
                  </div>

                  <figcaption className="pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                      <MapPin className="w-3 h-3 text-[#193B8A] flex-shrink-0" />
                      <span>{photo.location}</span>
                    </div>
                    <h3 className="font-serif font-bold text-[#0B1B38] text-sm sm:text-base group-hover:text-[#193B8A] transition-colors leading-snug mt-0.5">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{photo.description}</p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>

          <MediaNavBar currentHref="/media/photo-gallery" />
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto && (
          <div
            className="fixed inset-0 z-50 bg-[#0B1B38]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D6AD60]/70"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-3 right-3 z-10 p-2 bg-[#0B1B38]/85 hover:bg-[#0B1B38] text-white rounded-full transition shadow-lg border border-[#D6AD60]/40"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#0B1B38]">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="p-4 sm:p-6 bg-[#F4F7FB] space-y-2 border-t border-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#0B1B38] bg-white px-3 py-1 rounded-full border border-[#D6AD60]/50">
                    {selectedPhoto.categoryLabel}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#193B8A]" />
                      {selectedPhoto.location}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#193B8A]" />
                      {selectedPhoto.date}
                    </span>
                  </div>
                </div>
                <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                  {selectedPhoto.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedPhoto.description}
                </p>
              </div>
            </div>
          </div>
        )}

        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
