'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const WHERE_WE_WORK_LINKS = [
  { label: 'Odisha', href: '/where-we-work/odisha' },
  { label: 'Districts Served', href: '/where-we-work/districts-served' },
  { label: 'Training Centres', href: '/where-we-work/training-centres' },
  { label: 'Partner Institutions', href: '/where-we-work/partner-institutions' },
  { label: 'Beneficiary Profile', href: '/where-we-work/beneficiary-profile' },
  { label: 'Rural & Tribal Communities', href: '/where-we-work/rural-and-tribal-communities' },
];

interface WhereWeWorkNavBarProps {
  currentHref: string;
}

/**
 * Shared cross-navigation strip linking across all six Where We Work subpages
 * and back to the main Where We Work overview.
 */
export default function WhereWeWorkNavBar({ currentHref }: WhereWeWorkNavBarProps) {
  return (
    <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-slate-300/60">
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block">
          Explore Where We Work
        </span>
        <Link
          href="/where-we-work"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#193B8A] hover:text-[#0504A5] transition-colors"
        >
          <span>View Geographic Footprint Overview</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {WHERE_WE_WORK_LINKS.map((item) => {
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
