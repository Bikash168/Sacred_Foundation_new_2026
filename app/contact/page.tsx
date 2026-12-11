'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  Plus,
  Minus,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import { FOUNDATION_META } from '@/data/foundationData';
import SocialIcons from '@/components/SocialIcons';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    {
      q: 'Is Dinabandhu Foundation registered under Section 12AA and 80G?',
      a: 'Yes. Dinabandhu Foundation is a registered trust under the Indian Trust Act 1882 at Bhubaneswar and holds valid certifications under Sections 12AA and 80G of the Indian Income Tax Act 1961, qualifying donors for 50% tax deduction.',
    },
    {
      q: 'How does the foundation ensure transparent utilization of CSR funds?',
      a: 'We operate as an apex integrator (under Indevin) providing detailed project reports (DPR), audited utilization certificates, baseline-endline impact assessments, and geo-tagged project tracking across our 10 operational districts in Odisha.',
    },
    {
      q: 'Can individuals volunteer or intern with Dinabandhu Foundation?',
      a: 'Absolutely. We welcome college students, working professionals, and community activists to participate in our mobile medical camps, tree plantations, and digital literacy drives.',
    },
    {
      q: 'Where are the foundation’s educational institutions located?',
      a: 'Our flagship engineering and biotechnology institution, Trident Academy of Technology, and the SkillEM vocational development centers are headquartered in Bhubaneswar, Odisha, with field centres spreading across 10 districts.',
    },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. Header Banner */}
      <PageHeader
        eyebrow="CONTACT & FIELD DESK"
        title="Collaborate for Healthier Communities, Greener Ecosystems & Skilled Livelihoods"
        subtitle="Have a question about our grassroots initiatives, CSR partnerships, or volunteer opportunities? Reach out to the Dinabandhu Foundation team—we welcome every conversation that drives lasting social impact."
        bottomShape="curve-convex"
        bottomColor="#F4F7FB"
      />

      {/* 2. Open Contact Directory (Left) & Message Form (Right) */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-[#F4F7FB] bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Clean Open Directory (No Nested Boxed Cards) */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal animation="fade-right">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#9A7B3E]">
                      <span>CENTRAL HEADQUARTERS</span>
                      <span className="h-[1px] w-8 bg-[#D6AD60]" />
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] mt-2">
                      Grassroots Coordination &amp; Support Desk
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      Whether you represent a corporate CSR desk, an institutional donor, a local self-help group, or wish to volunteer on the ground, our team is ready to connect.
                    </p>
                  </div>

                  <div className="divide-y divide-slate-200 border-t border-b border-slate-200 text-xs sm:text-sm">
                    <div className="py-4 flex items-start gap-3.5">
                      <MapPin className="w-5 h-5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1B38] font-bold text-[11px] uppercase tracking-wider">
                          Registered &amp; Field Office
                        </strong>
                        <span className="text-slate-700 font-medium">{FOUNDATION_META.address}</span>
                        <p className="text-[11px] text-slate-500 mt-0.5">Indian Trust Act 1882 Regd. Trust</p>
                      </div>
                    </div>

                    <div className="py-4 flex items-start gap-3.5">
                      <Mail className="w-5 h-5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1B38] font-bold text-[11px] uppercase tracking-wider">
                          Email Correspondence
                        </strong>
                        <a
                          href={`mailto:${FOUNDATION_META.email}`}
                          className="text-[#193B8A] hover:text-[#0B1B38] hover:underline font-semibold break-all"
                        >
                          {FOUNDATION_META.email}
                        </a>
                      </div>
                    </div>

                    <div className="py-4 flex items-start gap-3.5">
                      <Clock className="w-5 h-5 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1B38] font-bold text-[11px] uppercase tracking-wider">
                          Helpline &amp; Office Hours
                        </strong>
                        <span className="text-slate-700 font-medium">{FOUNDATION_META.hours}</span>
                      </div>
                    </div>

                    <div className="py-4 flex items-center gap-3 text-xs font-semibold text-[#0B1B38]">
                      <ShieldCheck className="w-5 h-5 text-[#9A7B3E] flex-shrink-0" />
                      <span>Section 12AA &amp; 80G Certified Non-Profit Trust</span>
                    </div>
                  </div>

                  {/* Social Channels Inline */}
                  <div className="space-y-3 pt-1">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
                        OFFICIAL CHANNELS
                      </span>
                      <h4 className="font-serif text-base font-bold text-[#0B1B38] mt-0.5">
                        Connect on Social Media
                      </h4>
                    </div>
                    <SocialIcons variant="card" />
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <ScrollReveal animation="fade-left">
                <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 border-t-4 border-t-[#193B8A] shadow-[0_24px_60px_-20px_rgba(11,27,56,0.14)] space-y-6">
                  <div className="space-y-1.5 border-b border-slate-100 pb-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
                      DIRECT INQUIRY
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                      Send Us a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Fill out the form below and we will respond promptly within 24–48 hours.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="p-8 bg-[#F4F7FB] border border-[#D6AD60]/60 rounded-2xl text-center space-y-3">
                      <div className="w-14 h-14 rounded-2xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center mx-auto shadow-md">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h4 className="font-serif text-xl font-bold text-[#0B1B38]">Message Dispatched!</h4>
                      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you for contacting Dinabandhu Foundation. Our coordinator will review your inquiry and follow up at{' '}
                        <strong className="text-[#193B8A]">{formData.email}</strong>.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your Name"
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
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="name@email.com"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                            Contact Phone Number
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                            Inquiry Subject
                          </label>
                          <select
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                          >
                            <option>General Inquiry</option>
                            <option>Corporate CSR Partnership</option>
                            <option>Volunteer Opportunity</option>
                            <option>Student Internship</option>
                            <option>Academic / Institutional Collaboration</option>
                            <option>Media &amp; Press Inquiry</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                          Your Message / Details *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Please write your query, collaboration idea, or message here..."
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-shine w-full bg-gradient-to-r from-[#0B1B38] via-[#193B8A] to-[#0B1B38] hover:from-[#193B8A] hover:to-[#0B1B38] text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-[#D6AD60]/40 transform hover:-translate-y-0.5"
                      >
                        <Send className="w-4 h-4 text-[#D6AD60]" />
                        <span>Send Message to Dinabandhu Foundation</span>
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        <SectionDivider variant="wave" fillColor="#ffffff" />
      </section>

      {/* 3. True Interactive Accordion FAQs (Zero Boxed FAQ Cards) */}
      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-grid-light relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center space-y-2.5">
              <div className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A7B3E]">
                <span className="h-[1px] w-7 bg-[#D6AD60]" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
                <span className="h-[1px] w-7 bg-[#D6AD60]" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38]">
                Everything You Need to Know
              </h3>
            </div>
          </ScrollReveal>

          <div className="border-t border-b border-slate-200 divide-y divide-slate-200">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <h4 className="font-serif font-bold text-[#0B1B38] group-hover:text-[#193B8A] text-sm sm:text-base transition-colors">
                      {f.q}
                    </h4>
                    <span
                      className={`p-1.5 rounded-full border flex-shrink-0 transition-colors ${isOpen
                          ? 'bg-[#0B1B38] text-[#D6AD60] border-[#0B1B38]'
                          : 'bg-[#F4F7FB] text-[#193B8A] border-slate-200'
                        }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3 pr-8">
                      {f.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <SectionDivider variant="slant-up" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
