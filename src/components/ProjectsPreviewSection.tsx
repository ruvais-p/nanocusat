import { motion, Variants } from 'framer-motion';
import { FlaskConical, Calendar, Wallet } from 'lucide-react';
import PremiumLink from './PremiumLink';
import projectsData from '@/data/projects.json';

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
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1 }
};

const ProjectsPreviewSection = () => {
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
            Institutional Support
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight"
          >
            Funded <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">
              Projects
            </span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium leading-relaxed"
        >
          Major research initiatives and infrastructure development programs sponsored by national funding agencies.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {projectsData.slice(0, 4).map((project, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(10,85,145,0.1)] transition-all duration-500 overflow-hidden flex flex-col justify-between h-full"
          >
            {/* Background Decorative Element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-blue-light/5 rounded-full blur-3xl group-hover:bg-brand-yellow/10 transition-colors duration-500" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="bg-brand-blue-dark/5 text-brand-blue-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-brand-blue-dark/10">
                  {project.agency}
                </span>
                <FlaskConical size={20} className="text-brand-yellow opacity-40 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <h3 className="text-2xl font-black text-brand-blue-dark leading-tight group-hover:text-brand-blue-light transition-colors duration-300">
                {project.title}
              </h3>
            </div>

            <div className="relative z-10 mt-10 pt-8 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-slate-400" />
                  <span className="text-sm font-bold text-slate-500">{project.period}</span>
                </div>
                {project.grant !== "Not specified" && (
                  <div className="flex items-center gap-2">
                    <Wallet size={14} className="text-slate-400" />
                    <span className="text-sm font-bold text-brand-blue-light">{project.grant}</span>
                  </div>
                )}
              </div>
              
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-50 group-hover:scale-100">
                <div className="w-2 h-2 rounded-full bg-brand-yellow" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-20 text-center">
        <PremiumLink 
          href="/projects"
          showChevron={false}
          className="inline-flex items-center gap-4 bg-brand-blue-dark text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue-dark/20"
        >
          Explore All Projects
          <FlaskConical size={20} className="text-brand-yellow" />
        </PremiumLink>
      </div>
    </motion.section>
  );
};

export default ProjectsPreviewSection;
