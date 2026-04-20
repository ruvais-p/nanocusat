import { motion, Variants } from 'framer-motion';
import { Presentation, Calendar, MapPin, User } from 'lucide-react';
import PremiumLink from './PremiumLink';
import seminarFile from '@/data/seminar.json';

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

const SeminarsPreviewSection = () => {
  const semData = Array.isArray(seminarFile) ? seminarFile : (seminarFile as any).seminars || [];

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
            Knowledge Exchange
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight"
          >
            Seminars <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">
              & Talks
            </span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium leading-relaxed"
        >
          Presenting breakthrough findings and engaging with the global scientific community through invited lectures and seminars.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {semData.slice(0, 4).map((seminar: any, idx: number) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-12px_rgba(10,85,145,0.08)] transition-all duration-500 flex flex-col justify-between h-full overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/5 rounded-full -mr-10 -mt-10 blur-2xl group-hover:bg-brand-yellow/10 transition-colors" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-brand-blue-dark text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">
                    {seminar.date.split(' ').slice(-1)[0] || "2024"}
                  </span>
                  <span className="bg-brand-blue-light/10 text-brand-blue-dark px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-brand-blue-light/10">
                    {seminar.event.split(' ').slice(0, 3).join(' ')}...
                  </span>
                </div>
                <Presentation size={20} className="text-brand-yellow opacity-40 group-hover:opacity-100 transition-opacity" />
              </div>

              <div>
                <h3 className="text-xl md:text-2xl font-black text-brand-blue-dark leading-tight group-hover:text-brand-blue-light transition-colors duration-300 line-clamp-3">
                  {seminar.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 text-slate-400 group-hover:text-slate-600 transition-colors">
                <User size={14} className="text-brand-yellow/60" />
                <p className="text-xs font-bold uppercase tracking-wider truncate">
                  {Array.isArray(seminar.authors) ? seminar.authors[0] : seminar.authors.split(',')[0]} {seminar.authors.length > 1 ? `& ${seminar.authors.length - 1} Others` : ''}
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-10 pt-8 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-400">
                <MapPin size={14} className="text-brand-yellow" />
                <span className="text-[10px] font-black uppercase tracking-widest truncate max-w-[200px]">
                  {seminar.location}
                </span>
              </div>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-brand-yellow transition-colors" />
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-brand-yellow transition-colors delay-75" />
                <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-brand-yellow transition-colors delay-150" />
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-20 text-center">
        <PremiumLink 
          href="/seminar"
          showChevron={false}
          className="inline-flex items-center gap-4 bg-brand-blue-dark text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue-dark/20"
        >
          View Full Seminar List
          <Presentation size={20} className="text-brand-yellow" />
        </PremiumLink>
      </div>
    </motion.section>
  );
};

export default SeminarsPreviewSection;
