import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, Clock, ChevronRight } from 'lucide-react';
import { FOUNDATION_META } from '@/data/foundationData';
import SocialIcons from './SocialIcons';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'Our Impact', href: '/impact' },
  { label: 'Our Activities', href: '/media?tab=events' },
  { label: 'Resources', href: '/media?tab=reports' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Get Involved', href: '/get-involved' }
];

const FOCUS_AREA_LINKS = [
  { label: 'Health & Community Well-being', href: '/what-we-do?tab=health' },
  { label: 'Education & Skill Development', href: '/what-we-do?tab=skills' },
  { label: 'Environment & Sustainability', href: '/what-we-do?tab=environment' },
  { label: 'Community Development', href: '/where-we-work' },
  { label: 'Livelihood & Socio-Economic Empowerment', href: '/impact' }
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1B38] bg-texture-dark-grid text-slate-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-texture-noise pointer-events-none" />
      {/* Subtle Decorative Logo Watermark in Bottom-Right Background */}
      <div
        className="pointer-events-none select-none absolute bottom-4 right-4 sm:bottom-6 sm:right-8 w-72 h-28 sm:w-96 sm:h-36 lg:w-[28rem] lg:h-[10.5rem] opacity-[0.07] z-0"
        aria-hidden="true"
      >
        <Image
          src="/images/logo-white.png"
          alt=""
          fill
          sizes="(max-width: 640px) 288px, (max-width: 1024px) 384px, 448px"
          className="object-contain"
        />
      </div>
      {/* Main 4-Column Footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 pt-12 pb-10 sm:pt-14 sm:pb-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Col 1: Brand, Heritage Summary & Social Icons */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center group">
              <Image
                src="/images/logo-white.png"
                alt="SACRED Foundation — Odisha's climate champion"
                width={220}
                height={80}
                className="h-14 sm:h-16 w-auto object-contain transition-transform group-hover:scale-[1.03]"
              />
            </Link>

            <p className="text-xs sm:text-[13px] text-slate-300/90 leading-relaxed max-w-sm">
              An organisation focused on sustainable actions for climate-resilient socio-environmental development implements strategies that promote environmental sustainability, foster social progress, and enhance resilience to the impact of climate change.
            </p>

            <div className="pt-1 space-y-2.5">
              <span className="text-[11px] font-bold tracking-[0.15em] text-[#D6AD60] uppercase block">
                CONNECT WITH US
              </span>
              <SocialIcons variant="navy" />
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#D6AD60] uppercase">
              QUICK LINKS
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-slate-200 hover:text-[#D6AD60] transition-colors group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#D6AD60] flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Our Focus Areas */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#D6AD60] uppercase">
              OUR FOCUS AREAS
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-[13px]">
              {FOCUS_AREA_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-start gap-2 text-slate-200 hover:text-[#D6AD60] transition-colors group leading-snug"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#D6AD60] flex-shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Registered Office & CTA Pill */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h5 className="text-[11px] sm:text-xs font-bold tracking-[0.14em] text-[#D6AD60] uppercase">
              REGISTERED OFFICE
            </h5>
            <div className="space-y-3 text-xs sm:text-[13px] text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                <span>{FOUNDATION_META.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${FOUNDATION_META.email}`}
                  className="hover:text-[#D6AD60] transition-colors break-all"
                >
                  {FOUNDATION_META.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D6AD60] flex-shrink-0 mt-0.5" />
                <span>Mon–Sat | 10:00 AM – 6:00 PM IST</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center text-center bg-[#D6AD60] hover:bg-[#c89d4c] text-[#0B1B38] font-bold text-xs sm:text-[13px] px-7 py-3 rounded-full shadow-lg hover:shadow-[#D6AD60]/20 transition-all leading-tight max-w-[230px]"
              >
                Full Contact &amp; Enquiry Form
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Legal Row */}
      <div className="border-t border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] sm:text-xs text-slate-400 text-center sm:text-left">
          <p>
            © 2026 Sacred Foundation. All rights reserved.
          </p>
          <div className="flex items-center gap-2.5 sm:gap-3 text-slate-300 flex-wrap justify-center font-serif">
            <Link href="/about#legal" className="hover:text-[#D6AD60] transition-colors">
              Legal Status
            </Link>
            <span className="text-slate-500">•</span>
            <Link href="/csr-partnerships" className="hover:text-[#D6AD60] transition-colors">
              CSR Compliance
            </Link>
            <span className="text-slate-500">•</span>
            <Link href="/media?tab=reports" className="hover:text-[#D6AD60] transition-colors">
              Annual Reports
            </Link>
            <span className="text-slate-500">•</span>
            <Link href="/contact" className="hover:text-[#D6AD60] transition-colors">
              Privacy &amp; Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
