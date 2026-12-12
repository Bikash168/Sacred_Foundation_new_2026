'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    number: '01',
    title: 'Health & Community Wellness',
    description:
      'Preventive healthcare awareness, diagnostic outreach, maternal-child nutrition, and clean drinking water across rural Odisha.',
    ctaLabel: 'Explore Health',
    href: '/what-we-do/health',
    image: '/images/hero/hero-health.jpg',
    imageAlt: 'Community Yoga, Meditation and Holistic Health Session',
  },
  {
    number: '01',
    title: 'Health & Community Wellness',
    description:
      'Preventive healthcare awareness, diagnostic outreach, maternal-child nutrition, and clean drinking water across rural Odisha.',
    ctaLabel: 'Explore Health',
    href: '/what-we-do/health',
    image: '/images/hero/hero-health-2.jpg',
    imageAlt: 'Community Health & Donation Drive at Trident Academy of Technology',
  },
  {
    number: '02',
    title: 'Environment & Sustainability',
    description:
      'Safeguarding coastal and rural ecosystems through solar energy adoption, native afforestation, and watershed conservation.',
    ctaLabel: 'Explore Environment',
    href: '/what-we-do/environment-and-sustainability',
    image: '/images/hero/hero-environment.jpg',
    imageAlt: 'Rooftop Solar Renewable Energy Array and Climate Action',
  },
  {
    number: '03',
    title: 'Skill Development & Livelihoods',
    description:
      'Empowering Odisha youth and women with industry-aligned technical education, vocational certifications, and green jobs.',
    ctaLabel: 'Explore Skill Development',
    href: '/what-we-do/skill-development',
    image: '/images/hero/hero-skill-1.jpg',
    imageAlt: 'Vocational & Technical Skill Development Workshop',
  },
  {
    number: '03',
    title: 'Skill Development & Livelihoods',
    description:
      'Empowering Odisha youth and women with industry-aligned technical education, vocational certifications, and green jobs.',
    ctaLabel: 'Explore Skill Development',
    href: '/what-we-do/skill-development',
    image: '/images/hero/hero-skill-2.jpg',
    imageAlt: 'Skill Development Students & Community Cohort',
  },
];

const SLIDE_DURATION_MS = 5500;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, activeIndex]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[90vh] flex items-end justify-start overflow-hidden bg-[#0B1B38] text-white pt-20 sm:pt-24 pb-16 sm:pb-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Full-Bleed Image Carousel (Clean, unfiltered photography) */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.number}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                sizes="100vw"
                priority={idx === 0}
                className={`object-cover object-center ${
                  isActive ? 'animate-ken-burns' : ''
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Left Carousel Arrow */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#193B8A]/85 hover:bg-[#0504A5] text-white border border-white/30 flex items-center justify-center shadow-lg transition-all hover:scale-105"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Carousel Arrow */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#193B8A]/85 hover:bg-[#0504A5] text-white border border-white/30 flex items-center justify-center shadow-lg transition-all hover:scale-105"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Gradient Scrim for Legibility */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0B1B38]/90 via-[#0B1B38]/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Bottom-Left Editorial Content Overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-14 sm:px-16 lg:px-20">
        <div className="max-w-xl border-l-4 border-[#D6AD60] pl-4 sm:pl-6 py-1 text-left space-y-2.5 sm:space-y-3 transition-all duration-500">
          <h1 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight drop-shadow-md">
            {currentSlide.title}
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-slate-100 leading-relaxed drop-shadow">
            {currentSlide.description}
          </p>

          <div className="pt-1">
            <Link
              href={currentSlide.href}
              className="btn-shine inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#193B8A] to-[#D6AD60] hover:from-[#0504A5] hover:to-[#c89d4c] text-white font-bold px-7 py-2.5 sm:py-3 rounded-full shadow-lg transition-all transform hover:-translate-y-0.5 text-xs sm:text-sm group"
            >
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Centered Slide Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.number}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === activeIndex ? 'w-7 bg-[#D6AD60]' : 'w-2 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
