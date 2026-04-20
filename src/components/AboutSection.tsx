"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Building, Users, Activity, BookOpen, Presentation } from 'lucide-react';
import AnimatedCounterCard from './AnimatedCounterCard';
import aboutData from '@/data/about.json';

const AboutSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center space-y-24 max-w-7xl mx-auto px-6"
    >
      <div className="flex flex-col items-center text-center space-y-10">
        <div className="flex items-center gap-3 text-brand-yellow/80 font-bold tracking-widest uppercase text-sm bg-brand-yellow/5 px-6 py-2 rounded-full w-fit">
          <Building size={18} />
          <span>Founded in {aboutData.founded}</span>
        </div>
        <h2 className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight">
          Pioneering the Future of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">Nanomaterials</span>
        </h2>
        <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium max-w-4xl">
          {aboutData.intro}
        </p>
      </div>

      {/* Minimal Counters Grid - No Icons */}
      <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 py-16 border-y border-slate-100">
        <AnimatedCounterCard
          icon={null}
          endValue={aboutData.researchersActive}
          label={<>Active<br />Researchers</>}
          minimal
        />
        <AnimatedCounterCard
          icon={null}
          endValue={aboutData.focusAreas.length}
          label={<>Core Focus<br />Areas</>}
          minimal
        />
        <AnimatedCounterCard
          icon={null}
          endValue={70}
          suffix="+"
          label={<>Publications</>}
          minimal
        />
        <AnimatedCounterCard
          icon={null}
          endValue={70}
          suffix="+"
          label={<>Seminars</>}
          minimal
        />
      </div>

      {/* Research Imagery Gallery */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-8">
        {[
          { src: "/about/unnamed.jpg", label: "Surface Morphology" },
          { src: "/about/unnamed (1).jpg", label: "Structural Analysis" },
          { src: "/about/unnamed (2).jpg", label: "Phase Characterization" },
          { src: "/about/unnamed.png", label: "Chemical Sensing" },
          { src: "/about/unnamed (1).png", label: "Energy Harvesting" },
          { src: "/about/unnamed (2).png", label: "Optoelectronics" },
        ].map((img, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative group bg-slate-100"
          >
            <img 
              src={img.src} 
              alt={img.label} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark/60 via-brand-blue-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
              <span className="text-white font-bold text-lg">{img.label}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default AboutSection;
