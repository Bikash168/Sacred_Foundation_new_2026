'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const IMPACT_NAV_LINKS = [
  { label: 'Stories by Category', href: '/impact/categories' },
  { label: 'Green Skills & Clean Energy', href: '/impact/green-skills' },
  { label: 'Preventive Health & Water', href: '/impact/health' },
  { label: 'Women SHGs & Livelihoods', href: '/impact/women-shgs' },
  { label: 'Environment & Climate Action', href: '/impact/environment' },
  { label: 'Evidence & Impact Data', href: '/impact/evidence-data' },
];

interface ImpactNavBarProps {
  currentHref: string;
}

/**
 * Shared cross-navigation strip across all Impact Stories subpages
 * and the main /impact overview page.
 */
export default function ImpactNavBar({ currentHref }: ImpactNavBarProps) {
  return (
    <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-slate-300/60">
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block">
          Explore Impact Stories
        </span>
        <Link
          href="/impact"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#193B8A] hover:text-[#0504A5] transition-colors"
        >
          <span>View Overall Impact &amp; Vision 2036/2047</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {IMPACT_NAV_LINKS.map((item) => {
          const isCurrent = item.href === currentHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                isCurrent
                  ? 'bg-[#193B8A] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-[#0B1B38] hover:border-[#193B8A] hover:text-[#193B8A]'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
