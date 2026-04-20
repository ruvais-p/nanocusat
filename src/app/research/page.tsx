"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import researchData from '@/data/researchAreas.json';
import {
  Atom,
  Droplets,
  Zap,
  Activity,
  Lightbulb,
  Monitor,
  Magnet,
  Hexagon,
  Microscope,
  Cpu,
  Layers,
  ChevronRight
} from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  "Nanostructured Materials": Atom,
  "Materials for Photocatalytic Water Purification": Droplets,
  "Fuel Cell Application": Zap,
  "Sensing": Activity,
  "Nanophosphors and Bio-photonic Materials": Lightbulb,
  "Transparent Conducting Oxides (TCOs) and Thin Films": Monitor,
  "Metal Oxide Magnetic Nanoparticles": Magnet,
  "Structural Studies of Materials": Hexagon
};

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
      damping: 18
    }
  }
};

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/herosection/research_hero.jpg"
            alt="Research Laboratory"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-dark/70 via-brand-blue-dark/40 to-white" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-sm block">
              Discovering the Future
            </span>
            <h1 className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter">
              Research <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-white to-brand-yellow bg-[length:200%_auto] animate-gradient">
                Specializations
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
              We focus on the synthesis, characterization, and application of functional nanomaterials for energy, environment, and healthcare.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Research Content */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-10">
          <div className="space-y-4">
            <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3">
              <div className="w-8 h-[2px] bg-brand-yellow/30" />
              Strategic Focus
              <div className="w-8 h-[2px] bg-brand-yellow/30" />
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-brand-blue-dark leading-tight tracking-tight">
              Our Research <span className="text-brand-blue-light italic">Domains</span>
            </h2>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl font-medium leading-relaxed">
            Our lab pushes the boundaries of materials science through these key focus areas, bridging the gap between fundamental physics and real-world applications.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {researchData.map((item, idx) => {
            const Icon = iconMap[item.title] || Hexagon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative bg-white p-10 md:p-14 rounded-[3.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-12px_rgba(30,58,138,0.1)] transition-all duration-500 overflow-hidden"
              >
                {/* Visual Flair */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-brand-yellow/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-brand-yellow/10 transition-colors" />

                <div className="relative z-10 space-y-8">
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark group-hover:rotate-[10deg] transition-all duration-500 shadow-sm">
                      <Icon size={32} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div className="bg-slate-50 px-3 py-1 rounded-lg text-[10px] font-black uppercase text-slate-400 group-hover:text-brand-yellow transition-colors">
                      Area 0{idx + 1}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl font-black text-brand-blue-dark leading-tight group-hover:text-brand-blue-light transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex gap-2">
                      <span className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-brand-yellow transition-colors" />
                      <span className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-brand-yellow transition-colors delay-75" />
                    </div>
                    <div className="flex items-center gap-2 text-[10px] font-black text-brand-blue-dark uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      Active research
                      <ChevronRight size={12} className="text-brand-yellow" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Lab Impact Banner */}
      <section className="py-24 max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-brand-blue-dark rounded-[4rem] p-12 md:p-24 relative overflow-hidden text-center space-y-8">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark via-transparent to-brand-blue-dark" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Want to collaborate on <br />
              <span className="text-brand-yellow">one of these areas?</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              We are always looking for passionate researchers and institutional partners to accelerate our discovery in functional nanomaterials.
            </p>
            <div className="pt-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-4 bg-white text-brand-blue-dark px-10 py-5 rounded-2xl font-bold hover:bg-brand-yellow transition-all shadow-2xl"
              >
                Inquire About Opportunities
                <Activity size={20} className="text-brand-blue-dark" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
