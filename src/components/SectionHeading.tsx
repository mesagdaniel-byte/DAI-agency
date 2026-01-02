import React from 'react';

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  align?: 'left' | 'center';
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ subtitle, title, align = 'left' }) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <span className="text-dai-blue text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
        {subtitle}
      </span>
      <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
        {title}
      </h2>
      <div className={`h-1 w-20 bg-dai-blue mt-6 ${align === 'center' ? 'mx-auto' : ''}`} />
    </div>
  );
};

export default SectionHeading;