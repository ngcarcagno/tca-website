import React from 'react';
import { themeConfig } from '@/config';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: React.ElementType;
}

export const Container = ({ children, className = '', id, as: Component = 'div' }: ContainerProps) => {
  return (
    <Component id={id} className={`max-w-7xl mx-auto px-6 w-full ${className}`}>
      {children}
    </Component>
  );
};
