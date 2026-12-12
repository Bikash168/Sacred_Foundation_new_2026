'use client';

import React from 'react';
import { Award, ShieldCheck, HeartHandshake, Clock } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function TrustBadges() {
  const badges = [
    {
      icon: Award,
      title: 'Registered Trust (2022)',
      subtitle: 'Indian Trust Act 1882 â€¢ Bhubaneswar',
      color: 'text-[#193B8A] bg-blue-50 border-blue-200',
      shape: 'rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md border-t-[#193B8A]'
    },
    {
      icon: ShieldCheck,
      title: '12AA & 80G Certified',
      subtitle: 'Indian Income Tax Act 1961 (50% Tax Relief)',
      color: 'text-[#0B1B38] bg-[#FFF8EB] border-[#D6AD60]/60',
      shape: 'rounded-tr-2xl rounded-bl-2xl rounded-tl-md rounded-br-md border-t-[#D6AD60]'
    },
    {
      icon: HeartHandshake,
      title: 'CSR Apex Integrator',
      subtitle: 'Transparent Grassroots Fund Execution',
      color: 'text-[#193B8A] bg-blue-50 border-blue-200',
      shape: 'rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md border-t-[#193B8A]'
    },
    {
      icon: Clock,
      title: '27+ Years of Legacy',
      subtitle: 'Education, Health, Environment & Skills',
      color: 'text-[#0B1B38] bg-[#FFF8EB] border-[#D6AD60]/60',
      shape: 'rounded-tr-2xl rounded-bl-2xl rounded-tl-md rounded-br-md border-t-[#D6AD60]'
    }
  ];

  return (
    <div className="w-full bg-[#F4F7FB] bg-texture-grid-light border-b border-slate-200/80 py-5 sm:py-7 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {badges.map((b, idx) => {
            const Icon = b.icon;
            return (
              <ScrollReveal key={idx} animation="fade-up" delay={idx * 70} className="h-full">
                <div
                  className={`h-full relative flex items-center gap-3 p-3.5 bg-white ${b.shape} border border-slate-200/80 border-t-[3px] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}
                >
                  <div
                    className={`p-2.5 rounded-xl border ${b.color} flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-sm`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-serif text-xs sm:text-sm font-bold text-[#0B1B38] leading-snug truncate group-hover:text-[#193B8A] transition-colors">
                      {b.title}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                      {b.subtitle}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
