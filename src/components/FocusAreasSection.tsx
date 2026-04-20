"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import aboutData from '@/data/about.json';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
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

const FocusAreasSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      className="py-24 max-w-7xl mx-auto px-6 w-full"
    >
      <div className="flex flex-col items-center text-center mb-24 space-y-10">
        <div className="space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3"
          >
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
            Research Excellence
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight"
          >
            Our Core <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">
              Focus Areas
            </span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium leading-relaxed"
        >
          Pushing the boundaries of nanomaterials science through rigorous experimentation and theoretical analysis.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        {aboutData.focusAreas.map((area, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.1)] transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[220px]"
          >
            {/* Background Number Decal */}
            <span className="absolute -right-4 -bottom-6 text-[10rem] font-black text-slate-50 opacity-[0.03] group-hover:opacity-[0.06] group-hover:scale-110 transition-all duration-700 select-none">
              {(index + 1).toString().padStart(2, '0')}
            </span>

            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-yellow/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <span className="w-10 h-10 rounded-xl bg-brand-blue-dark text-white flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </span>
                <div className="h-[1px] flex-grow bg-slate-100 group-hover:bg-brand-yellow/30 transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-brand-blue-dark leading-tight group-hover:text-brand-blue-light transition-colors duration-300">
                {area}
              </h3>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default FocusAreasSection;
