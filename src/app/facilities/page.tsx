"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { 
  Cpu, 
  Settings, 
  Microscope, 
  Zap, 
  Sun, 
  Thermometer,
  Layers,
  CheckCircle2,
  ChevronRight,
  Activity
} from 'lucide-react';
import facilitiesData from '@/data/facilities.json';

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
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 18
    }
  }
};

const iconMap: { [key: string]: React.ElementType } = {
  "Automated spray pyrolysis system": Layers,
  "Hot air oven": Thermometer,
  "Centrifuge": Settings,
  "Vacuum deposition unit": Cpu,
  "Solar simulator": Sun
};

export default function FacilitiesPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/herosection/facilities_hero.jpg"
            alt="Laboratory Facilities"
            fill
            priority
            quality={85}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-dark/80 via-brand-blue-dark/40 to-white" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-sm block">
              Advanced Infrastructure
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter">
              Laboratory <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-white to-brand-yellow bg-[length:200%_auto] animate-gradient">
                Facilities
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
              Equipped with state-of-the-art instrumentation for pioneering research in nanomaterials and functional thin films.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-4">
          <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3">
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
            Instruments & Equipment
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </span>
          <h2 className="text-4xl md:text-7xl font-black text-brand-blue-dark leading-tight tracking-tight">
            Our Research <span className="text-brand-blue-light italic">Capabilities</span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl font-medium pt-4">
            A comprehensive suite of tools optimized for synthesis, characterization, and application testing.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {facilitiesData.map((facility, idx) => {
            // Find appropriate icon based on name
            const Icon = Object.entries(iconMap).find(([key]) => 
              facility.name.includes(key)
            )?.[1] || Microscope;

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group relative bg-white p-10 rounded-[3rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_30px_60px_-12px_rgba(30,58,138,0.1)] transition-all duration-500 overflow-hidden"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue-dark/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-brand-yellow/10 transition-all duration-500" />
                
                <div className="relative z-10 space-y-8">
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark group-hover:rotate-[10deg] transition-all duration-500 shadow-sm">
                      <Icon size={32} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-black uppercase text-emerald-600 tracking-wider">
                        {facility.status}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-black text-brand-blue-dark leading-tight group-hover:text-brand-blue-light transition-colors duration-300 min-h-[3.5rem]">
                      {facility.name}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">
                      High-precision instrumentation for specialized research requirements and advanced material processing.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      Equipment 0{idx + 1}
                    </span>
                    <div className="flex items-center gap-2 text-[10px] font-black text-brand-blue-dark uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300">
                      Details
                      <ChevronRight size={12} className="text-brand-yellow" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Technical Support Banner */}
      <section className="py-24 max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-brand-blue-dark rounded-[4rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(91,136,178,0.2),transparent)]" />
          
          <div className="relative z-10 space-y-6 max-w-2xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Looking for <br />
              <span className="text-brand-yellow">Equipment Access?</span>
            </h2>
            <p className="text-white/60 text-lg font-medium">
              We facilitate collaborative research and provide technical expertise for institutional and industrial partners.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-4 bg-white text-brand-blue-dark px-10 py-5 rounded-2xl font-black hover:bg-brand-yellow transition-all shadow-2xl uppercase tracking-widest text-sm"
            >
              Inquire Now
              <Activity size={20} className="text-brand-blue-dark" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

