'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { GET_INVOLVED_PATHWAYS } from '@/data/getInvolvedData';

interface GetInvolvedNavBarProps {
  currentHref: string;
}

/**
 * Shared cross-navigation strip across all five Get Involved subpages
 * and the main /get-involved hub.
 */
export default function GetInvolvedNavBar({ currentHref }: GetInvolvedNavBarProps) {
  return (
    <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-slate-300/60">
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block">
          Explore Other Ways to Get Involved
        </span>
        <Link
          href="/get-involved"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#193B8A] hover:text-[#0504A5] transition-colors"
        >
          <span>Compare All 5 Pathways on One Screen</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {GET_INVOLVED_PATHWAYS.map((item) => {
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
              {item.navLabel}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
