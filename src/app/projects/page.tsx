"use client";

import { motion, Variants } from 'framer-motion';
import projectsData from '@/data/projects.json';
import { Building2, Calendar, IndianRupee, Zap, ShieldCheck, Briefcase } from 'lucide-react';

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

export default function ProjectsPage() {
  const projects = projectsData || [];

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/herosection/project_hero.jpg" 
            alt="Research Projects" 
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
              Funding & Innovation
            </span>
            <h1 className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter">
              Research <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-white to-brand-yellow bg-[length:200%_auto] animate-gradient">
                Initiatives
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
              Major funded projects pushing the boundaries of nanomaterials research and fostering scientific breakthroughs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Projects Content */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24 space-y-10">
          <div className="space-y-4">
            <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center justify-center gap-3">
              <div className="w-8 h-[2px] bg-brand-yellow/30" />
              Impactful Grants
              <div className="w-8 h-[2px] bg-brand-yellow/30" />
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-brand-blue-dark leading-tight tracking-tight">
              Our Funded <span className="text-brand-blue-light italic">Projects</span>
            </h2>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl font-medium leading-relaxed">
            Our research is supported by leading national and international funding agencies, enabling us to tackle complex scientific challenges.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          {projects.map((project: any, idx: number) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-slate-50 p-10 md:p-14 rounded-[3.5rem] border border-slate-200/50 hover:bg-white hover:shadow-[0_30px_60px_-12px_rgba(30,58,138,0.1)] transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-10 flex flex-col h-full justify-between gap-10">
                <div className="space-y-8">
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-2xl bg-brand-blue-dark flex items-center justify-center text-white shadow-xl group-hover:bg-brand-blue-light transition-colors duration-500">
                      <Briefcase size={28} />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                       <span className="bg-brand-yellow text-brand-blue-dark px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                        Project 0{idx + 1}
                      </span>
                      <div className="flex items-center gap-2 text-emerald-600">
                        <ShieldCheck size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Active</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl font-black text-brand-blue-dark leading-[1.2] group-hover:text-brand-blue-light transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-8 pt-8 border-t border-slate-200">
                   <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Funding Agency</div>
                        <div className="flex items-center gap-3">
                           <div className="p-1.5 bg-brand-blue-dark/5 rounded-lg text-brand-blue-dark">
                             <Building2 size={16} />
                           </div>
                           <span className="text-sm font-bold text-slate-700">{project.agency}</span>
                        </div>
                      </div>
                      <div className="space-y-1 text-right sm:text-left">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Research Period</div>
                        <div className="flex items-center justify-end sm:justify-start gap-3">
                           <div className="p-1.5 bg-brand-blue-dark/5 rounded-lg text-brand-blue-dark">
                             <Calendar size={16} />
                           </div>
                           <span className="text-sm font-bold text-slate-700">{project.period}</span>
                        </div>
                      </div>
                   </div>

                   <div className="flex items-center justify-between bg-brand-blue-dark text-white p-6 rounded-2xl shadow-lg ring-1 ring-white/10">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-white/10 rounded-xl">
                          <IndianRupee size={20} className="text-brand-yellow" />
                        </div>
                        <div className="text-xs font-black uppercase tracking-widest text-white/60">Funding Grant</div>
                      </div>
                      <div className="text-xl font-black text-white">
                        {project.grant.toLowerCase() === "not specified" ? (
                          <span className="text-white/40 font-medium italic text-sm italic">Not Specified</span>
                        ) : project.grant}
                      </div>
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Collaboration Call-to-Action */}
      <section className="py-24 max-w-7xl mx-auto px-6 mb-32">
        <div className="relative group p-1 rounded-[4.5rem] bg-gradient-to-br from-brand-yellow via-brand-blue-light to-brand-blue-dark overflow-hidden transition-all duration-700">
          <div className="bg-white rounded-[4rem] p-12 md:p-24 relative overflow-hidden text-center space-y-8 h-full">
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-brand-yellow/10 rounded-full blur-[80px]" />
            <div className="relative z-10 space-y-6">
              <h2 className="text-4xl md:text-5xl font-black text-brand-blue-dark leading-tight">
                Leveraging global expertise <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue-dark to-brand-blue-light bg-[length:200%_auto] animate-gradient">for societal impact.</span>
              </h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">
                Our projects go beyond the bench, aiming to create real-world solutions for energy and healthcare challenges.
              </p>
              <div className="pt-8">
                <a 
                  href="/contact"
                  className="inline-flex items-center gap-4 bg-brand-blue-dark text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue-dark/20 group"
                >
                  Discuss Project Collaboration
                  <Zap size={20} className="text-brand-yellow group-hover:scale-125 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
