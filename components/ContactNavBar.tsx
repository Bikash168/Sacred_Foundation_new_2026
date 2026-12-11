'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const CONTACT_NAV_LINKS = [
  { label: 'Contact Details', href: '/contact/contact-details' },
  { label: 'Head Office', href: '/contact/head-office' },
  { label: 'Training Centre Locations', href: '/contact/training-centre-locations' },
  { label: 'Enquiry Form', href: '/contact/enquiry-form' },
  { label: 'Admission / Training Enquiry', href: '/contact/admission-training-enquiry' },
  { label: 'Partnership Enquiry', href: '/contact/partnership-enquiry' },
];

interface ContactNavBarProps {
  currentHref: string;
}

/**
 * Shared cross-navigation bar across all six Contact Us subpages
 * and the main /contact desk.
 */
export default function ContactNavBar({ currentHref }: ContactNavBarProps) {
  return (
    <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-t border-slate-300/60">
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E] block">
          Explore Contact &amp; Support Desks
        </span>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#193B8A] hover:text-[#0504A5] transition-colors"
        >
          <span>Return to Main Contact Overview</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {CONTACT_NAV_LINKS.map((item) => {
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
