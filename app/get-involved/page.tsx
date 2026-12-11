'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  HeartHandshake,
  Users,
  Building2,
  GraduationCap,
  CheckCircle2,
  Send,
  Award,
  ChevronRight,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';

function GetInvolvedContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') || 'volunteer';
  const [activeTab, setActiveTab] = useState(initialType);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    district: 'Bhadrak',
    interest: 'Public Health & Free Diagnostic Camps',
    background: '',
    message: '',
  });

  useEffect(() => {
    const type = searchParams.get('type');
    if (type && ['volunteer', 'csr', 'collaborate', 'fundraise', 'internship'].includes(type)) {
      setActiveTab(type);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const involvementOptions = [
    {
      id: 'volunteer',
      title: 'Volunteer On Ground',
      icon: Users,
      desc: 'Join our mobile medical clinics, tree plantations, or youth career guidance camps in your local district.',
      badge: 'Community',
    },
    {
      id: 'csr',
      title: 'Corporate CSR Partner',
      icon: HeartHandshake,
      desc: 'Deploy statutory corporate CSR funds across 10 Odisha districts with 12AA & 80G certification and full auditing.',
      badge: 'Companies',
    },
    {
      id: 'collaborate',
      title: 'Institutional Partner',
      icon: Building2,
      desc: 'Colleges, government departments, and NGOs partnering on skilling curricula, research, and resource sharing.',
      badge: 'Strategic',
    },
    {
      id: 'internship',
      title: 'Student Internship',
      icon: GraduationCap,
      desc: 'Hands-on experiential learning for social work, public health, engineering, and environmental studies students.',
      badge: 'Certified',
    },
    {
      id: 'fundraise',
      title: 'Fundraise For Us',
      icon: Award,
      desc: 'Champion grassroots causes by rallying friends, colleagues, or alumni to support village clinics and green skills.',
      badge: 'Tax Relief',
    },
  ];

  const selectedOption = involvementOptions.find((o) => o.id === activeTab);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="COMMUNITY PARTICIPATION"
        title="Get Involved with Dinabandhu Foundation"
        subtitle="If you believe in the dream of a healthier, greener, and skilled Odisha, come walk with us. Choose how you want to create lasting impact."
        bottomShape="curve-concave"
        bottomColor="#F4F7FB"
      />

      {/* 2. Split Workbench: Pathway Selector List (Left) + Application Form (Right) */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Clean Vertical Selector Index (No Boxed Card Grid) */}
            <div className="lg:col-span-5 space-y-5">
              <ScrollReveal animation="fade-right">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E]">
                    <span>CHOOSE YOUR PATHWAY</span>
                    <span className="h-[1px] w-7 bg-[#D6AD60]" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                    Five Ways to Walk With Odisha&apos;s Communities
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Select a collaboration track below to tailor your expression of interest directly with our Bhubaneswar team.
                  </p>
                </div>

                <div className="mt-6 border-t border-b border-slate-200 divide-y divide-slate-200">
                  {involvementOptions.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = activeTab === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(opt.id);
                          setSubmitted(false);
                        }}
                        className={`w-full py-4 px-4 text-left transition-all flex items-start gap-3.5 border-l-4 group ${isSelected
                            ? 'bg-white border-l-[#193B8A] shadow-sm'
                            : 'bg-transparent border-l-transparent hover:bg-white/60 hover:border-l-[#D6AD60]'
                          }`}
                      >
                        <div
                          className={`p-2 rounded-xl flex-shrink-0 mt-0.5 transition-colors ${isSelected
                              ? 'bg-[#0B1B38] text-[#D6AD60]'
                              : 'bg-white text-[#193B8A] border border-slate-200'
                            }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className={`font-serif font-bold text-sm sm:text-base ${isSelected ? 'text-[#193B8A]' : 'text-[#0B1B38]'}`}>
                              {opt.title}
                            </h3>
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex-shrink-0 ${isSelected
                                  ? 'bg-[#D6AD60] text-[#0B1B38]'
                                  : 'bg-white text-[#9A7B3E] border border-slate-200'
                                }`}
                            >
                              {opt.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {opt.desc}
                          </p>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 flex-shrink-0 mt-1 transition-transform ${isSelected ? 'text-[#193B8A] translate-x-0.5' : 'text-slate-400 group-hover:translate-x-0.5'
                            }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Interactive Application Form */}
            <div className="lg:col-span-7">
              <ScrollReveal animation="zoom-in">
                <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 border-t-4 border-t-[#193B8A] shadow-[0_24px_60px_-20px_rgba(11,27,56,0.14)] space-y-6">
                  <div className="space-y-1.5 border-b border-slate-100 pb-5">
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#9A7B3E] block">
                      APPLICATION &amp; INQUIRY FORM
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                      Join As: {selectedOption?.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Fill in your details below and our coordination desk in Bhubaneswar will get in touch with next steps.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="p-8 bg-[#F4F7FB] border border-[#D6AD60]/60 rounded-2xl text-center space-y-3">
                      <div className="w-14 h-14 rounded-2xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center mx-auto shadow-md">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h4 className="font-serif text-xl font-bold text-[#0B1B38]">Application Submitted!</h4>
                      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you for stepping forward. We have received your expression of interest for{' '}
                        <strong className="text-[#0B1B38]">{selectedOption?.title}</strong>. We will contact you at{' '}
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
                            <option>Bhadrak</option>
                            <option>Khordha (Bhubaneswar)</option>
                            <option>Puri</option>
                            <option>Ganjam</option>
                            <option>Balasore</option>
                            <option>Kendrapara</option>
                            <option>Jagatsinghpur</option>
                            <option>Jajpur</option>
                            <option>Koraput</option>
                            <option>Nuapada</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                          Primary Area of Interest
                        </label>
                        <select
                          value={formState.interest}
                          onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                        >
                          <option>Public Health &amp; Free Diagnostic Camps</option>
                          <option>Native Tree Plantation &amp; Environmental Conservation</option>
                          <option>Green Skills &amp; Youth Technical Training</option>
                          <option>Digital Literacy &amp; Women SHG Entrepreneurship</option>
                          <option>Primary &amp; English Education for Children</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                          Your Background / Experience / Message
                        </label>
                        <textarea
                          rows={4}
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          placeholder="Tell us about yourself, your availability, or any skills you'd love to contribute..."
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-shine w-full bg-gradient-to-r from-[#0B1B38] via-[#193B8A] to-[#0B1B38] hover:from-[#193B8A] hover:to-[#0B1B38] text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-[#D6AD60]/40 transform hover:-translate-y-0.5"
                      >
                        <Send className="w-4 h-4 text-[#D6AD60]" />
                        <span>Submit Expression of Interest</span>
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}

export default function GetInvolvedPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0B1B38] text-sm font-medium">
          Loading application form...
        </div>
      }
    >
      <GetInvolvedContent />
    </Suspense>
  );
}
