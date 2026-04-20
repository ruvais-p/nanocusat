"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { GraduationCap, Microscope } from 'lucide-react';
import PremiumLink from './PremiumLink';
import researchData from '@/data/researchAreas.json';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const ResearchPreviewSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      className="py-24 max-w-7xl mx-auto px-6 w-full"
    >
      {/* Centered Header Section */}
      <div className="flex flex-col items-center text-center mb-20 space-y-10">
        <div className="space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3"
          >
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
            Academic Rigor
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight"
          >
            Research <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">
              Domains
            </span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium leading-relaxed"
        >
          Exploring fundamental physics and developing innovative nanomaterial solutions for global challenges.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {researchData.slice(0, 4).map((item, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ scale: 1.02, x: 10 }}
            className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.08)] transition-all duration-500 overflow-hidden flex gap-8 items-start"
          >
            {/* Index Display */}
            <div className="flex flex-col items-center gap-4">
              <span className="text-4xl font-black text-brand-yellow/10 group-hover:text-brand-yellow/40 transition-colors duration-500">
                {(idx + 1).toString().padStart(2, '0')}
              </span>
              <div className="w-px h-24 bg-gradient-to-b from-brand-yellow/20 to-transparent self-center" />
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-black text-brand-blue-dark group-hover:text-brand-blue-light transition-colors duration-300 leading-tight">
                {item.title}
              </h3>
              <p className="text-lg text-slate-500 font-medium leading-relaxed group-hover:text-slate-600 transition-colors">
                {item.description}
              </p>
              
              <div className="pt-4 flex items-center gap-2 text-brand-yellow font-black text-xs tracking-widest opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                READ RESEARCH DETAILS
                <div className="w-6 h-[1px] bg-brand-yellow" />
              </div>
            </div>

            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-[5rem] -z-10 group-hover:bg-brand-yellow/5 transition-colors duration-500" />
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-20 text-center">
        <PremiumLink
          href="/research"
          showChevron={false}
          className="inline-flex items-center gap-4 bg-brand-blue-dark text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue-dark/20"
        >
          Explore All Publications
          <GraduationCap size={20} className="text-brand-yellow" />
        </PremiumLink>
      </div>
    </motion.section>
  );
};

export default ResearchPreviewSection;
