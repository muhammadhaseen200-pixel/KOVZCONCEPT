import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tone?: 'light' | 'dark' | 'inherit';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 'md',
  tone = 'inherit',
}) => {
  const sizeClasses = {
    sm: 'text-base md:text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-3xl md:text-5xl',
    xl: 'text-4xl sm:text-5xl md:text-7xl',
  }[size];

  const toneClasses = {
    light: 'text-[#F4EFE7]',
    dark: 'text-[#211813]',
    inherit: 'text-current',
  }[tone];

  return (
    <span
      className={`inline-flex items-baseline gap-2 whitespace-nowrap shrink-0 font-display font-medium tracking-[0.14em] uppercase ${sizeClasses} ${toneClasses} ${className}`}
    >
      <span>KOVZ</span>
      <span className="font-sans text-[0.52em] font-medium tracking-[0.22em] opacity-80">
        (CONCEPT)
      </span>
    </span>
  );
};
