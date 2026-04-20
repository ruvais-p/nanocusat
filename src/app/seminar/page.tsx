"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import seminarData from '@/data/seminar.json';
import Image from 'next/image';
import { 
  Presentation, 
  Calendar, 
  MapPin, 
  Users, 
  ArrowUpRight, 
  Clock,
  Mic2,
  Award,
  ChevronRight,
  User
} from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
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

export default function SeminarPage() {
  const seminars = Array.isArray(seminarData) ? seminarData : (seminarData as any).seminars || [];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/herosection/seminar_hero.jpg"
            alt="Scientific Seminars"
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
              Knowledge Exchange
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter">
              Seminars <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-white to-brand-yellow bg-[length:200%_auto] animate-gradient">
                & Presentations
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
              Sharing our discoveries and insights with the global scientific community through prestigious conferences and symposia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20 space-y-4">
          <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3">
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
            Conferences & Symposia
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-brand-blue-dark leading-tight tracking-tight">
            Our Research <span className="text-brand-blue-light italic">Dialogue</span>
          </h2>
        </div>

        {seminars.length > 0 ? (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {seminars.map((seminar: any, idx: number) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative flex flex-col p-8 md:p-10 bg-white rounded-[3rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-12px_rgba(30,58,138,0.12)] transition-all duration-300 overflow-hidden"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue-dark/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-brand-yellow/10 transition-all duration-500" />

                <div className="relative z-10 flex flex-col h-full space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark transition-colors duration-500">
                      <Mic2 size={24} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                    </div>
                    <div className="text-right">
                      <span className="text-brand-blue-dark font-black text-lg tracking-tighter leading-none block">{seminar.date}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 block">Conference Talk</span>
                    </div>
                  </div>

                  <div className="space-y-4 flex-grow">
                    <h3 className="text-xl md:text-2xl font-black text-brand-blue-dark group-hover:text-brand-blue-light transition-colors leading-tight line-clamp-3">
                      {seminar.title}
                    </h3>

                    <div className="space-y-4 pt-4 border-t border-slate-50">
                      <div className="flex items-start gap-3">
                        <User size={16} className="text-brand-yellow shrink-0 mt-1" />
                        <p className="text-slate-600 text-sm font-bold leading-snug">
                          {Array.isArray(seminar.authors) ? seminar.authors.join(', ') : seminar.authors}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-start gap-3">
                          <Award size={16} className="text-brand-blue-light shrink-0 mt-0.5" />
                          <p className="text-slate-800 text-sm font-black uppercase tracking-wide leading-tight">{seminar.event}</p>
                        </div>
                        <div className="flex items-center gap-2 pl-7 text-slate-400 text-xs font-medium italic">
                          <span>{seminar.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-6 flex justify-end">
                    <div className="flex items-center gap-2 text-[10px] font-black text-brand-blue-dark uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                      View details
                      <ChevronRight size={12} className="text-brand-yellow" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-50 p-16 rounded-[4rem] border border-slate-100 flex flex-col items-center justify-center text-center max-w-2xl mx-auto"
          >
            <div className="p-8 bg-white rounded-[2.5rem] text-slate-200 mb-8 shadow-sm">
              <Presentation size={64} className="text-brand-blue-light" />
            </div>
            <h3 className="text-3xl font-black text-brand-blue-dark mb-4">No Presentations Recorded</h3>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              Our research group is active in global scientific discourse. Check back soon for updates on our upcoming seminars and conference contributions.
            </p>
          </motion.div>
        )}
      </section>

      {/* Collaboration Banner */}
      <section className="py-24 max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-brand-blue-dark rounded-[4rem] p-12 md:p-24 relative overflow-hidden text-center space-y-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(240,214,55,0.1),transparent)]" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Interested in inviting us to <br />
              <span className="text-brand-yellow">present our work?</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-medium">
              We welcome opportunities to share our research and engage in meaningful discussions with academic and industrial communities worldwide.
            </p>
            <div className="pt-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-4 bg-white text-brand-blue-dark px-10 py-5 rounded-2xl font-black hover:bg-brand-yellow transition-all shadow-2xl uppercase tracking-widest text-sm"
              >
                Inquire for Speaking Engagements
                <ChevronRight size={20} className="text-brand-blue-dark" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

