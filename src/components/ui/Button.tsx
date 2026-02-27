import React from 'react';
import { themeConfig } from '@/config';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  customBgColor?: string;
  customTextColor?: string;
  className?: string;
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', size = 'md', customBgColor, customTextColor, className = '', ...props }, ref) => {
    const { colors, spacing, typography, borderRadius, animations } = themeConfig;

    let bgColor: string = 'transparent';
    let textColor: string = colors.text.primary;
    let border: string = 'none';

    if (variant === 'primary') {
      bgColor = colors.primary.main;
      textColor = colors.text.light;
    } else if (variant === 'secondary') {
      bgColor = colors.secondary.main;
      textColor = colors.text.primary;
    } else if (variant === 'outline') {
      border = `2px solid ${colors.primary.main}`;
      textColor = colors.primary.main;
    }

    if (customBgColor) bgColor = customBgColor;
    if (customTextColor) textColor = customTextColor;

    const baseStyles: React.CSSProperties = {
      backgroundColor: bgColor,
      color: textColor,
      border,
      padding: size === 'sm' ? `${spacing.xs} ${spacing.sm}` : size === 'lg' ? `${spacing.md} ${spacing.xl}` : `${spacing.sm} ${spacing.lg}`,
      fontSize: typography.sizes[size === 'md' ? 'base' : size],
      fontFamily: typography.fonts.ui,
      fontWeight: typography.weights.bold,
      borderRadius: borderRadius.full,
      transition: `all ${animations.durations.normal} ${animations.easings.easeInOut}`,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
    };

    return (
      <button ref={ref} style={baseStyles} className={`hover:opacity-90 active:scale-95 ${className}`} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
