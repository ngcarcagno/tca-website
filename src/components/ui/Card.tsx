import React from 'react';
import { themeConfig } from '@/config';

interface CardProps {
  children: React.ReactNode;
  variant?: 'solid' | 'glass';
  customBgColor?: string;
  className?: string;
  onClick?: () => void;
  hoverEffect?: boolean;
}

export const Card = ({ children, variant = 'solid', customBgColor, className = '', hoverEffect = false, onClick }: CardProps) => {
  const { colors, borderRadius, shadows, animations } = themeConfig;

  let bg = customBgColor || colors.background.light;
  let border = 'none';
  let backdropFilter = 'none';

  if (variant === 'glass') {
    bg = 'rgba(255, 255, 255, 0.7)';
    backdropFilter = 'blur(12px)';
    border = `1px solid rgba(255, 255, 255, 0.3)`;
  }

  const baseStyles: React.CSSProperties = {
    backgroundColor: bg,
    border,
    backdropFilter,
    WebkitBackdropFilter: backdropFilter,
    borderRadius: borderRadius.lg, // Standard for cards in this design
    boxShadow: variant === 'glass' ? shadows.xl : shadows.soft,
    transition: `all ${animations.durations.normal} ${animations.easings.easeOut}`,
    cursor: onClick ? 'pointer' : 'default',
  };

  const hoverClasses = hoverEffect ? 'hover:scale-105 hover:-translate-y-1' : '';

  return (
    <div 
      style={baseStyles} 
      className={`${hoverClasses} overflow-hidden ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
