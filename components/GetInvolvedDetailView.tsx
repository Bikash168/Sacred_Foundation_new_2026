'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Send, ArrowRight, Sparkles } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import GetInvolvedNavBar from '@/components/GetInvolvedNavBar';
import {
  GET_INVOLVED_PATHWAYS,
  GetInvolvedPathwayId,
} from '@/data/getInvolvedData';
import { ODISHA_DISTRICTS } from '@/data/foundationData';

interface GetInvolvedDetailViewProps {
  pathwayId: GetInvolvedPathwayId;
}

/**
 * Reusable Get Involved pathway page rendering focused pathway details,
 * concrete engagement tracks, benefits, and a tailored inquiry/application form.
 */
export default function GetInvolvedDetailView({
  pathwayId,
}: GetInvolvedDetailViewProps) {
  const pathway =
    GET_INVOLVED_PATHWAYS.find((p) => p.id === pathwayId) ||
    GET_INVOLVED_PATHWAYS[0];

  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    district: 'Bhadrak',
    interest: pathway.defaultInterest,
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow={pathway.eyebrow}
        title={pathway.title}
        subtitle={pathway.subtitle}
        bottomShape="curve-concave"
        bottomColor="#ffffff"
      />

      {/* 1. Pathway Showcase + Opportunity Tracks */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF8EB] border border-[#D6AD60]/50 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D6AD60]" />
                  <span>{pathway.badge}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#0B1B38] leading-tight mt-2">
                  {pathway.sectionHeading}
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-slate-600 leading-relaxed pt-2">
                  {pathway.sectionDescription}
                </p>

                <ul className="space-y-2.5 pt-3 text-xs sm:text-sm text-[#0B1B38] font-medium">
                  {pathway.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {pathway.extraCta && (
                  <div className="pt-4">
                    <Link
                      href={pathway.extraCta.href}
                      className="btn-shine inline-flex items-center gap-2 bg-[#193B8A] hover:bg-[#0504A5] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-md transition-all"
                    >
                      <span>{pathway.extraCta.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal animation="fade-left">
                <div className="relative aspect-[16/10] w-full rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden shadow-xl border border-slate-200 bg-[#0B1B38]">
                  <Image
                    src={pathway.image}
                    alt={pathway.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* 3 Focused Engagement Tracks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pathway.tracks.map((track, idx) => (
              <ScrollReveal key={track.title} animation="fade-up" delay={idx * 60}>
                <div className="h-full bg-[#F4F7FB] p-6 rounded-2xl border border-slate-200/80 border-t-[3px] border-t-[#193B8A] space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7B3E] bg-white px-2.5 py-1 rounded-full border border-slate-200 inline-block">
                      {track.commitment}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0B1B38] pt-1">
                      {track.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {track.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <SectionDivider variant="wave" fillColor="#F4F7FB" />
      </section>

      {/* 2. Tailored Application & Inquiry Form + Cross Navigation */}
      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
          <ScrollReveal animation="fade-up">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 border-t-4 border-t-[#193B8A] shadow-[0_24px_60px_-20px_rgba(11,27,56,0.14)] space-y-6">
              <div className="space-y-1.5 border-b border-slate-100 pb-5">
                <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E] block">
                  DIRECT COORDINATION DESK • BHUBANESWAR
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                  {pathway.formTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Submit your interest below and our field coordination team will follow up with
                  schedule, onboarding, or statutory documentation.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 bg-[#F4F7FB] border border-[#D6AD60]/60 rounded-2xl text-center space-y-3">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1B38]">
                    Request Submitted!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#0B1B38]">{formState.name}</strong>. Your
                    expression of interest for{' '}
                    <strong className="text-[#193B8A]">{pathway.navLabel}</strong> has been logged.
                    We will contact you at{' '}
                    <span className="font-semibold text-[#193B8A]">{formState.email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Your Full Name"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@email.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {pathway.formOrgLabel && (
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        {pathway.formOrgLabel}
                      </label>
                      <input
                        type="text"
                        required={pathway.formOrgLabel.includes('*')}
                        value={formState.organization}
                        onChange={(e) =>
                          setFormState({ ...formState, organization: e.target.value })
                        }
                        placeholder={pathway.formOrgPlaceholder || ''}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                        Preferred Operational District
                      </label>
                      <select
                        value={formState.district}
                        onChange={(e) => setFormState({ ...formState, district: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                      >
                        {ODISHA_DISTRICTS.map((d) => (
                          <option key={d.name} value={d.name}>
                            {d.name} ({d.zone})
                          </option>
                        ))}
                        <option value="Any Odisha District">Any / Statewide Odisha</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                      Primary Focus Area
                    </label>
                    <select
                      value={formState.interest}
                      onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                    >
                      {pathway.interestOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                      Background / Proposal / Availability
                    </label>
                    <textarea
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Share your skills, timeline, partnership scope, or questions for our team..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-shine w-full bg-gradient-to-r from-[#0B1B38] via-[#193B8A] to-[#0B1B38] hover:from-[#193B8A] hover:to-[#0B1B38] text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-[#D6AD60]/40 transform hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4 text-[#D6AD60]" />
                    <span>Submit {pathway.navLabel} Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          <GetInvolvedNavBar currentHref={pathway.href} />
        </div>
      </section>
    </div>
  );
}
