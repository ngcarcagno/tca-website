'use client';

import React from 'react';
import { siteContent, themeConfig } from '@/config';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';

export const BookingContact = () => {
  const { contacto } = siteContent;
  const { colors, typography, spacing } = themeConfig;

  return (
    <section 
      id="contacto"
      style={{
        paddingTop: spacing['3xl'],
        paddingBottom: spacing['3xl'],
        backgroundColor: colors.background.light
      }}
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Scheduler Component */}
          <Card className="p-8 border border-slate-200" variant="solid" customBgColor={colors.text.light}>
            <div className="flex items-center justify-between mb-8">
              <h3 
                className="text-xl"
                style={{
                  fontFamily: typography.fonts.ui,
                  fontWeight: typography.weights.bold,
                  color: colors.text.primary
                }}
              >
                {contacto.schedule.title}
              </h3>
              <div className="flex gap-2">
                <button className="p-2 rounded-full transition-colors hover:bg-slate-100" style={{ color: colors.text.primary }}>
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="p-2 rounded-full transition-colors hover:bg-slate-100" style={{ color: colors.text.primary }}>
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>

            <div className="mb-6">
              <p 
                className="text-sm uppercase tracking-widest mb-4"
                style={{
                  fontFamily: typography.fonts.ui,
                  fontWeight: typography.weights.bold,
                  color: colors.text.muted
                }}
              >
                {contacto.schedule.monthLabel}
              </p>
              
              <div className="grid grid-cols-7 gap-2 text-center text-sm mb-4" style={{ fontFamily: typography.fonts.ui }}>
                <span style={{ color: colors.text.muted }}>LU</span>
                <span style={{ color: colors.text.muted }}>MA</span>
                <span style={{ color: colors.text.muted }}>MI</span>
                <span style={{ color: colors.text.muted }}>JU</span>
                <span style={{ color: colors.text.muted }}>VI</span>
                <span style={{ color: colors.text.muted }}>SA</span>
                <span style={{ color: colors.text.muted }}>DO</span>
                
                <div className="p-2" style={{ color: colors.border.light }}>28</div>
                <div className="p-2" style={{ color: colors.border.light }}>29</div>
                <div className="p-2" style={{ color: colors.border.light }}>30</div>
                
                {[1, 2, 3, 4].map(day => (
                  <div key={day} className="p-2 rounded-lg cursor-pointer transition-colors hover:bg-blue-100" style={{ color: colors.text.primary }}>
                    {day}
                  </div>
                ))}
                
                <div className="p-2 rounded-lg" style={{ backgroundColor: colors.primary.main, color: colors.text.light, fontWeight: typography.weights.bold }}>
                  5
                </div>
                
                {[6, 7].map(day => (
                  <div key={day} className="p-2 rounded-lg cursor-pointer transition-colors hover:bg-blue-100" style={{ color: colors.text.primary }}>
                    {day}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p 
                className="text-sm uppercase tracking-widest mb-4"
                style={{
                  fontFamily: typography.fonts.ui,
                  fontWeight: typography.weights.bold,
                  color: colors.text.muted
                }}
              >
                {contacto.schedule.availableLabel}
              </p>
              <div className="grid grid-cols-3 gap-3">
                {['09:00 AM', '11:30 AM', '04:00 PM'].map(time => (
                  <Button key={time} variant="outline" size="sm" className="w-full">
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          </Card>

          {/* Contact Form */}
          <div className="flex flex-col justify-center px-6">
            <h2 
              className="text-4xl mb-6"
              style={{
                fontFamily: typography.fonts.display,
                fontWeight: typography.weights.bold,
                color: colors.text.primary
              }}
            >
              {contacto.form.title}
            </h2>
            <p 
              className="mb-8"
              style={{
                fontFamily: typography.fonts.body,
                color: colors.text.secondary
              }}
            >
              {contacto.form.description}
            </p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <Input 
                label={contacto.form.fields.name.label} 
                placeholder={contacto.form.fields.name.placeholder} 
              />
              <Input 
                type="email"
                label={contacto.form.fields.email.label} 
                placeholder={contacto.form.fields.email.placeholder} 
              />
              <Textarea 
                label={contacto.form.fields.message.label} 
                placeholder={contacto.form.fields.message.placeholder} 
              />
              <Button type="submit" variant="primary" className="w-full mt-4 shadow-xl">
                {contacto.form.submitText}
              </Button>
            </form>
          </div>

        </div>
      </Container>
    </section>
  );
};
