'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import PageHeader from '@/components/PageHeader';
import SectionDivider from '@/components/SectionDivider';
import ContactNavBar from '@/components/ContactNavBar';
import { FOUNDATION_META, ODISHA_DISTRICTS } from '@/data/foundationData';

export type EnquiryMode = 'general' | 'admission' | 'partnership';

interface EnquiryConfig {
  href: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  deskLabel: string;
  deskTitle: string;
  deskDescription: string;
  highlights: string[];
  formTitle: string;
  orgLabel?: string;
  orgPlaceholder?: string;
  topicLabel: string;
  topics: string[];
  districtLabel: string;
  submitLabel: string;
}

const CONFIGS: Record<EnquiryMode, EnquiryConfig> = {
  general: {
    href: '/contact/enquiry-form',
    eyebrow: 'CONTACT US • ENQUIRY FORM',
    title: 'Direct Enquiry Desk',
    subtitle:
      'Have a question regarding our village initiatives, volunteering, media requests, or beneficiary support? Reach our Bhubaneswar coordination desk directly.',
    deskLabel: 'GENERAL SUPPORT DESK',
    deskTitle: 'We Respond Within 24–48 Business Hours',
    deskDescription:
      'Our team in Bhubaneswar routes every query directly to the relevant district coordinator, program vertical, or trustee secretariat.',
    highlights: [
      'Prompt response within 1–2 working days (Mon–Sat, 10 AM – 6 PM IST)',
      'Dedicated field coordination across all 10 Odisha districts',
      'Direct escalation for community & media requests',
    ],
    formTitle: 'Send a General Enquiry',
    topicLabel: 'Enquiry Category',
    topics: [
      'General Enquiry',
      'Volunteering & Community Outreach',
      'Beneficiary / Village Camp Request',
      'Media Corner & Press Enquiry',
      'Alumni & Institutional Feedback',
    ],
    districtLabel: 'Relevant Odisha District',
    submitLabel: 'Submit Enquiry',
  },
  admission: {
    href: '/contact/admission-training-enquiry',
    eyebrow: 'CONTACT US • ADMISSION & TRAINING ENQUIRY',
    title: 'Admission & Vocational Training Enquiry',
    subtitle:
      'Enquire about DDU-GKY / PMKVY SkillEM vocational batches, solar & green livelihood workshops, women tailoring cohorts, or Trident Academy technical programs.',
    deskLabel: 'ADMISSIONS & SKILLING COUNSELLING',
    deskTitle: 'Career Guidance & Batch Enrollment Support',
    deskDescription:
      'Our counselling team helps rural youth, SHG women, and aspiring students choose the right SkillEM trade course or Trident Academy academic pathway.',
    highlights: [
      'DDU-GKY & PMKVY job-linked vocational trades at Bhadrak SkillEM Center',
      'Green Skills cohorts: Solar Maintenance, Composting & Agroforestry',
      'Higher Education at Trident Academy of Technology (Engineering, Biotech, MCA, MBA)',
    ],
    formTitle: 'Request Training or Admission Counselling',
    orgLabel: 'Highest Qualification / Current School or College',
    orgPlaceholder: 'e.g., 10th / +2 / ITI / Graduate / SHG Member',
    topicLabel: 'Program / Course of Interest',
    topics: [
      'SkillEM Vocational Training (DDU-GKY / PMKVY)',
      'Solar Rooftop & Green Energy Technician Course',
      'Women SHG Tailoring, Apparel & Micro-Enterprise Training',
      'Computer Literacy & Digital Job Readiness',
      'Trident Academy of Technology (B.Tech / Biotech / MCA / MBA)',
      'Koraput Agroforestry & Organic Composting Workshop',
    ],
    districtLabel: 'Preferred Training Centre / District',
    submitLabel: 'Submit Admission / Training Enquiry',
  },
  partnership: {
    href: '/contact/partnership-enquiry',
    eyebrow: 'CONTACT US • PARTNERSHIP ENQUIRY',
    title: 'Corporate CSR & Institutional Partnership Enquiry',
    subtitle:
      'Collaborate with Indevin and SkillEM for audited Schedule VII CSR projects, university field research, NGO co-delivery, or industry placement alliances.',
    deskLabel: 'PARTNERSHIP & CSR SECRETARIAT',
    deskTitle: 'Accountable, Audited Grassroots Co-Creation',
    deskDescription:
      'Backed by Indian Trust Act 1882 registration and Section 12AA & 80G certifications, we partner with CSR boards, donors, employers, and academic institutions.',
    highlights: [
      'Section 12AA & 80G certified with 100% Schedule VII CSR compliance',
      'Quarterly utilization certificates & baseline-endline impact evaluations',
      'Established village network across 10 Odisha districts & 200+ villages',
    ],
    formTitle: 'Submit a Partnership Proposal',
    orgLabel: 'Organization / Company / Institution Name *',
    orgPlaceholder: 'e.g., Organization, CSR Foundation, or University Name',
    topicLabel: 'Partnership Model',
    topics: [
      'Corporate CSR Grant Implementation (Schedule VII via Indevin)',
      'Vocational Training Batch & Placement Sponsorship (SkillEM)',
      'Mobile Medical Van & Rural Clean Water Adoption',
      'University / Research Lab Collaboration',
      'NGO & Gram Panchayat Grassroots Convergence',
    ],
    districtLabel: 'Target Deployment District(s)',
    submitLabel: 'Submit Partnership Enquiry',
  },
};

export default function ContactEnquiryView({ mode }: { mode: EnquiryMode }) {
  const cfg = CONFIGS[mode];
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    district: 'Khordha',
    topic: cfg.topics[0],
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow={cfg.eyebrow}
        title={cfg.title}
        subtitle={cfg.subtitle}
        bottomShape="curve-concave"
        bottomColor="#F4F7FB"
      />

      <section className="pt-14 pb-20 sm:pt-20 sm:pb-24 bg-[#F4F7FB] bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Desk Summary */}
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal animation="fade-right">
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center gap-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#9A7B3E]">
                      <span>{cfg.deskLabel}</span>
                      <span className="h-[1px] w-8 bg-[#D6AD60]" />
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B38] mt-2">
                      {cfg.deskTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {cfg.deskDescription}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#0B1B38] font-medium">
                    {cfg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="divide-y divide-slate-200 border-t border-b border-slate-200 text-xs sm:text-sm">
                    <div className="py-3.5 flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1B38] text-[11px] uppercase">
                          Head Office
                        </strong>
                        <span className="text-slate-700">{FOUNDATION_META.address}</span>
                      </div>
                    </div>
                    <div className="py-3.5 flex items-start gap-3">
                      <Phone className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1B38] text-[11px] uppercase">
                          Helpline
                        </strong>
                        <span className="text-slate-700">{FOUNDATION_META.phone}</span>
                      </div>
                    </div>
                    <div className="py-3.5 flex items-start gap-3">
                      <Mail className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1B38] text-[11px] uppercase">
                          Email
                        </strong>
                        <a
                          href={`mailto:${FOUNDATION_META.email}`}
                          className="text-[#193B8A] font-semibold hover:underline break-all"
                        >
                          {FOUNDATION_META.email}
                        </a>
                      </div>
                    </div>
                    <div className="py-3.5 flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#193B8A] flex-shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#0B1B38] text-[11px] uppercase">
                          Office Hours
                        </strong>
                        <span className="text-slate-700">{FOUNDATION_META.hours}</span>
                      </div>
                    </div>
                    <div className="py-3.5 flex items-center gap-2.5 text-xs font-semibold text-[#0B1B38]">
                      <ShieldCheck className="w-4 h-4 text-[#9A7B3E] flex-shrink-0" />
                      <span>Indian Trust Act 1882 • Section 12AA &amp; 80G Certified</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Tailored Enquiry Form */}
            <div className="lg:col-span-7">
              <ScrollReveal animation="fade-left">
                <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 border-t-4 border-t-[#193B8A] shadow-[0_24px_60px_-20px_rgba(11,27,56,0.14)] space-y-6">
                  <div className="space-y-1.5 border-b border-slate-100 pb-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A7B3E] block">
                      ONLINE ENQUIRY DESK
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B38]">
                      {cfg.formTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Complete the fields below so our coordination team can respond with specific
                      guidance.
                    </p>
                  </div>

                  {submitted ? (
                    <div className="p-8 bg-[#F4F7FB] border border-[#D6AD60]/60 rounded-2xl text-center space-y-3">
                      <div className="w-14 h-14 rounded-2xl bg-[#0B1B38] text-[#D6AD60] flex items-center justify-center mx-auto shadow-md">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h4 className="font-serif text-xl font-bold text-[#0B1B38]">
                        Enquiry Received!
                      </h4>
                      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Thank you, <strong className="text-[#0B1B38]">{formData.name}</strong>. Your
                        enquiry regarding <strong className="text-[#193B8A]">{formData.topic}</strong>{' '}
                        has been forwarded to our Bhubaneswar team. We will reply at{' '}
                        <span className="font-semibold text-[#193B8A]">{formData.email}</span>.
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
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="name@email.com"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {cfg.orgLabel && (
                        <div>
                          <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                            {cfg.orgLabel}
                          </label>
                          <input
                            type="text"
                            required={cfg.orgLabel.includes('*')}
                            value={formData.organization}
                            onChange={(e) =>
                              setFormData({ ...formData, organization: e.target.value })
                            }
                            placeholder={cfg.orgPlaceholder || ''}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                            Contact Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                            {cfg.districtLabel}
                          </label>
                          <select
                            value={formData.district}
                            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                          >
                            {ODISHA_DISTRICTS.map((d) => (
                              <option key={d.name} value={d.name}>
                                {d.name} ({d.zone})
                              </option>
                            ))}
                            <option value="Statewide / Multiple Districts">
                              Statewide / Multiple Districts
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                          {cfg.topicLabel}
                        </label>
                        <select
                          value={formData.topic}
                          onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                        >
                          {cfg.topics.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#0B1B38] uppercase tracking-wider mb-1.5">
                          Enquiry Details / Message *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Share any questions, batch preferences, CSR objectives, or coordination details..."
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-[#F4F7FB]/50 text-sm text-[#0B1B38] focus:bg-white focus:ring-2 focus:ring-[#193B8A] focus:border-[#193B8A] focus:outline-none transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn-shine w-full bg-gradient-to-r from-[#0B1B38] via-[#193B8A] to-[#0B1B38] hover:from-[#193B8A] hover:to-[#0B1B38] text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-[#D6AD60]/40 transform hover:-translate-y-0.5"
                      >
                        <Send className="w-4 h-4 text-[#D6AD60]" />
                        <span>{cfg.submitLabel}</span>
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>

          <ContactNavBar currentHref={cfg.href} />
        </div>

        <SectionDivider variant="wave" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
