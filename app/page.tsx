'use client';

import React from 'react';
import HeroCarousel from '@/components/HeroCarousel';
import ImpactRibbon from '@/components/ImpactRibbon';
import AboutFounderSection from '@/components/AboutFounderSection';
import CoreFocusAreasSection from '@/components/CoreFocusAreasSection';
import IntegratedVerticalsSection from '@/components/IntegratedVerticalsSection';
import MissionVisionSection from '@/components/MissionVisionSection';
import OurImpactSection from '@/components/OurImpactSection';
import WhereWeWorkSection from '@/components/WhereWeWorkSection';
import MomentsGallerySection from '@/components/MomentsGallerySection';
import GovernanceTrusteesSection from '@/components/GovernanceTrusteesSection';
import GetInvolvedCtaSection from '@/components/GetInvolvedCtaSection';
import LatestUpdatesSection from '@/components/LatestUpdatesSection';

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO SECTION - FULL-BLEED CAROUSEL WITH FROSTED PILLAR CARD */}
      <HeroCarousel />

      {/* 1B. SCROLLABLE IMPACT HIGHLIGHTS RIBBON */}
      <ImpactRibbon />

      {/* 2. ABOUT DINABANDHU FOUNDATION & FOUNDER PORTRAIT SECTION */}
      <AboutFounderSection />

      {/* 3. CORE FOCUS AREAS - FIVE AREAS SECTION */}
      <CoreFocusAreasSection />

      {/* 4. INTEGRATED IMPACT VERTICALS */}
      <IntegratedVerticalsSection />

      {/* 5. MISSION, VISION & CORE VALUES */}
      <MissionVisionSection />

      {/* 6. OUR IMPACT - 27 YEARS OF GRASSROOTS CHANGE */}
      <OurImpactSection />

      {/* 7. WHERE WE WORK & UN SDGS SECTION */}
      <WhereWeWorkSection />

      {/* 8. MOMENTS FROM THE GROUND - AUTO-ROTATING GALLERY */}
      <MomentsGallerySection />

      {/* 9. OUR MANAGEMENT & BOARD OF TRUSTEES */}
      <GovernanceTrusteesSection />

      {/* 10. GET INVOLVED & CORPORATE CSR PARTNERSHIP */}
      <GetInvolvedCtaSection />

      {/* 11. LATEST UPDATES - STORIES, UPDATES & RESOURCES */}
      <LatestUpdatesSection />
    </div>
  );
}
