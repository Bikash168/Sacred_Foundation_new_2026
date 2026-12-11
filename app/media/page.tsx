'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  FileText,
  Download,
  Calendar,
  Image as ImageIcon,
  Newspaper,
  ArrowRight,
  X,
  Maximize2,
  MapPin,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { FOUNDATION_META } from '@/data/foundationData';
import { GALLERY_PHOTOS, GalleryPhoto } from '@/data/galleryImages';
import SocialIcons from '@/components/SocialIcons';

function MediaCornerContent() {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') as 'news' | 'events' | 'gallery' | 'reports') || 'news';
  const [activeTab, setActiveTab] = useState<'news' | 'events' | 'gallery' | 'reports'>(initialTab);
  const [galleryCategory, setGalleryCategory] = useState<string>('all');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab && ['news', 'events', 'gallery', 'reports'].includes(tab)) {
      setActiveTab(tab as 'news' | 'events' | 'gallery' | 'reports');
    }
  }, [searchParams]);

  const filteredPhotos =
    galleryCategory === 'all' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((p) => p.category === galleryCategory);

  const newsItems = [
    {
      date: 'November 2026',
      category: 'Skill Development',
      title: 'Dinabandhu Foundation Completes Green Skills Training for 2,000+ Odisha Youth',
      snippet:
        'Youth across Bhadrak, Puri, Balasore and Ganjam complete certified programs in solar installation, rainwater auditing, and organic composting under SkillEM initiative.',
      tag: 'Press Release',
    },
    {
      date: 'October 2026',
      category: 'Public Health',
      title: 'Mobile Diagnostic Clinic Reaches 15 Tribal Hamlets in Koraput',
      snippet:
        'Over 650 villagers received preventive screenings for diabetes, hypertension, and water-borne pathogens along with free nutritional supplements for mothers.',
      tag: 'Field Update',
    },
    {
      date: 'September 2026',
      category: 'Environment',
      title: 'Native Afforestation Drive Plants 25,000 Mangrove & Forest Saplings',
      snippet:
        'Collaborative initiative with Coastal Village Councils along the Bay of Bengal coastline in Bhadrak and Kendrapara to build natural cyclone barriers.',
      tag: 'Climate Action',
    },
    {
      date: 'August 2026',
      category: 'CSR Partnership',
      title: 'Dinabandhu Foundation Recognized as Leading CSR Apex Integrator in Eastern India',
      snippet:
        'Awarded for transparent fund execution under Section 12AA/80G, serving 200+ villages with audited impact metrics and verified governance.',
      tag: 'Statutory Impact',
    },
  ];

  const events = [
    {
      title: 'Odisha Green Skilling Conclave 2026',
      date: 'Upcoming • December 12, 2026',
      location: 'Bhubaneswar Campus',
      desc: 'Annual symposium bringing together industry leaders, solar enterprises, and 500 vocational trainees.',
      type: 'Conference',
      image: '/images/initiatives/bput-research-conclave.jpg',
    },
    {
      title: 'Coastal Health & Safe Water Yatra',
      date: 'Bi-Weekly Drive',
      location: 'Puri & Ganjam Districts',
      desc: 'Mobile preventive health camp conducting water testing, eye checkups, and nutritional screening.',
      type: 'Health Camp',
      image: '/images/initiatives/mega-blood-donation.jpg',
    },
    {
      title: 'DDU-GKY & PMKVY Youth Mobilization Drives',
      date: 'Monthly Drive',
      location: 'Bhadrak, Khordha & Nuapada',
      desc: 'Free counseling sessions for 10th/12th dropouts and graduates linking to government-certified trades.',
      type: 'SkillEM Skilling',
      image: '/images/initiatives/odsic-project-competition.jpg',
    },
    {
      title: 'Swachhta & Safe Water Community Literacy',
      date: 'Ongoing Initiative',
      location: '10 Districts in Odisha',
      desc: 'Door-to-door water chlorination education, toilet hygiene workshops, and youth clean-up rallies.',
      type: 'Sanitation',
      image: '/images/initiatives/swachhta-shramdaan.jpg',
    },
  ];

  const reports = [
    {
      title: 'Annual Audited Report 2025–26',
      type: 'Statutory Report',
      period: 'FY 2025-26',
      size: '2.4 MB • PDF',
      description:
        'Comprehensive financial statements, 12AA/80G compliance audit, governance report, and beneficiary reach across 10 Odisha districts.',
    },
    {
      title: 'Impact Assessment Report: Green Skills & Youth Livelihoods',
      type: 'Impact Report',
      period: '2024–2026',
      size: '3.8 MB • PDF',
      description:
        'Detailed analysis of 2,000+ trained youth, employment linkages, income upliftment data, and alignment with UN SDGs 1, 3, 10 & 13.',
    },
    {
      title: 'Grassroots Health & Water Screening Report',
      type: 'Field Study',
      period: '2025–2026',
      size: '1.9 MB • PDF',
      description:
        'Findings from mobile preventive clinics in Ganjam, Koraput and Puri on seasonal water-borne diseases and community nutrition.',
    },
    {
      title: 'Indevin CSR Apex Portfolio & Corporate Partnership Guide',
      type: 'CSR Deck',
      period: 'Current Edition',
      size: '4.1 MB • PDF',
      description:
        'Guidelines for corporate donors, CSR project matrices, monitoring methodologies, and tax-exemption mechanisms.',
    },
    {
      title: 'Quarterly Field Newsletter: Voices from Coastal Odisha',
      type: 'Newsletter',
      period: 'Q3 2026',
      size: '1.2 MB • PDF',
      description:
        'Highlights from village SHG handloom training, farm pond rejuvenation, and solar rooftop installations.',
    },
    {
      title: 'Event Report: Annual Skilling & Developed Odisha 2036 Conclave',
      type: 'Event Report',
      period: 'August 2026',
      size: '2.1 MB • PDF',
      description:
        'Proceedings and whitepaper on public-private CSR models for rural employment in Eastern India.',
    },
  ];

  const tabs: Array<{
    id: 'news' | 'events' | 'gallery' | 'reports';
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
      { id: 'news', label: 'News & Updates', icon: Newspaper },
      { id: 'events', label: 'Events & Campaigns', icon: Calendar },
      { id: 'gallery', label: 'Photo & Video Gallery', icon: ImageIcon },
      { id: 'reports', label: 'Annual & Impact Reports', icon: FileText },
    ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="MEDIA CORNER & PUBLICATIONS"
        title="Media Corner: News, Field Updates & Publications"
        subtitle="Explore ground-level dispatches, events & campaigns, photo & video galleries, audited annual reports, and newsletters from Dinabandhu Foundation."
        bottomShape="slant-down"
        bottomColor="#ffffff"
      />

      {/* 2. Interactive Navigation Tabs */}
      <section className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="flex overflow-x-auto no-scrollbar justify-start sm:justify-center gap-2 py-2.5 sm:py-3 px-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full font-semibold text-xs sm:text-sm whitespace-nowrap transition-all ${isActive
                    ? 'bg-gradient-to-r from-[#0B1B38] to-[#193B8A] text-white shadow-md scale-[1.03] border border-[#D6AD60]/50'
                    : 'bg-[#F4F7FB] text-[#0B1B38] hover:bg-slate-200/70 border border-slate-200'
                    }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D6AD60]' : 'text-[#193B8A]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Tab Content Section */}
      <section className="pt-12 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          {/* Tab 1: News & Updates - Clean Editorial Newsroom Feed (Zero Repetitive Cards) */}
          {activeTab === 'news' && (
            <div className="space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="max-w-2xl space-y-2">
                  <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span>PRESS &amp; DISPATCHES</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Latest Field Dispatches &amp; Press Coverage
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Stay updated on our activities across health, environment, and skilling in Odisha.
                  </p>
                </div>
              </ScrollReveal>

              <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 shadow-sm overflow-hidden">
                {newsItems.map((item, i) => (
                  <div
                    key={i}
                    className="p-6 sm:p-7 hover:bg-[#F4F7FB]/60 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-4 items-center group"
                  >
                    <div className="lg:col-span-3 space-y-1">
                      <span className="inline-block text-[10px] font-bold text-[#193B8A] uppercase tracking-wider bg-[#F4F7FB] px-2.5 py-0.5 rounded-full border border-[#D6AD60]/40">
                        {item.category}
                      </span>
                      <div className="text-xs text-slate-500 font-mono block pt-1">{item.date}</div>
                      <span className="text-[11px] font-semibold text-[#9A7B3E] block">{item.tag}</span>
                    </div>

                    <div className="lg:col-span-7 space-y-1.5">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] leading-snug group-hover:text-[#193B8A] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.snippet}</p>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <Link
                        href="/contact"
                        className="text-xs font-bold text-[#193B8A] hover:text-[#0B1B38] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                      >
                        <span>Media Inquiry</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Channels Live Feed Strip */}
              <div className="bg-[#0B1B38] bg-gradient-to-br from-[#0B1B38] via-[#132C63] to-[#0B1B38] text-white rounded-2xl p-6 sm:p-8 border border-[#D6AD60]/40 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden">
                <div className="absolute inset-0 bg-texture-dark-grid pointer-events-none" />
                <div className="relative z-10 text-center sm:text-left">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6AD60]">
                    REAL-TIME UPDATES
                  </span>
                  <h4 className="font-serif text-lg sm:text-xl font-bold text-white mt-1">
                    Follow Our Ground Operations On Social Media
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Live broadcasts from medical vans, sapling counts, and trainee placements updated weekly.
                  </p>
                </div>
                <div className="flex-shrink-0 relative z-10">
                  <SocialIcons variant="footer" />
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Events & Campaigns - Photo-First Editorial Figures */}
          {activeTab === 'events' && (
            <div className="space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="max-w-2xl space-y-2">
                  <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span>FIELD CALENDAR</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Grassroots Events &amp; Public Campaigns
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Active field drives bringing together youth, rural women, panchayats, and health professionals.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {events.map((ev, i) => (
                  <ScrollReveal key={i} animation="fade-up" delay={i * 80}>
                    <figure className="group space-y-4">
                      {ev.image && (
                        <div className="relative aspect-[16/9] w-full bg-[#0B1B38] rounded-2xl overflow-hidden shadow-md border border-slate-200/80">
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
                      )}
                      <figcaption className="space-y-2 pb-4 border-b border-slate-300/80">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-[#9A7B3E] font-semibold">{ev.date}</span>
                          <span className="text-slate-500">{ev.location}</span>
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38] group-hover:text-[#193B8A] transition-colors">
                          {ev.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ev.desc}</p>
                        <div className="pt-1">
                          <Link
                            href="/get-involved?type=volunteer"
                            className="text-xs text-[#193B8A] font-bold hover:text-[#0B1B38] hover:underline inline-flex items-center gap-1"
                          >
                            <span>Join Event</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </figcaption>
                    </figure>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Photo & Video Gallery with Lightbox */}
          {activeTab === 'gallery' && (
            <div className="space-y-6 sm:space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-2.5">
                  <div className="flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                    <span>FIELD DOCUMENTATION</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Moments from the Field: Grassroots Action in Focus
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Authentic documentation of community clinics, solar skill workshops, environmental drives, and women&apos;s self-help groups across 10 districts of Odisha.
                  </p>
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto mb-8">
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
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${galleryCategory === cat.id
                        ? 'bg-[#193B8A] text-white shadow-md scale-105 border border-[#193B8A]'
                        : 'bg-white text-[#0B1B38] hover:border-[#D6AD60] border border-slate-200'
                        }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </ScrollReveal>

              {/* Borderless Photo Tiles with Clean Captions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {filteredPhotos.map((photo, i) => (
                  <ScrollReveal key={photo.id} animation="fade-up" delay={(i % 6) * 70}>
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

                      <figcaption className="pb-3 border-b border-slate-300/70">
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                          <MapPin className="w-3 h-3 text-[#193B8A] flex-shrink-0" />
                          <span>{photo.location}</span>
                        </div>
                        <h4 className="font-serif font-bold text-[#0B1B38] text-sm sm:text-base group-hover:text-[#193B8A] transition-colors leading-snug mt-0.5">
                          {photo.title}
                        </h4>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{photo.description}</p>
                      </figcaption>
                    </figure>
                  </ScrollReveal>
                ))}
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
                      aria-label="Close"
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
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B1B38]">
                        {selectedPhoto.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {selectedPhoto.description}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Annual & Impact Reports - Structured Publications Ledger (No Repetitive Cards) */}
          {activeTab === 'reports' && (
            <div className="space-y-8">
              <ScrollReveal animation="fade-up">
                <div className="max-w-2xl space-y-2">
                  <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span>PUBLICATIONS ARCHIVE</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Annual Reports, Impact Reports &amp; Newsletters
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Request our audited annual accounts, CSR apex portfolios, and quarterly newsletters.
                  </p>
                </div>
              </ScrollReveal>

              <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-200 shadow-sm overflow-hidden">
                {reports.map((rep, i) => (
                  <div
                    key={i}
                    className="p-5 sm:p-7 hover:bg-[#F4F7FB]/60 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-[10px] font-bold text-[#193B8A] bg-[#F4F7FB] px-2.5 py-0.5 rounded-full border border-[#D6AD60]/40 uppercase">
                          {rep.type}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">{rep.period}</span>
                        <span className="text-[11px] font-mono text-slate-400">• {rep.size}</span>
                      </div>
                      <h3 className="font-serif text-base sm:text-lg font-bold text-[#0B1B38]">
                        {rep.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {rep.description}
                      </p>
                    </div>

                    <div className="flex-shrink-0">
                      <a
                        href={`mailto:${FOUNDATION_META.email}?subject=Request%20Report%20${encodeURIComponent(rep.title)}`}
                        className="btn-shine inline-flex items-center gap-1.5 bg-[#0B1B38] hover:bg-[#193B8A] text-white text-xs font-semibold px-4 py-2 rounded-full transition-all shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5 text-[#D6AD60]" />
                        <span>Request PDF</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <SectionDivider variant="peaks" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}

export default function MediaCornerPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0B1B38] text-sm font-medium">
          Loading media corner...
        </div>
      }
    >
      <MediaCornerContent />
    </Suspense>
  );
}
