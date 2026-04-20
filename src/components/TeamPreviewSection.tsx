"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import PremiumLink from './PremiumLink';
import peopleData from '@/data/people.json';

const TeamPreviewSection = () => {
  const teamData = [
    { name: peopleData.head.name, role: "Principal Investigator", topic: peopleData.head.role, image: '/prof.jpg' },
    ...((peopleData.scholars || []).map((s: any) => ({ ...s, role: "Research Scholar" })))
  ];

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
            Our Researchers
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight"
          >
            Meet the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">
              Brilliant Minds
            </span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium leading-relaxed"
        >
          Dedicated scientists pushing the boundaries of nanomaterials research at CUSAT.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {teamData.slice(0, 4).map((member: any, idx: number) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
            whileHover={{ y: -12 }}
            className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(10,45,85,0.15)] transition-all duration-500 border border-slate-100 flex flex-col h-full"
          >
            {/* Larger Image Container */}
            <div className="aspect-[4/5] overflow-hidden relative">
              {member.image ? (
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              ) : (
                <div className="w-full h-full bg-slate-50 flex items-center justify-center">
                  <Users size={64} className="text-slate-200" />
                </div>
              )}
              {/* Role Badge Overlay */}
              <div className="absolute top-6 left-6">
                <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-brand-blue-dark shadow-sm">
                  {member.role}
                </span>
              </div>
            </div>

            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-black text-brand-blue-dark mb-2 group-hover:text-brand-blue-light transition-colors leading-tight">
                {member.name}
              </h3>
              <p className="text-sm text-slate-500 font-medium line-clamp-3 leading-relaxed">
                {member.topic}
              </p>
            </div>
            
            {/* Visual Footer/Accent */}
            <div className="mt-auto h-2 bg-brand-yellow/10" />
          </motion.div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <PremiumLink 
          href="/team"
          showChevron={false}
          className="inline-flex items-center gap-4 bg-brand-blue-dark text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue-dark/20"
        >
          Explore Full Team
          <Users size={20} className="text-brand-yellow" />
        </PremiumLink>
      </div>
    </motion.section>
  );
};

export default TeamPreviewSection;
