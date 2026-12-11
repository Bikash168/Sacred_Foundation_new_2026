'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Images } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionDivider from './SectionDivider';

interface MomentCard {
  badge: string;
  title: string;
  images: string[];
}

const MOMENT_CARDS: MomentCard[] = [
  {
    badge: 'HEALTH',
    title: 'Mega Blood Donation & Swachhta Drives',
    images: [
      '/images/initiatives/health-1.jpg',
      '/images/initiatives/health-2.jpg',
      '/images/initiatives/health-3.jpg',
      '/images/initiatives/health-4.jpg',
      '/images/initiatives/health-5.jpg',
      '/images/initiatives/health-6.jpg'
    ]
  },
  {
    badge: 'ENVIRONMENT',
    title: 'Solar Power, Composting & Water Recycling',
    images: [
      '/images/initiatives/env-1.jpg',
      '/images/initiatives/env-2.jpg',
      '/images/initiatives/env-3.jpg',
      '/images/initiatives/env-4.jpg',
      '/images/initiatives/env-5.jpg',
      '/images/initiatives/env-6.jpg',
      '/images/initiatives/env-7.jpg',
      '/images/initiatives/env-8.jpg',
      '/images/initiatives/env-9.jpg',
      '/images/initiatives/env-10.jpg',
      '/images/initiatives/env-11.jpg',
      '/images/initiatives/env-12.jpg'
    ]
  },
  {
    badge: 'SKILL DEVELOPMENT',
    title: 'BPUT Research & ODSIC Project Conclaves',
    images: [
      '/images/initiatives/skill-1.jpg',
      '/images/initiatives/skill-2.jpg',
      '/images/initiatives/skill-3.jpg',
      '/images/initiatives/skill-4.jpg',
      '/images/initiatives/skill-5.jpg',
      '/images/initiatives/skill-6.jpg',
      '/images/initiatives/skill-7.jpg',
      '/images/initiatives/skill-8.jpg',
      '/images/initiatives/skill-9.jpg',
      '/images/initiatives/skill-10.jpg',
      '/images/initiatives/skill-11.jpg',
      '/images/initiatives/skill-12.jpg',
      '/images/initiatives/skill-13.jpg'
    ]
  },
  {
    badge: 'OUTREACH',
    title: 'Odisha Women’s Conclave & Plastic-Free Policy',
    images: [
      '/images/initiatives/outreach-1.jpg',
      '/images/initiatives/outreach-2.jpg',
      '/images/initiatives/outreach-3.jpg',
      '/images/initiatives/outreach-4.jpg',
      '/images/initiatives/outreach-5.jpg',
      '/images/initiatives/outreach-6.jpg',
      '/images/initiatives/outreach-7.jpg',
      '/images/initiatives/outreach-8.jpg',
      '/images/initiatives/outreach-9.jpg',
      '/images/initiatives/outreach-10.jpg',
      '/images/initiatives/outreach-11.jpg',
      '/images/initiatives/outreach-12.jpg',
      '/images/initiatives/outreach-13.jpg',
      '/images/initiatives/outreach-14.jpg',
      '/images/initiatives/outreach-15.jpg'
    ]
  }
];

export default function MomentsGallerySection() {
  // Staggered image index per card so each photo card changes gracefully over time
  const [cardIndices, setCardIndices] = useState<number[]>([0, 0, 0, 0]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      const targetCard = step % MOMENT_CARDS.length;
      step += 1;

      setCardIndices((prev) => {
        if (hoveredCard === targetCard) return prev;
        const next = [...prev];
        next[targetCard] =
          (prev[targetCard] + 1) % MOMENT_CARDS[targetCard].images.length;
        return next;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [hoveredCard]);

  return (
    <section className="pt-16 pb-24 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32 bg-[#FFF1F6] bg-texture-diagonal-light relative overflow-hidden">
      <div
        className="absolute -top-24 -right-24 w-80 h-80 bg-[#D6AD60]/12 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        {/* Header Row */}
        <ScrollReveal animation="fade-up">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="space-y-2 max-w-lg">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1.5px] bg-[#D6AD60] flex-shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#9A7B3E] uppercase">
                  REAL ACTION • REAL IMPACT
                </span>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-bold text-[#0B1B38] leading-[1.18]">
                Moments from the Ground in Odisha
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Field teams, doctors, youth skilling workshops and coastal
                afforestation drives across rural communities.
              </p>
            </div>

            <Link
              href="/media?tab=gallery"
              className="inline-flex items-center gap-2 border border-[#193B8A]/60 hover:bg-[#193B8A] text-[#0B1B38] hover:text-white font-semibold text-xs sm:text-[13px] px-5 py-2.5 rounded-full bg-white/70 hover:shadow-md transition-all self-start sm:self-auto flex-shrink-0"
            >
              <span>Explore Full Gallery (50+ Photos)</span>
              <Images className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>

        {/* 6 Full-Bleed Rotating Photo Cards in Distinct Mosaic Silhouettes */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {MOMENT_CARDS.map((card, cardIdx) => {
            const activePhotoIdx = cardIndices[cardIdx];
            const mosaicShapes = [
              'rounded-tl-[3.25rem] rounded-br-[3.25rem] rounded-tr-lg rounded-bl-lg',
              'rounded-tr-[3.25rem] rounded-bl-[3.25rem] rounded-tl-lg rounded-br-lg',
              'rounded-t-[3.25rem] rounded-b-lg',
              'rounded-b-[3.25rem] rounded-t-lg',
              'rounded-tl-[3.25rem] rounded-br-[3.25rem] rounded-tr-lg rounded-bl-lg',
              'rounded-tr-[3.25rem] rounded-bl-[3.25rem] rounded-tl-lg rounded-br-lg'
            ];
            return (
              <ScrollReveal key={card.title} animation="fade-up" delay={cardIdx * 70}>
                <Link
                  href="/media?tab=gallery"
                  onMouseEnter={() => setHoveredCard(cardIdx)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`group relative block ${mosaicShapes[cardIdx % mosaicShapes.length]} overflow-hidden aspect-[4/3] bg-[#0B1B38] shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300`}
                >
                  {/* Cross-fading Photos */}
                  {card.images.map((imgSrc, imgIdx) => {
                    const isVisible = imgIdx === activePhotoIdx;
                    return (
                      <Image
                        key={imgSrc}
                        src={imgSrc}
                        alt={card.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`object-cover transition-all duration-1000 ease-in-out group-hover:scale-105 ${
                          isVisible ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    );
                  })}

                  {/* Deep Navy Bottom Scrim Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B38]/95 via-[#0B1B38]/40 to-transparent" />

                  {/* Subtle Photo Slide Indicators Top-Right */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 z-10">
                    {card.images.map((_, dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`h-1 rounded-full transition-all duration-300 ${
                          dotIdx === activePhotoIdx
                            ? 'w-4 bg-[#D6AD60]'
                            : 'w-1.5 bg-white/45'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Bottom Left Gold Badge */}
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10">
                    <span className="inline-block bg-[#D6AD60] text-[#0B1B38] text-[9px] sm:text-[10px] font-bold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full shadow-sm">
                      {card.badge}
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <SectionDivider variant="curve-concave" fillColor="#ffffff" />
    </section>
  );
}
