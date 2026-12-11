'use client';

import React from 'react';

const RIBBON_ITEMS = [
  '27+ YEARS OF LEGACY',
  '10 ODISHA DISTRICTS',
  '200+ VILLAGES REACHED',
  '2,000+ YOUTH IN GREEN SKILLS',
  '10,000+ GRADUATES PRODUCED',
  '10,000+ LIVES IMPACTED',
  'CSR APEX INTEGRATOR',
  'REGISTERED TRUST (1999)',
  '12AA & 80G CERTIFIED'
];

function FourPointStar() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className="w-3 h-3 text-[#D6AD60] flex-shrink-0"
      aria-hidden="true"
    >
      <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
    </svg>
  );
}

function RibbonTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex items-center flex-shrink-0"
      aria-hidden={ariaHidden}
    >
      {RIBBON_ITEMS.map((item, idx) => (
        <div key={idx} className="flex items-center">
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-white uppercase whitespace-nowrap px-4 sm:px-6">
            {item}
          </span>
          <FourPointStar />
        </div>
      ))}
    </div>
  );
}

export default function ImpactRibbon() {
  return (
    <div
      className="w-full bg-gradient-to-r from-[#22449C] via-[#193575] to-[#112751] border-t-2 border-[#D6AD60] py-3 sm:py-3.5 overflow-hidden relative select-none"
      role="region"
      aria-label="Key Foundation Highlights"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <RibbonTrack />
        <RibbonTrack ariaHidden />
      </div>
    </div>
  );
}
