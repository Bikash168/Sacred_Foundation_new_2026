'use client';

import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { SOCIAL_LINKS } from '@/data/foundationData';

interface SocialIconsProps {
  variant?: 'topbar' | 'navbar' | 'footer' | 'navy' | 'drawer' | 'card';
  className?: string;
  showLabels?: boolean;
  transparent?: boolean;
}

export default function SocialIcons({
  variant = 'footer',
  className = '',
  showLabels = false,
  transparent = false,
}: SocialIconsProps) {
  const getIcon = (iconName: string, iconClassName: string) => {
    switch (iconName) {
      case 'Facebook':
        return <Facebook className={iconClassName} />;
      case 'Instagram':
        return <Instagram className={iconClassName} />;
      case 'Linkedin':
        return <Linkedin className={iconClassName} />;
      case 'Youtube':
        return <Youtube className={iconClassName} />;
      case 'X':
      case 'Twitter':
      default:
        return (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className={iconClassName}
          >
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
    }
  };

  if (variant === 'topbar') {
    return (
      <div className={`flex items-center gap-1 sm:gap-2 ${className}`}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-brand-800 text-cream-200 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm border border-white/10"
            title={`${item.name} - ${item.handle}`}
          >
            {getIcon(item.icon, 'w-3.5 h-3.5')}
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'drawer') {
    return (
      <div className={`flex items-center justify-between gap-2 ${className}`}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="flex-1 h-10 rounded-xl bg-white border border-slate-200 text-[#0B1B38] hover:bg-[#0504A5] hover:text-white hover:border-[#0504A5] flex items-center justify-center transition-all duration-200 shadow-sm active:scale-95"
            title={item.name}
          >
            {getIcon(item.icon, 'w-4 h-4')}
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 ${className}`}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="flex items-center gap-3 p-3 bg-[#F4F7FB] hover:bg-white rounded-xl border border-slate-200 hover:border-[#193B8A] shadow-sm hover:shadow-md transition-all duration-200 group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#0B1B38] group-hover:bg-[#193B8A] text-[#D6AD60] group-hover:text-white flex items-center justify-center transition-colors shadow-sm flex-shrink-0">
              {getIcon(item.icon, 'w-5 h-5')}
            </div>
            <div className="min-w-0 flex-1">
              <span className="font-bold text-xs sm:text-sm text-[#0B1B38] block truncate group-hover:text-[#193B8A] transition-colors">
                {item.name}
              </span>
              <span className="text-[11px] text-slate-500 block truncate">
                {item.handle}
              </span>
            </div>
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'navbar') {
    return (
      <div className={`flex items-center gap-1 xl:gap-1.5 ${className}`}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className={`w-7 h-7 xl:w-[30px] xl:h-[30px] rounded-full border flex items-center justify-center transition-all duration-200 shadow-sm hover:-translate-y-0.5 hover:shadow-md ${
              transparent
                ? 'bg-white/15 hover:bg-white text-white hover:text-[#193B8A] border-white/40 hover:border-white backdrop-blur-sm'
                : 'bg-[#F4F7FB] hover:bg-[#0504A5] text-[#193B8A] hover:text-white border-slate-200 hover:border-[#0504A5]'
            }`}
            title={`${item.name} (${item.handle})`}
          >
            {getIcon(item.icon, 'w-3.5 h-3.5 xl:w-4 xl:h-4')}
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'navy') {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.ariaLabel}
            className="w-9 h-9 rounded-full bg-[#1C2C49] hover:bg-[#D6AD60] text-slate-200 hover:text-[#0B1B38] border border-white/10 hover:border-[#D6AD60] flex items-center justify-center transition-all duration-200 shadow-sm hover:-translate-y-0.5"
            title={`${item.name} (${item.handle})`}
          >
            {getIcon(item.icon, 'w-4 h-4')}
            {showLabels && <span className="ml-2 text-xs font-medium">{item.name}</span>}
          </a>
        ))}
      </div>
    );
  }

  // Default: Footer variant
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.name}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.ariaLabel}
          className="w-9 h-9 rounded-full bg-[#0B1B38] hover:bg-[#193B8A] text-[#D6AD60] hover:text-white border border-[#D6AD60]/40 hover:border-[#193B8A] flex items-center justify-center transition-all duration-200 shadow hover:shadow-lg hover:-translate-y-0.5"
          title={`${item.name} (${item.handle})`}
        >
          {getIcon(item.icon, 'w-4 h-4')}
          {showLabels && <span className="ml-2 text-xs font-medium">{item.name}</span>}
        </a>
      ))}
    </div>
  );
}
