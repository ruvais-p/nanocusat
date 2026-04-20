"use client";

import { motion, Variants } from 'framer-motion';
import peopleData from '@/data/people.json';
import { Mail, ShieldCheck, GraduationCap, Award, BookOpen, MapPin, Users } from 'lucide-react';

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

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/herosection/team_hero.jpg" 
            alt="Research Team" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-dark/60 via-brand-blue-dark/40 to-white" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-brand-yellow font-bold tracking-[0.3em] uppercase text-sm block">
              The Minds Behind the Science
            </span>
            <h1 className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter">
              Meet Our <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-white to-brand-yellow bg-[length:200%_auto] animate-gradient">
                Experts
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
              A multidisciplinary group of scholars and researchers dedicated to advancing the frontiers of nanoscience and nanotechnology.
            </p>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-12 md:gap-24 opacity-0 animate-fade-in animation-delay-500">
           <div className="text-center">
             <div className="text-brand-yellow text-4xl font-black">{peopleData.scholars.length}</div>
             <div className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Scholars</div>
           </div>
           <div className="text-center">
             <div className="text-brand-yellow text-4xl font-black">{peopleData.phd_alumni.length}</div>
             <div className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Ph.D. Alumni</div>
           </div>
           <div className="text-center">
             <div className="text-brand-yellow text-4xl font-black">{peopleData.mphil_guided.length}</div>
             <div className="text-white/60 text-[10px] font-bold uppercase tracking-widest">M.Phil Guided</div>
           </div>
        </div>
      </section>

      {/* PI Section */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20 space-y-6">
          <div className="space-y-4">
            <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3">
              <div className="w-8 h-[2px] bg-brand-yellow/30" />
              Leadership
              <div className="w-8 h-[2px] bg-brand-yellow/30" />
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-brand-blue-dark tracking-tight">
              Principal <span className="text-brand-blue-light italic">Investigator</span>
            </h2>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative group bg-slate-50 rounded-[4rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-16 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-yellow/5 rounded-full blur-[100px]" />
          
          <div className="relative z-10 flex-shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-brand-blue-dark rounded-[3rem] rotate-6 transform transition-transform group-hover:rotate-12 duration-500" />
              <img
                src="/prof.jpg"
                alt={peopleData.head.name}
                className="relative w-64 h-80 md:w-80 md:h-[450px] object-cover rounded-[3rem] border-4 border-white shadow-2xl z-10 transition-all duration-700 group-hover:scale-[1.05] group-hover:-rotate-3"
              />
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left space-y-8 max-w-2xl">
            <div className="space-y-3">
              <span className="bg-brand-blue-dark text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                {peopleData.head.role}
              </span>
              <h3 className="text-5xl md:text-6xl font-black text-brand-blue-dark leading-tight">
                {peopleData.head.name}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-8 w-full max-w-md pb-8 border-b border-slate-200">
               <div className="space-y-1">
                 <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Expertise</div>
                 <div className="text-brand-blue-dark font-bold text-lg">Nanoscience</div>
               </div>
               <div className="space-y-1">
                 <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Experience</div>
                 <div className="text-brand-blue-dark font-bold text-lg">25+ Years</div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <a 
                href={`mailto:${peopleData.head.email}`}
                className="inline-flex items-center gap-4 bg-brand-blue-dark text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue-dark/20 group"
              >
                <Mail size={20} className="text-brand-yellow group-hover:rotate-12 transition-transform" />
                Contact {peopleData.head.name.split(' ').slice(-1)[0]}
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Researchers Section */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-20 space-y-6">
            <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm block">Active Researchers</span>
            <h2 className="text-5xl md:text-6xl font-black text-brand-blue-dark">Current <span className="text-brand-blue-light">Scholars</span></h2>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 xl:grid-cols-2 gap-10"
          >
            {peopleData.scholars.map((scholar, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col sm:flex-row items-center sm:items-start gap-10 group"
              >
                <div className="flex-shrink-0 relative">
                  <div className="absolute inset-0 bg-brand-yellow/10 rounded-[2.5rem] rotate-3 group-hover:rotate-6 transition-transform duration-500 -z-0" />
                  {scholar.image ? (
                    <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-[2.5rem] p-1 border-2 border-white shadow-xl overflow-hidden z-10 bg-white">
                      <img 
                        src={scholar.image} 
                        alt={scholar.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                    </div>
                  ) : (
                    <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-[2.5rem] bg-slate-50 flex items-center justify-center text-slate-300 z-10 border-2 border-white shadow-xl">
                      <Users size={80} />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 flex flex-col justify-between py-2 text-center sm:text-left h-full">
                  <div className="space-y-4">
                    <div className="space-y-2">
                       <span className="bg-brand-blue-dark text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                        Researcher
                      </span>
                      <h4 className="text-3xl font-black text-brand-blue-dark tracking-tight leading-tight group-hover:text-brand-blue-light transition-colors">
                        {scholar.name}
                      </h4>
                    </div>
                    
                    <div className="space-y-1">
                      <div className="text-[10px] font-black text-brand-yellow uppercase tracking-widest">Research Focus</div>
                      <p className="text-sm font-medium text-slate-500 italic leading-relaxed line-clamp-3">
                        "{scholar.topic}"
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-center sm:justify-start gap-4 text-slate-400">
                    <div className="w-8 h-[1px] bg-slate-200 group-hover:w-12 group-hover:bg-brand-yellow transition-all" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300 group-hover:text-brand-blue-dark transition-colors">Lab Verified Member</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Alumni Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20 space-y-6">
          <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm block">Our Legacy</span>
          <h2 className="text-5xl md:text-6xl font-black text-brand-blue-dark">Ph.D. <span className="text-brand-blue-light underline decoration-brand-yellow/30 underline-offset-8">Alumni</span></h2>
        </div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {peopleData.phd_alumni.map((alumnus, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col sm:flex-row gap-10 items-center sm:items-start group"
            >
              <div className="flex-shrink-0 relative">
                <div className="absolute inset-0 bg-slate-50 rounded-3xl -rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-inner" />
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-3xl overflow-hidden bg-white border-2 border-white shadow-xl z-10 group-hover:border-brand-yellow/30 transition-colors">
                  {alumnus.image ? (
                    <img src={alumnus.image} alt={alumnus.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-200">
                      <Users size={48} />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex-1 space-y-4 text-center sm:text-left">
                <div className="space-y-2">
                  <h4 className="text-2xl font-black text-brand-blue-dark group-hover:text-brand-blue-light transition-colors leading-tight">{alumnus.name}</h4>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-brand-yellow font-black text-[10px] tracking-widest uppercase">
                    <GraduationCap size={14} />
                    Awarded Ph.D.
                  </div>
                </div>
                
                <div className="relative">
                  <p className="text-sm font-medium text-slate-500 italic leading-relaxed line-clamp-4 pl-4 border-l-2 border-brand-yellow/20">
                    "{alumnus.thesis}"
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-center sm:justify-start gap-3">
                   <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-brand-yellow transition-colors" />
                   <div className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">Doctoral Alumni</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Guided Students Horizontal Scroll or Simple Grid */}
      <section className="py-24 bg-brand-blue-dark text-white rounded-[4rem] mx-6 mb-24 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-[80px]" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center gap-3">
                Academic Excellence
                <div className="w-8 h-[2px] bg-brand-yellow/30" />
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none">M.Phil Guided <br /> <span className="text-brand-yellow">Scholars</span></h2>
            </div>
            <div className="text-white/40 font-bold uppercase tracking-[0.3em] text-[10px]">Over {peopleData.mphil_guided.length} Graduates</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {peopleData.mphil_guided.map((student, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all group"
              >
                <div className="space-y-2">
                   <div className="text-brand-yellow font-black text-[10px] tracking-widest uppercase mb-2">Graduated</div>
                   <h4 className="text-lg font-bold group-hover:text-brand-yellow transition-colors">{student.name}</h4>
                   <p className="text-white/40 text-[10px] font-medium leading-relaxed italic line-clamp-2">{student.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Postdoctoral Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 mb-32">
        <div className="flex flex-col items-center text-center mb-20 space-y-6">
          <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm block">Advanced Mentorship</span>
          <h2 className="text-5xl md:text-6xl font-black text-brand-blue-dark italic">Postdoctoral <span className="text-brand-blue-light not-italic">Mentorship</span></h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {peopleData.postdoctoral_mentoring.map((postdoc, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group flex flex-col items-center text-center space-y-6"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-[2rem] bg-slate-50 flex items-center justify-center text-brand-blue-dark shadow-xl border border-slate-100 group-hover:bg-brand-blue-dark group-hover:text-white transition-all duration-500 group-hover:rotate-[10deg]">
                  <Award size={32} />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-brand-yellow flex items-center justify-center text-brand-blue-dark border-4 border-white">
                  <ShieldCheck size={16} />
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-2xl font-black text-brand-blue-dark">{postdoc.name}</h4>
                <div className="text-xs font-black uppercase text-brand-blue-light tracking-widest">SRA / Postdoc</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
