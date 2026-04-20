"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FlaskConical,
  Users,
  Microscope,
  FolderKanban,
  BookOpen,
  Cpu,
  MapPin,
  Menu,
  X,
  Presentation
} from 'lucide-react';

const tabs = [
  { id: 'about', href: '/', label: 'About', icon: <FlaskConical size={18} /> },
  { id: 'team', href: '/team', label: 'Team', icon: <Users size={18} /> },
  { id: 'research', href: '/research', label: 'Research', icon: <Microscope size={18} /> },
  { id: 'projects', href: '/projects', label: 'Projects', icon: <FolderKanban size={18} /> },
  { id: 'publications', href: '/publications', label: 'Publications', icon: <BookOpen size={18} /> },
  { id: 'facilities', href: '/facilities', label: 'Facilities', icon: <Cpu size={18} /> },
  { id: 'seminars', href: '/seminar', label: 'Seminars', icon: <Presentation size={18} /> },
  { id: 'contact', href: '/contact', label: 'Contact', icon: <MapPin size={18} /> }
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Initial check on mount and on pathname change
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent py-6">
      <div className="w-full px-8 md:px-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 z-10 group">
            <div className="relative w-16 h-16 md:w-20 md:h-20 overflow-hidden transition-all group-hover:scale-105">
              <img 
                src="/cusat_logo.png" 
                alt="CUSAT Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className={`text-2xl md:text-3xl font-black tracking-tight transition-colors ${isScrolled ? 'text-brand-blue-dark' : 'text-white'}`}>
              Nano<span className="text-brand-blue-light">CUSAT</span>
            </span>
          </Link>

          <div className="hidden lg:flex flex-1 justify-end items-center md:pr-4">
            <nav className={`flex items-center gap-1 p-1.5 rounded-full transition-all border ${isScrolled
              ? 'bg-white/40 backdrop-blur-md border-brand-blue-light/40 shadow-sm'
              : 'bg-white/10 backdrop-blur-md border border-white/20 shadow-lg'
              }`}>
              {tabs.map((tab) => {
                const isActive = pathname === tab.href;
                return (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${isActive
                      ? (isScrolled ? 'bg-brand-yellow text-brand-blue-dark shadow-md' : 'bg-brand-yellow text-brand-blue-dark shadow-lg')
                      : (isScrolled ? 'text-brand-blue-dark/70 hover:bg-white/60 hover:text-brand-blue-light' : 'text-slate-200 hover:bg-white/20 hover:text-white')
                      }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <button
            className={`lg:hidden p-2 rounded-md transition-colors ${isScrolled ? 'text-brand-blue-dark' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`lg:hidden absolute top-full left-0 right-0 border-b shadow-xl py-2 px-4 flex flex-col gap-1 max-h-[calc(100vh-80px)] overflow-y-auto ${isScrolled
          ? 'bg-background/95 backdrop-blur-md border-brand-blue-light/20'
          : 'bg-brand-blue-dark/95 backdrop-blur-lg border-white/10'
          }`}>
          {tabs.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-3 transition-colors ${isActive
                  ? 'bg-brand-yellow text-brand-blue-dark shadow-sm'
                  : (isScrolled ? 'text-brand-blue-dark/70 hover:bg-black/5' : 'text-white/70 hover:bg-white/10')
                  }`}
              >
                {tab.icon}
                {tab.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
