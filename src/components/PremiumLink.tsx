import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface PremiumLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  showChevron?: boolean;
}

const PremiumLink = ({ href, children, className, showChevron = true }: PremiumLinkProps) => {
  const defaultClasses = "group relative inline-flex items-center gap-2 px-8 py-4 bg-brand-blue-light text-white font-bold rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden";
  
  return (
    <Link 
      href={href} 
      className={className || defaultClasses}
    >
      {!className && (
        <div className="absolute inset-0 bg-brand-yellow translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      )}
      <span className="relative z-10 flex items-center gap-2 group-hover:text-brand-blue-dark transition-colors">
        {children}
        {showChevron && (
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        )}
      </span>
    </Link>
  );
};

export default PremiumLink;
