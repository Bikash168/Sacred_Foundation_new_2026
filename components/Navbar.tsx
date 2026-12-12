'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { FOUNDATION_META } from '@/data/foundationData';
import SocialIcons from './SocialIcons';

interface SubMenuItem {
  label: string;
  href: string;
  description: string;
}

interface NavItem {
  id: string;
  label: string;
  href: string;
  subItems?: SubMenuItem[];
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  {
    id: 'about',
    label: 'About Us',
    href: '/about',
    subItems: [
      {
        label: 'Our Story',
        href: '/about/our-story',
        description: 'Founded in 2022 in coastal Odisha',
      },
      {
        label: 'Our Founder',
        href: '/about/our-founder',
        description: 'Dr. B. B. Panigrahi, IRS (Retd.)',
      },
      {
        label: 'Vision & Mission',
        href: '/about/vision-mission',
        description: 'World-standard education & grassroots skilling',
      },
      {
        label: 'Core Values',
        href: '/about/core-values',
        description: 'Transparency, inclusion & sustainability',
      },
      {
        label: 'Our Team',
        href: '/about/our-team',
        description: 'Dedicated leadership & 20-member field force',
      },
      {
        label: 'Legal Status & Registrations',
        href: '/about/legal-status',
        description: 'Indian Trust Act 1882 â€¢ 12AA & 80G Certified',
      },
      {
        label: 'Annual Reports',
        href: '/about/annual-reports',
        description: 'Audited accounts, impact reports & newsletters',
      },
    ],
  },
  {
    id: 'work',
    label: 'What we do',
    href: '/what-we-do',
    subItems: [
      {
        label: 'Health',
        href: '/what-we-do/health',
        description: 'Preventive care, screening, nutrition & rural health outreach',
      },
      {
        label: 'Environment and Sustainability',
        href: '/what-we-do/environment-and-sustainability',
        description: 'Native afforestation, water conservation & climate resilience',
      },
      {
        label: 'Skill Development',
        href: '/what-we-do/skill-development',
        description: 'Vocational training, digital literacy & green livelihoods',
      },
    ],
  },
  {
    id: 'where',
    label: 'Where we work',
    href: '/where-we-work',
    subItems: [
      {
        label: 'Odisha',
        href: '/where-we-work/odisha',
        description: 'Statewide grassroots presence across 7 geographic zones',
      },
      {
        label: 'Districts Served',
        href: '/where-we-work/districts-served',
        description: '10 active operational districts from Bhadrak to Koraput',
      },
      {
        label: 'Training Centres',
        href: '/where-we-work/training-centres',
        description: 'Campus labs, SkillEM hubs, agro centres & health vans',
      },
      {
        label: 'Partner Institutions',
        href: '/where-we-work/partner-institutions',
        description: 'Trident Academy of Technology, SkillEM & Indevin synergy',
      },
      {
        label: 'Beneficiary Profile',
        href: '/where-we-work/beneficiary-profile',
        description: 'Serving marginalized women, rural youth, farmers & infants',
      },
      {
        label: 'Rural & Tribal Communities',
        href: '/where-we-work/rural-and-tribal-communities',
        description: 'Participatory village empowerment across 200+ rural pockets',
      },
    ],
  },
  {
    id: 'impact',
    label: 'Impact Stories',
    href: '/impact',
    subItems: [
      {
        label: 'Stories by Category',
        href: '/impact/categories',
        description: 'All field stories segregated across 4 core themes',
      },
      {
        label: 'Green Skills & Clean Energy',
        href: '/impact/green-skills',
        description: 'Solar micro-enterprises, composting & certified trades',
      },
      {
        label: 'Preventive Health & Water',
        href: '/impact/health',
        description: 'Mobile clinics, clean water drives & maternal wellness',
      },
      {
        label: 'Women SHGs & Livelihoods',
        href: '/impact/women-shgs',
        description: 'Coastal & rural women collectives building self-reliance',
      },
      {
        label: 'Environment & Climate Action',
        href: '/impact/environment',
        description: 'Tribal agroforestry, rainwater harvesting & resilience',
      },
      {
        label: 'Evidence & Impact Data',
        href: '/impact/evidence-data',
        description: 'Baseline vs. outcome data, SDG KPIs & field logs',
      },
    ],
  },
  {
    id: 'involved',
    label: 'Get Involved',
    href: '/get-involved',
    subItems: [
      {
        label: 'Volunteer',
        href: '/get-involved/volunteer',
        description: 'On-ground health camps, tree plantations & mentoring',
      },
      {
        label: 'Corporate CSR Partnership',
        href: '/get-involved/corporate-csr-partnership',
        description: 'Schedule VII CSR programs with 12AA & 80G compliance',
      },
      {
        label: 'Collaborate / Partner With Us',
        href: '/get-involved/collaborate',
        description: 'Academic, NGO, employer & government alliances',
      },
      {
        label: 'Fundraise For Us',
        href: '/get-involved/fundraise',
        description: 'Rally communities for village clinics & green skills',
      },
      {
        label: 'Internship',
        href: '/get-involved/internship',
        description: 'Certified student field learning across social & tech domains',
      },
    ],
  },
  {
    id: 'media',
    label: 'Media Corner',
    href: '/media',
    subItems: [
      {
        label: 'News & Updates',
        href: '/media/news-and-updates',
        description: 'Latest field dispatches, milestones & announcements',
      },
      {
        label: 'Events & Campaigns',
        href: '/media/events-and-campaigns',
        description: 'Conclaves, coastal health yatras & mobilization drives',
      },
      {
        label: 'Photo Gallery',
        href: '/media/photo-gallery',
        description: 'Filterable field photography & zoomable lightbox',
      },
      {
        label: 'Video Gallery',
        href: '/media/video-gallery',
        description: 'Documentaries & field stories on @DinabandhuFoundation',
      },
      {
        label: 'Press Coverage',
        href: '/media/press-coverage',
        description: 'Media mentions, press briefs & official media kit',
      },
    ],
  },
  {
    id: 'blog',
    label: 'Blog',
    href: '/blog',
    subItems: [
      {
        label: 'Annual Reports',
        href: '/blog/annual-reports',
        description: 'Audited annual accounts & 12AA/80G statutory reports',
      },
      {
        label: 'Impact Reports',
        href: '/blog/impact-reports',
        description: 'Thematic field evaluations across Health, Skills & CSR',
      },
      {
        label: 'Newsletters',
        href: '/blog/newsletters',
        description: 'Quarterly village & coastal Odisha field bulletins',
      },
      {
        label: 'Event Reports',
        href: '/blog/event-reports',
        description: 'Conclave proceedings, health yatras & training drives',
      },
      {
        label: 'Blog / Stories of Change',
        href: '/blog/stories-of-change',
        description: 'Long-form essays & grassroots reflections from Odisha',
      },
      {
        label: 'Success Stories',
        href: '/blog/success-stories',
        description: 'Verified milestones from trainees, SHGs & villages',
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact Us',
    href: '/contact',
    subItems: [
      {
        label: 'Contact Details',
        href: '/contact/contact-details',
        description: 'Official helpline, email, office hours & FAQs',
      },
      {
        label: 'Head Office',
        href: '/contact/head-office',
        description: 'Central Trust Secretariat in Bhubaneswar, Odisha',
      },
      {
        label: 'Training Centre Locations',
        href: '/contact/training-centre-locations',
        description: 'Campus labs, Bhadrak SkillEM hub & mobile units',
      },
      {
        label: 'Enquiry Form',
        href: '/contact/enquiry-form',
        description: 'General support, volunteering & community queries',
      },
      {
        label: 'Admission / Training Enquiry',
        href: '/contact/admission-training-enquiry',
        description: 'DDU-GKY/PMKVY trades & Trident academic counselling',
      },
      {
        label: 'Partnership Enquiry',
        href: '/contact/partnership-enquiry',
        description: 'Schedule VII CSR, NGO & university collaborations',
      },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const isHome = pathname === '/';
  const isTransparent = isHome && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isNavItemActive = (item: NavItem) => {
    const cleanHref = item.href.split('?')[0];
    if (cleanHref === '/') return pathname === '/';
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
  };

  // Close drawer and dropdowns on Escape key press or outside click
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setOpenDropdown(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Main Header: transparent over homepage hero, transitioning cleanly to white with blue text on scroll */}
      <header
        ref={navRef}
        className={`w-full z-40 transition-all duration-300 ${
          isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
        } ${
          isTransparent
            ? 'bg-black/50 backdrop-blur-[2px] text-white border-b border-white/15'
            : 'bg-white/95 backdrop-blur-md text-[#193B8A] shadow-md border-b-2 border-[#D6AD60]/60'
        }`}
      >
        <div className="max-w-[1520px] mx-auto px-3 sm:px-5 lg:px-5 xl:px-5">
          <div className="flex items-center justify-between h-16 sm:h-20 lg:h-[84px] gap-2">
            {/* Left: Transparent Official Logo (White Text over Dark Overlay, Dark Text over White Header) */}
            <div className="flex-1 lg:flex-none lg:w-auto xl:w-[172px] flex items-center justify-start min-w-0">
              <Link
                href="/"
                className="flex items-center min-w-0 group"
                aria-label="SACRED Foundation â€” Dinabandhu Foundation Home"
              >
                <Image
                  src={isTransparent ? '/images/logo-white.png' : '/images/logo.png'}
                  alt="SACRED Foundation â€” Odisha's climate champion"
                  width={220}
                  height={80}
                  className="h-11 sm:h-12 lg:h-14 xl:h-[60px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] drop-shadow-sm"
                  priority
                />
              </Link>
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav
              className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1 2xl:gap-1.5 flex-1 min-w-0"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item);
                const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
                const isOpen = openDropdown === item.id;

                const linkClasses = `relative inline-flex items-center justify-center gap-0.5 xl:gap-1 font-sans leading-none text-[15.5px] xl:text-[19px] 2xl:text-[21px] font-bold tracking-[0.01em] px-1.5 xl:px-2 2xl:px-2.5 py-2.5 rounded-lg transition-all duration-200 whitespace-nowrap after:content-[''] after:absolute after:bottom-0.5 after:left-1.5 xl:after:left-2 2xl:after:left-2.5 after:right-1.5 xl:after:right-2 2xl:after:right-2.5 after:h-[2px] after:rounded-full after:bg-[#D6AD60] after:transition-transform after:duration-200 ${
                  isTransparent
                    ? isActive || isOpen
                      ? 'text-white bg-white/20 backdrop-blur-sm after:scale-x-100 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]'
                      : 'text-white/95 hover:text-white hover:bg-white/15 after:scale-x-0 hover:after:scale-x-100 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]'
                    : isActive || isOpen
                    ? 'text-[#0504A5] bg-blue-50 after:scale-x-100'
                    : 'text-[#193B8A] hover:text-[#0504A5] hover:bg-blue-50/70 after:scale-x-0 hover:after:scale-x-100'
                }`;

                if (!hasSubItems) {
                  return (
                    <Link key={item.id} href={item.href} className={linkClasses}>
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.id)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      onFocus={() => setOpenDropdown(item.id)}
                      className={linkClasses}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 xl:w-3.5 xl:h-3.5 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        } ${
                          isTransparent
                            ? 'text-white/90'
                            : isOpen
                            ? 'text-[#0504A5]'
                            : 'text-[#193B8A]/80'
                        }`}
                      />
                    </Link>

                    {isOpen && item.subItems && (
                      <div
                        className={`absolute top-full pt-2 z-50 ${['involved', 'media', 'blog', 'contact'].includes(item.id)
                          ? 'right-0'
                          : item.id === 'impact'
                            ? 'left-1/2 -translate-x-1/2'
                            : 'left-0'
                          } ${item.subItems.length > 4 ? 'w-[520px]' : 'w-80'}`}
                      >
                        <div
                          className={`bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 border-t-[3px] border-t-[#D6AD60] p-3 ${item.subItems.length > 4
                            ? 'grid grid-cols-2 gap-1.5'
                            : 'flex flex-col gap-1'
                            }`}
                        >
                          {item.subItems.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`block px-3 py-2.5 rounded-xl transition-colors group ${isSubActive ? 'bg-blue-50/90' : 'hover:bg-[#F4F7FB]'
                                  }`}
                              >
                                <strong
                                  className={`block text-[13px] font-bold leading-snug ${isSubActive
                                    ? 'text-[#0504A5]'
                                    : 'text-[#0B1B38] group-hover:text-[#0504A5]'
                                    }`}
                                >
                                  {sub.label}
                                </strong>
                                <span className="block text-xs text-slate-500 leading-tight mt-0.5">
                                  {sub.description}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right: Social Media Icons + Mobile Hamburger */}
            <div className="flex items-center justify-end gap-2 sm:gap-3 lg:w-auto xl:w-[172px] flex-shrink-0">
              <div className="hidden sm:flex items-center">
                <SocialIcons variant="navbar" transparent={isTransparent} />
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className={`lg:hidden p-2 rounded-lg border transition focus:outline-none focus:ring-2 ${
                  isTransparent
                    ? 'border-white/35 bg-white/10 text-white hover:bg-white/20 focus:ring-white/40'
                    : 'border-slate-200 text-[#0504A5] hover:bg-blue-50 focus:ring-[#193B8A]/40'
                }`}
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop Overlay when Drawer is open */}
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 transition-opacity animate-in fade-in duration-200"
          aria-hidden="true"
        />
      )}

      {/* Slide-over Right Navigation Drawer for Mobile / Tablet */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-[92vw] sm:max-w-md bg-white z-50 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out ${drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        aria-label="Mobile Navigation Menu"
      >
        {/* Drawer Top Header */}
        <div className="p-5 sm:p-6 border-b border-white/15 flex items-center justify-between bg-[#0504A5] text-white">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo-white.png"
              alt="SACRED Foundation Logo"
              width={165}
              height={60}
              className="h-11 w-auto object-contain flex-shrink-0"
            />
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="p-2 rounded-xl text-blue-100 hover:text-white hover:bg-white/10 transition"
            aria-label="Close Navigation Menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isContact = item.id === 'contact';
            const isActive = isNavItemActive(item);
            const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);

            if (hasSubItems && item.subItems) {
              const isMobileExpanded = expandedMobileId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-xl overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex-1 px-4 py-3 text-sm font-bold transition ${isActive ? 'text-[#0504A5] bg-blue-50/70' : 'text-slate-800 hover:text-[#0504A5]'
                        }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setExpandedMobileId(isMobileExpanded ? null : item.id)}
                      className="px-3.5 py-3 text-slate-500 hover:text-[#0504A5] border-l border-slate-200"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isMobileExpanded}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isMobileExpanded ? 'rotate-180 text-[#0504A5]' : ''
                          }`}
                      />
                    </button>
                  </div>

                  {isMobileExpanded && (
                    <div className="bg-[#F4F7FB] px-3 py-2.5 space-y-1 border-t border-slate-200">
                      {item.subItems.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setDrawerOpen(false)}
                            className={`block py-1.5 px-2.5 rounded-lg transition group ${isSubActive ? 'bg-white' : 'hover:bg-white'
                              }`}
                          >
                            <strong
                              className={`block text-xs ${isSubActive
                                ? 'text-[#0504A5]'
                                : 'text-[#0B1B38] group-hover:text-[#0504A5]'
                                }`}
                            >
                              {sub.label}
                            </strong>
                            <span className="block text-[11px] text-slate-500">
                              {sub.description}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className={
                  isContact
                    ? 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-white bg-[#0504A5] hover:bg-[#193B8A] transition shadow-sm'
                    : isActive
                      ? 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-[#0504A5] bg-blue-50/90 border border-[#D6AD60]/50 transition'
                      : 'flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold text-slate-800 hover:text-[#0504A5] hover:bg-blue-50/70 transition'
                }
              >
                <span>{item.label}</span>
                <ArrowRight
                  className={`w-4 h-4 ${isContact ? 'text-blue-200' : isActive ? 'text-[#D6AD60]' : 'text-slate-400'
                    }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Drawer Bottom Utility & Info */}
        <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
          <Link
            href="/csr-partnerships"
            onClick={() => setDrawerOpen(false)}
            className="w-full flex items-center justify-center gap-2 bg-[#0504A5] hover:bg-blue-900 text-white font-bold py-2.5 rounded-xl text-xs shadow transition"
          >
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>Corporate CSR Desk (12AA &amp; 80G)</span>
          </Link>

          <div className="text-[11px] text-slate-600 space-y-1 pt-1">
            <p className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0504A5] flex-shrink-0" />
              <span>{FOUNDATION_META.address}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0504A5] flex-shrink-0" />
              <span>{FOUNDATION_META.email}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#0504A5] flex-shrink-0" />
              <span>Monâ€“Sat | 10:00 AM â€“ 6:00 PM IST</span>
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-600 block mb-2">
              Connect With Us:
            </span>
            <SocialIcons variant="drawer" />
          </div>
        </div>
      </aside>
    </>
  );
}
