"use client";

import React from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedCounterCardProps {
  icon: React.ReactNode;
  endValue: number;
  suffix?: string;
  label: React.ReactNode;
  iconBg?: string;
  iconColor?: string;
  minimal?: boolean;
}

const AnimatedCounterCard = ({ icon, endValue, suffix = "", label, iconBg, iconColor, minimal }: AnimatedCounterCardProps) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  React.useEffect(() => {
    if (!isInView) return;
    
    let startTimestamp: number;
    const duration = 2000;
    
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOutExpo * endValue));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(endValue);
      }
    };
    
    setCount(0);
    window.requestAnimationFrame(step);
  }, [isInView, endValue]);

  if (minimal) {
    return (
      <div ref={ref} className="flex flex-col items-center gap-4 text-center">
        <div className="text-brand-blue-light">
          {icon}
        </div>
        <div className="space-y-1">
          <div className="text-5xl md:text-6xl font-black text-brand-blue-dark">{count}{suffix}</div>
          <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">{label}</div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={ref}
      className="bg-background/50 p-6 md:p-8 rounded-3xl border border-slate-100 hover:border-blue-600/50 shadow-sm flex items-center gap-5 hover:shadow-lg transition-all duration-300 translate-y-0 hover:-translate-y-1 w-full max-w-sm cursor-default"
    >
      <div className={`p-4 md:p-5 ${iconBg} ${iconColor} rounded-2xl flex-shrink-0`}>
        {icon}
      </div>
      <div className="text-left">
        <div className="text-4xl md:text-5xl font-black text-brand-blue-dark">{count}{suffix}</div>
        <div className="text-sm md:text-base font-bold text-slate-500 uppercase tracking-widest mt-1">{label}</div>
      </div>
    </div>
  );
};

export default AnimatedCounterCard;
