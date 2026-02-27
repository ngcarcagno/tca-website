'use client';

import React from 'react';
import { siteContent, themeConfig } from '@/config';

export const Equipo = () => {
  const { equipo } = siteContent;
  const { colors, typography } = themeConfig;

  // Map our config keys to specific tailwind colors just like HTML
  const getCardClasses = (colorKey: string) => {
    switch (colorKey) {
      case 'cardBlue': return { bg: 'bg-blue-50', line: 'bg-blue-200' };
      case 'cardCream': return { bg: 'bg-orange-50', line: 'bg-orange-200' };
      case 'cardGreen': return { bg: 'bg-emerald-50', line: 'bg-emerald-200' };
      default: return { bg: 'bg-slate-50', line: 'bg-slate-200' };
    }
  };

  return (
    <section 
      id="nuestro-equipo"
      className="py-20 px-6 max-w-7xl mx-auto bg-slate-50/50"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gray-100 pb-6">
        <div>
          <span 
            className="uppercase text-xs font-bold tracking-widest mb-2 block"
            style={{ color: colors.primary.main, fontFamily: typography.fonts.ui }}
          >
            {equipo.tag}
          </span>
          <h2 
            className="text-4xl md:text-5xl"
            style={{ fontFamily: typography.fonts.display, color: colors.text.primary }}
          >
            {equipo.title}
          </h2>
        </div>
        <div className="mt-4 md:mt-0">
          <a 
            href="#"
            className="inline-flex items-center px-6 py-3 rounded-full border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-900 hover:text-white transition-all duration-300 group"
            style={{ fontFamily: typography.fonts.ui }}
          >
            {equipo.cta}
            <svg className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </a>
        </div>
      </div>

      {/* Professionals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {equipo.members.map(member => {
          const styleConfig = getCardClasses(member.colorKey!);
          return (
            <article 
              key={member.name}
              className={`flex flex-col p-8 rounded-[2rem] transition-transform hover:-translate-y-1 duration-300 ${styleConfig.bg}`}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-white/50 mb-8 shadow-sm">
                <img 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale transition-[filter] duration-300 hover:grayscale-0" 
                  src={member.image} 
                />
              </div>
              <header>
                <h3 
                  className="text-3xl mb-2"
                  style={{ fontFamily: typography.fonts.display, color: colors.text.primary }}
                >
                  {member.name}
                </h3>
                <p 
                  className="text-[11px] font-bold uppercase tracking-widest mb-3"
                  style={{ fontFamily: typography.fonts.ui, color: colors.primary.main }}
                >
                  {member.role}
                </p>
                <div className={`h-px w-12 mb-4 ${styleConfig.line}`}></div>
                <p 
                  className="text-xs leading-relaxed"
                  style={{ fontFamily: typography.fonts.ui, color: colors.text.secondary }}
                >
                  {member.info}
                </p>
              </header>
            </article>
          );
        })}
      </div>
    </section>
  );
};
