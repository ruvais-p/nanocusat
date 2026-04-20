"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import PremiumLink from './PremiumLink';
import publicationsFile from '@/data/publications.json';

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
  hidden: { opacity: 0, y: 20 },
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

const PublicationsPreviewSection = () => {
  const pubData = publicationsFile.publications || [];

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
            Global Outreach
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight"
          >
            Scientific <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">
              Publications
            </span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium leading-relaxed"
        >
          Contributing to the global body of knowledge through high-impact research papers and conference findings.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {(pubData as any[]).slice(0, 4).map((pub: any, idx: number) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col justify-between h-full"
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-brand-blue-dark text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                    {pub.year}
                  </span>
                  <span className="bg-slate-50 text-slate-500 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-slate-100 italic">
                    {pub.journal || pub.event}
                  </span>
                </div>
                <BookOpen size={20} className="text-brand-yellow opacity-40 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-black text-brand-blue-dark leading-tight group-hover:text-brand-blue-light transition-colors duration-300 line-clamp-3">
                  {pub.title}
                </h3>
              </div>

              <div className="pt-2">
                <p className="text-sm font-medium text-slate-400 group-hover:text-slate-600 transition-colors leading-relaxed">
                  <span className="font-bold text-brand-blue-dark/40 group-hover:text-brand-blue-dark/60 transition-colors">By: </span>
                  {pub.authors}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={14} />
                <span className="text-[10px] font-bold uppercase tracking-wider truncate max-w-[200px]">
                  {pub.location || "International Research"}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-20 text-center">
        <PremiumLink
          href="/publications"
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

export default PublicationsPreviewSection;
