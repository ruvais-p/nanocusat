"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import publicationsData from '@/data/publications.json';
import talksData from '@/data/invitedTalks.json';
import { 
  BookOpen, 
  Mic2, 
  ExternalLink, 
  Calendar, 
  Award,
  ChevronRight,
  FileText,
  Quote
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

export default function PublicationsPage() {
  const publications = (publicationsData as any)?.publications || [];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/herosection/publication_hero.jpg"
            alt="Scientific Publications"
            className="w-full h-full object-cover"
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
              Intellectual Impact
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter">
              Publications <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-white to-brand-yellow bg-[length:200%_auto] animate-gradient">
                & Talks
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
              Contributing to global scientific knowledge through high-impact research and scholarly dialogue.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3">
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
            Scholarly Works
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-brand-blue-dark leading-tight tracking-tight">
            Research <span className="text-brand-blue-light italic">Publications</span>
          </h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6 max-w-5xl mx-auto"
        >
          {publications.map((pub: any, idx: number) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ x: 10 }}
              className="group relative bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-12px_rgba(30,58,138,0.08)] transition-all duration-300"
            >
              <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                <div className="shrink-0 flex flex-col items-center space-y-2">
                  <div className="w-16 h-16 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark transition-colors duration-500">
                    <FileText size={28} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                  </div>
                  <span className="text-brand-blue-dark font-black text-xl tracking-tighter">{pub.year}</span>
                </div>

                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-brand-yellow font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-full text-brand-blue-dark">
                      {pub.journal || "Journal Paper"}
                    </span>
                    <div className="h-1 w-1 rounded-full bg-slate-300" />
                    <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                      Peer Reviewed
                    </span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-black text-brand-blue-dark group-hover:text-brand-blue-light transition-colors leading-tight">
                    {pub.title}
                  </h3>
                  
                  <div className="flex items-center gap-3 text-slate-500 font-medium italic text-base">
                    <Quote size={14} className="text-brand-yellow shrink-0" />
                    <p className="line-clamp-2">{pub.authors}</p>
                  </div>

                  <div className="pt-4 flex items-center gap-4">
                    <button className="flex items-center gap-2 text-[10px] font-black text-brand-blue-dark uppercase tracking-widest hover:text-brand-yellow transition-colors">
                      View Publication
                      <ExternalLink size={12} className="text-brand-yellow" />
                    </button>
                    {pub.doi && (
                      <span className="text-slate-300 text-[10px] font-medium">DOI: {pub.doi}</span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Background accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/5 rounded-full -mr-16 -mt-16 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Invited Talks Section */}
      {talksData.length > 0 && (
        <section className="py-24 bg-slate-50/50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-16 space-y-4">
              <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3">
                <div className="w-8 h-[2px] bg-brand-yellow/30" />
                Global Engagement
                <div className="w-8 h-[2px] bg-brand-yellow/30" />
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-brand-blue-dark leading-tight tracking-tight">
                Invited <span className="text-brand-blue-light italic">Talks</span>
              </h2>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
            >
              {talksData.map((talk: any, idx: number) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group relative bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-12px_rgba(30,58,138,0.1)] transition-all duration-300"
                >
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark transition-colors duration-500">
                        <Mic2 size={24} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                      </div>
                      <div className="text-right">
                        <p className="text-brand-blue-dark font-black tracking-tighter leading-none">{talk.date}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Invited Speaker</p>
                      </div>
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-black text-brand-blue-dark group-hover:text-brand-blue-light transition-colors leading-tight">
                      {talk.title}
                    </h3>
                    
                    <div className="space-y-3 pt-4 border-t border-slate-50">
                      <div className="flex items-start gap-3">
                        <Award size={16} className="text-brand-yellow shrink-0 mt-0.5" />
                        <p className="text-slate-600 font-bold text-sm uppercase tracking-wider leading-snug">{talk.event}</p>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-xs font-medium italic">
                        <Calendar size={14} />
                        <span>{talk.location}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Lab Impact Banner */}
      <section className="py-24 max-w-7xl mx-auto px-6 mb-16">
        <div className="bg-brand-blue-dark rounded-[4rem] p-12 md:p-20 relative overflow-hidden text-center space-y-8">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark via-transparent to-brand-blue-dark" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Ready to collaborate on our <br />
              <span className="text-brand-yellow">next breakthrough?</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-base md:text-lg">
              Our research is driven by collaboration. We welcome inquiries from potential partners, students, and researchers.
            </p>
            <div className="pt-4">
              <a
                href="/contact"
                className="inline-flex items-center gap-4 bg-white text-brand-blue-dark px-10 py-5 rounded-2xl font-black hover:bg-brand-yellow transition-all shadow-2xl uppercase tracking-widest text-sm"
              >
                Get In Touch
                <ChevronRight size={20} className="text-brand-blue-dark" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

