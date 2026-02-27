'use client';

import React from 'react';
import { siteContent, themeConfig } from '@/config';
import { Container } from '@/components/ui/Container';

export const Hero = () => {
  const { hero } = siteContent;
  const { colors, typography, spacing, shadows } = themeConfig;

  return (
    <section 
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        paddingTop: spacing['4xl'],
        background: `radial-gradient(circle at 50% 50%, ${colors.background.cardCream} 0%, ${colors.background.light} 100%)`
      }}
    >
      <div className="absolute inset-0 z-0 opacity-40">
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px]"
          style={{ backgroundColor: `${colors.secondary.main}33` }} 
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[100px]"
          style={{ backgroundColor: `${colors.primary.main}1A` }} 
        />
      </div>

      <Container className="relative z-10 text-center">
        <h1 
          className="leading-[1.1] mb-8 mx-auto"
          style={{ 
            fontFamily: typography.fonts.display,
            fontSize: `clamp(${typography.sizes['5xl']}, 8vw, ${typography.sizes['7xl']})`,
            fontWeight: typography.weights.black,
            color: colors.text.primary,
            maxWidth: '1000px'
          }}
        >
          {hero.preTitle}{' '}
          <span className="relative inline-block">
            {hero.highlightTitle}
            <svg 
              className="absolute -bottom-2 left-0 w-full" 
              fill="none" 
              viewBox="0 0 300 12" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M2.5 9.5C50.5 4.5 150.5 1.5 297.5 9.5" 
                stroke={colors.secondary.main} 
                strokeLinecap="round" 
                strokeWidth="4" 
              />
            </svg>
          </span>{' '}
          <br className="hidden md:block"/>
          {hero.postTitle}
        </h1>

        <p 
          className="max-w-2xl mx-auto mb-12"
          style={{
            fontFamily: typography.fonts.body,
            fontSize: `clamp(${typography.sizes.lg}, 2vw, ${typography.sizes.xl})`,
            color: colors.text.secondary
          }}
        >
          {hero.subtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {hero.badges.map((badge, idx) => {
            const rotations = ['-rotate-2', 'translate-y-4', 'rotate-2'];
            return (
              <div 
                key={badge.text}
                className={`flex items-center gap-4 px-8 py-6 rounded-xl transition-transform transform hover:translate-y-0 hover:rotate-0 ${rotations[idx]}`}
                style={{
                  background: 'rgba(255, 255, 255, 0.7)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: shadows.xl
                }}
              >
                <span 
                  className="material-symbols-outlined text-3xl"
                  style={{ color: colors.primary.main }}
                >
                  {badge.icon}
                </span>
                <span 
                  style={{ 
                    fontFamily: typography.fonts.ui, 
                    fontWeight: typography.weights.bold,
                    color: colors.text.primary 
                  }}
                >
                  {badge.text}
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
