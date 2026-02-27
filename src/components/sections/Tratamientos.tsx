'use client';

import React from 'react';
import { siteContent, themeConfig } from '@/config';

export const Tratamientos = () => {
  const { tratamientos } = siteContent;
  const { colors, typography, spacing } = themeConfig;

  // Map our config keys to specific tailwind colors just like HTML
  const getCardClasses = (colorKey: string) => {
    switch (colorKey) {
      case 'cardBlue': return { bg: 'bg-blue-50', text: 'text-blue-500', link: 'text-blue-600' };
      case 'cardCream': return { bg: 'bg-amber-50', text: 'text-amber-500', link: 'text-amber-700' };
      case 'cardGreen': return { bg: 'bg-emerald-50', text: 'text-emerald-500', link: 'text-emerald-700' };
      case 'cardPurple': return { bg: 'bg-purple-50', text: 'text-purple-500', link: 'text-purple-700' };
      default: return { bg: 'bg-slate-50 border border-dashed border-slate-200', text: 'text-slate-300', link: 'text-slate-700' };
    }
  };

  return (
    <section 
      id="tratamientos-especializados"
      className="py-20 px-6 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="text-center mb-16">
        <span 
          className="font-semibold text-xs tracking-widest uppercase mb-4 block"
          style={{ color: colors.primary.main, fontFamily: typography.fonts.ui }}
        >
          {tratamientos.tag}
        </span>
        <h2 
          className="text-4xl md:text-5xl"
          style={{ fontFamily: typography.fonts.display, color: colors.text.primary }}
        >
          {tratamientos.title}
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tratamientos.cards.map((card, index) => {
          const styleConfig = getCardClasses(card.colorKey);
          const isFifth = index === 4;

          return (
            <div 
              key={card.id} 
              className={`${styleConfig.bg} rounded-3xl p-8 flex flex-col h-full transition-transform hover:scale-[1.02] duration-300 relative overflow-hidden ${
                isFifth ? 'md:col-span-2 lg:flex-row items-center border border-dashed border-slate-200 hover:scale-[1.01]' : ''
              } ${
                index === 3 ? 'lg:col-start-1' : '' // Orientation familiar center bottom
              }`}
            >
              <div className={isFifth ? 'lg:w-3/5' : ''}>
                <span 
                  className={`text-7xl font-bold mb-4 leading-none opacity-20 block ${styleConfig.text}`}
                  style={{ fontFamily: typography.fonts.display }}
                >
                  {card.id}
                </span>
                <h3 
                  className="text-2xl mb-4"
                  style={{ fontFamily: typography.fonts.display, color: colors.text.primary }}
                >
                  {card.title}
                </h3>
                <p 
                  className={`leading-relaxed mb-8 ${isFifth ? '' : 'flex-grow'}`}
                  style={{ fontFamily: typography.fonts.body, color: colors.text.secondary }}
                >
                  {card.description}
                </p>
                <a 
                  href="#"
                  className={`inline-flex items-center font-medium hover:underline group ${styleConfig.link}`}
                  style={{ fontFamily: typography.fonts.ui }}
                >
                  {card.linkText}
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </a>
              </div>

              {/* Decorative elements based on index */}
              {index === 1 && (
                <svg className="absolute bottom-4 right-4 text-amber-200 w-24 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 100 20">
                  <path strokeLinecap="round" d="M0 10 Q25 0 50 10 T100 10"></path>
                </svg>
              )}
              {index === 2 && (
                <div className="absolute top-8 right-8 w-16 h-16 border-2 border-emerald-200 rounded-xl rotate-12"></div>
              )}
              {isFifth && (
                <div className="hidden lg:flex lg:w-2/5 justify-center mt-8 lg:mt-0">
                  <div className="relative w-40 h-40 bg-blue-50 rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-blue-400 rounded-full relative z-10 shadow-sm"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-24 h-24 border border-blue-200 rounded-full absolute animate-pulse"></div>
                      <div className="absolute top-6 left-12 w-3 h-3 bg-blue-300 rounded-full"></div>
                      <div className="absolute bottom-8 right-10 w-3 h-3 bg-blue-300 rounded-full"></div>
                      <div className="absolute top-20 right-6 w-3 h-3 bg-blue-300 rounded-full"></div>
                      <div className="absolute bottom-16 left-6 w-3 h-3 bg-blue-300 rounded-full"></div>
                      <svg className="absolute inset-0 w-full h-full text-blue-200" viewBox="0 0 100 100">
                        <line stroke="currentColor" strokeWidth="1.5" x1="50" x2="30" y1="50" y2="20"></line>
                        <line stroke="currentColor" strokeWidth="1.5" x1="50" x2="75" y1="50" y2="80"></line>
                        <line stroke="currentColor" strokeWidth="1.5" x1="50" x2="85" y1="50" y2="50"></line>
                        <line stroke="currentColor" strokeWidth="1.5" x1="50" x2="15" y1="50" y2="60"></line>
                      </svg>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
