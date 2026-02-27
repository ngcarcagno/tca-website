'use client';

import React from 'react';
import { siteContent, themeConfig } from '@/config';
import { Button } from '@/components/ui/Button';

export const Navigation = () => {
  const { navigation } = siteContent;
  const { colors, typography } = themeConfig;

  return (
    <header className="fixed top-0 w-full z-50 px-6 py-4">
      <nav 
        className="max-w-7xl mx-auto flex items-center justify-between px-8 py-3 rounded-full border shadow-sm backdrop-blur-md"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          borderColor: 'rgba(226, 232, 240, 0.5)'
        }}
      >
        <div className="flex items-center gap-2">
          <div style={{ color: colors.primary.main }}>
            <span className="material-symbols-outlined text-3xl font-bold">{navigation.logo.icon}</span>
          </div>
          <h2 
            className="text-xl tracking-tight"
            style={{ 
              fontFamily: typography.fonts.display,
              fontWeight: typography.weights.bold,
              color: colors.text.primary
            }}
          >
            {navigation.logo.text}
          </h2>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navigation.links.map((link: { label: string; href: string }) => (
            <a 
              key={link.label}
              href={link.href} 
              className="text-sm transition-colors hover:text-primary"
              style={{ 
                fontFamily: typography.fonts.ui,
                fontWeight: typography.weights.medium,
                color: colors.text.secondary
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button 
            className="shadow-lg"
            style={{ boxShadow: `0 10px 15px -3px ${colors.primary.main}33` }}
          >
            {navigation.cta.text}
          </Button>
        </div>
      </nav>
    </header>
  );
};
