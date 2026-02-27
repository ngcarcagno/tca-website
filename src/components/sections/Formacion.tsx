'use client';

import React from 'react';
import { siteContent, themeConfig } from '@/config';

export const Formacion = () => {
  const { formacion } = siteContent;
  const { colors, typography, spacing } = themeConfig;

  return (
    <section 
      id="formacion"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden py-20 px-6 md:px-12 lg:px-24"
      style={{
        backgroundColor: colors.background.light
      }}
    >
      <div 
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-30 translate-x-1/2 -translate-y-1/2 -z-10"
        style={{ backgroundColor: colors.background.cardBlue }}
      ></div>
      <div 
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl opacity-30 -translate-x-1/2 translate-y-1/3 -z-10"
        style={{ backgroundColor: colors.background.cardCream }}
      ></div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column - Text Content */}
        <div className="space-y-10">
          <div className="space-y-6">
            <span 
              className="inline-block py-1 px-3 rounded-full text-xs font-bold tracking-widest uppercase mb-2"
              style={{
                backgroundColor: `${colors.primary.main}1A`,
                color: colors.primary.main,
                fontFamily: typography.fonts.ui
              }}
            >
              {formacion.tag}
            </span>
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl leading-tight"
              style={{
                fontFamily: typography.fonts.display,
                color: colors.text.primary
              }}
            >
              {formacion.title} <br/> 
              <span className="italic" style={{ color: colors.primary.main }}>
                {formacion.titleHighlight}
              </span>
            </h1>
            <div 
              className="h-1 w-24 rounded-full"
              style={{ backgroundColor: colors.primary.main }}
            ></div>
            <p 
              className="text-lg md:text-xl leading-relaxed font-light max-w-xl"
              style={{
                fontFamily: typography.fonts.body,
                color: colors.text.secondary
              }}
            >
              {formacion.description}
            </p>
          </div>

          <div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t"
            style={{ borderColor: colors.border.light }}
          >
            {formacion.stats.map(stat => (
              <div key={stat.title}>
                <h3 
                  className="text-2xl mb-3"
                  style={{ fontFamily: typography.fonts.display, color: colors.text.primary }}
                >
                  {stat.title}
                </h3>
                <p 
                  className="text-sm leading-relaxed"
                  style={{ fontFamily: typography.fonts.body, color: colors.text.secondary }}
                >
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <a 
              href={formacion.cta.href}
              className="inline-flex items-center gap-2 font-medium hover:gap-4 transition-all duration-300 group"
              style={{ color: colors.primary.main, fontFamily: typography.fonts.ui }}
            >
              {formacion.cta.text}
              <svg 
                className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column - Floating Pills Container */}
        <div 
          className="relative h-[600px] w-full flex items-center justify-center rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-sm border"
          style={{
            backgroundColor: colors.background.cardBlue,
            borderColor: 'rgba(255,255,255,0.5)'
          }}
        >
          {/* Background SVG curves */}
          <svg 
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" 
            preserveAspectRatio="none" 
            viewBox="0 0 100 100"
            style={{ color: colors.primary.main }}
          >
            <path d="M0,50 Q25,30 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="0.5"></path>
            <path d="M0,60 Q25,40 50,60 T100,60" fill="none" stroke="currentColor" strokeWidth="0.5"></path>
          </svg>

          <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
            <div className="text-center mb-12">
              <h2 
                className="text-3xl md:text-4xl mb-4"
                style={{ fontFamily: typography.fonts.display, color: colors.text.primary }}
              >
                {formacion.institutions.title}
              </h2>
              <p 
                className="text-sm max-w-xs mx-auto"
                style={{ fontFamily: typography.fonts.body, color: colors.text.secondary }}
              >
                {formacion.institutions.subtitle}
              </p>
            </div>

            <style scoped>{`
              .floating-pill { animation: float 6s ease-in-out infinite; }
              .floating-pill:nth-child(2n) { animation-duration: 7s; animation-delay: 1s; }
              .floating-pill:nth-child(3n) { animation-duration: 8s; animation-delay: 2s; }
              @keyframes float {
                0% { transform: translateY(0px) rotate(var(--rot)); }
                50% { transform: translateY(-10px) rotate(var(--rot)); }
                100% { transform: translateY(0px) rotate(var(--rot)); }
              }
            `}</style>
            
            <div className="flex flex-wrap justify-center gap-4 max-w-md mx-auto">
              
              <div className="floating-pill bg-white px-6 py-3 rounded-full shadow-lg border flex items-center gap-2 hover:scale-105 transition-transform cursor-default" style={{ borderColor: colors.border.light, '--rot': '-2deg' } as React.CSSProperties}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary.main }}></span>
                <span className="font-medium" style={{ fontFamily: typography.fonts.ui, color: colors.text.primary }}>Hospital Borda</span>
              </div>
              
              <div className="floating-pill bg-white px-5 py-2 rounded-full shadow-md border flex items-center gap-2 hover:scale-105 transition-transform cursor-default mt-4" style={{ borderColor: colors.border.light, '--rot': '3deg' } as React.CSSProperties}>
                <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                <span className="font-medium" style={{ fontFamily: typography.fonts.ui, color: colors.text.primary }}>UBA Medicina</span>
              </div>
              
              <div className="floating-pill bg-white px-7 py-4 rounded-full shadow-xl border flex items-center gap-2 hover:scale-105 transition-transform cursor-default -mt-2" style={{ borderColor: colors.border.light, '--rot': '-1deg' } as React.CSSProperties}>
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                <span className="font-medium text-lg" style={{ fontFamily: typography.fonts.display, color: colors.text.primary }}>Fleni</span>
              </div>
              
              <div className="floating-pill px-6 py-3 rounded-full shadow-lg border flex items-center gap-2 hover:scale-105 transition-transform cursor-default mt-2 text-white" style={{ backgroundColor: colors.primary.main, borderColor: colors.primary.main, '--rot': '6deg' } as React.CSSProperties}>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                </svg>
                <span className="font-medium" style={{ fontFamily: typography.fonts.ui }}>Investigación Clínica</span>
              </div>
              
              <div className="floating-pill bg-white px-4 py-2 rounded-full shadow-sm border flex items-center gap-2 hover:scale-105 transition-transform cursor-default mt-6" style={{ borderColor: colors.border.light, '--rot': '-3deg' } as React.CSSProperties}>
                <span className="w-2 h-2 rounded-full bg-purple-400"></span>
                <span className="font-medium text-sm" style={{ fontFamily: typography.fonts.ui, color: colors.text.primary }}>Hospital Moyano</span>
              </div>
              
              <div className="floating-pill bg-white px-5 py-3 rounded-full shadow-md border flex items-center gap-2 hover:scale-105 transition-transform cursor-default" style={{ borderColor: colors.border.light, '--rot': '2deg' } as React.CSSProperties}>
                <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                <span className="font-medium" style={{ fontFamily: typography.fonts.ui, color: colors.text.primary }}>APSAP</span>
              </div>
              
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
