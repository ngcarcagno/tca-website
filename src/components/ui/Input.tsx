import React from 'react';
import { themeConfig } from '@/config';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  className?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    const { colors, typography, borderRadius, spacing } = themeConfig;

    return (
      <div className={`w-full ${className}`}>
        <label 
          htmlFor={props.id} 
          className="block mb-2"
          style={{
            fontFamily: typography.fonts.ui,
            fontSize: typography.sizes.sm,
            fontWeight: typography.weights.bold,
            color: colors.text.primary
          }}
        >
          {label}
        </label>
        <input
          ref={ref}
          className="w-full focus:outline-none transition-all placeholder:text-slate-400"
          style={{
            padding: `${spacing.sm} ${spacing.md}`,
            borderRadius: borderRadius.md,
            backgroundColor: colors.text.light,
            border: `1px solid ${error ? '#ef4444' : colors.border.light}`,
            fontFamily: typography.fonts.body,
            fontSize: typography.sizes.base,
            color: colors.text.primary,
          }}
          {...props}
        />
        {error && (
          <p style={{ color: '#ef4444', fontSize: typography.sizes.xs, marginTop: spacing.xs, fontFamily: typography.fonts.ui }}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
