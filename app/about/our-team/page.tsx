'use client';

import React from 'react';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import SectionDivider from '@/components/SectionDivider';

const TEAM_MEMBERS = [
  {
    name: 'Dr. Diptimayee Sahoo',
    role: 'Associate Director',
    photo: '/images/team/member-1.jpg',
    bio: 'Coordinating community outreach, women empowerment, and grassroots program delivery across Odisha.',
  },
  {
    name: 'Dr. Manas Ranjan Chowdhury',
    role: 'Associate Director',
    photo: '/images/team/member-2.jpg',
    bio: 'Overseeing institutional governance, partner coordination, and CSR compliance.',
  },
  {
    name: 'Mr. Deena K Mallik',
    role: 'Deputy Director - Strategy & Operations',
    photo: '/images/team/member-4.jpg',
    bio: 'Leading SkillEM vocational training cohorts, community mobilization, and placement linkages.',
  },
  {
    name: 'Padmalava Pati',
    role: 'Executive Assistant',
    photo: '/images/team/member-3.jpg',
    bio: 'Supporting field implementation, digital systems, and youth skilling initiatives.',
  },
  {
    name: 'Pranjal Mund',
    role: 'Executive Assistant',
    photo: '/images/team/member-5.jpg',
    bio: 'Managing sustainability projects, stakeholder partnerships, and impact reporting.',
  },
  {
    name: 'Mamla Majhi',
    role: 'Executive Assistant',
    photo: '/images/team/member-6.jpg',
    bio: 'Driving awareness campaigns, volunteer engagement, and documentation of field impact.',
  },
];

export default function OurTeamPage() {
  return (
    <div className="w-full overflow-x-hidden">
      <PageHeader
        eyebrow="ABOUT US • OUR TEAM"
        title="People Behind SACRED Foundation"
        subtitle="Meet the dedicated professionals driving our health, environment, and skill development initiatives across Odisha."
        bottomShape="wave"
        bottomColor="#ffffff"
      />

      <section className="pt-14 pb-24 sm:pt-20 sm:pb-28 bg-white bg-texture-dots-light relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {TEAM_MEMBERS.map((member, idx) => (
              <ScrollReveal key={member.photo} animation="fade-up" delay={idx * 70}>
                <article className="bg-white rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl overflow-hidden shadow-[0_14px_40px_-14px_rgba(11,27,56,0.12)] border border-slate-200/80 border-t-[3px] border-t-[#193B8A] hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                  <div className="relative aspect-[4/4] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9A7B3E]">
                        {member.role}
                      </span>
                      <h3 className="font-sans text-lg font-bold text-[#0B1B38] mt-1">
                        {member.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <SectionDivider variant="curve-convex" fillColor="#0B1B38" accentGold />
      </section>
    </div>
  );
}
