'use client';

import React from 'react';
import { siteContent, themeConfig } from '@/config';
import { Container } from '@/components/ui/Container';

export const Footer = () => {
  const { footer } = siteContent;
  const { colors, typography, spacing } = themeConfig;

  return (
    <footer 
      style={{
        paddingTop: spacing['3xl'],
        paddingBottom: spacing['xl'],
        backgroundColor: colors.text.primary,
        color: colors.text.light
      }}
    >
      <Container>
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-3xl" style={{ color: colors.primary.main }}>
                clinical_notes
              </span>
              <h2 
                className="text-3xl"
                style={{ 
                  fontFamily: typography.fonts.display, 
                  fontWeight: typography.weights.bold 
                }}
              >
                {footer.brand.name}
              </h2>
            </div>
            <p 
              className="max-w-sm"
              style={{
                fontFamily: typography.fonts.body,
                color: colors.text.muted
              }}
            >
              {footer.brand.description}
            </p>
            <div className="flex gap-4 cursor-pointer">
              <a 
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors !bg-slate-800 hover:!bg-blue-600"
              >
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
              <a 
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors !bg-slate-800 hover:!bg-blue-600"
              >
                <span className="material-symbols-outlined text-sm">contact_mail</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6" style={{ fontFamily: typography.fonts.ui, fontWeight: typography.weights.bold }}>
              {footer.navTitles.navigation}
            </h4>
            <ul className="space-y-4 text-sm" style={{ color: colors.text.muted }}>
              {/* Derived from main navigation */}
              {siteContent.navigation.links.map((link: { label: string; href: string }) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6" style={{ fontFamily: typography.fonts.ui, fontWeight: typography.weights.bold }}>
              {footer.navTitles.location}
            </h4>
            <p 
              className="text-sm leading-relaxed whitespace-pre-line"
              style={{ color: colors.text.muted }}
            >
              {footer.location.text}
              <br/><br/>
              <span className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm" style={{ color: colors.primary.main }}>
                  location_on
                </span>
                {footer.location.short}
              </span>
            </p>
          </div>
        </div>

        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs" style={{ borderTop: `1px solid ${colors.border.dark}`, color: colors.text.muted }}>
          <p>{footer.copyright}</p>
          <div className="flex gap-8">
            {footer.links.map((link: { label: string; href: string }) => (
              <a key={link.label} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};
