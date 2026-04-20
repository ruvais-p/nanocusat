import { motion, Variants } from 'framer-motion';
import { Cpu, Microscope, Zap, Thermometer, ShieldCheck } from 'lucide-react';
import PremiumLink from './PremiumLink';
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
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const facilityIcons = [Microscope, Zap, Thermometer, Cpu];

const FacilitiesPreviewSection = () => {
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
            Infrastructure
            <div className="w-8 h-[2px] bg-brand-yellow/30" />
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-brand-blue-dark leading-[1] tracking-tight"
          >
            Laboratory <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">
              Facilities
            </span>
          </motion.h2>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-600 max-w-3xl font-medium leading-relaxed"
        >
          Equipped with sophisticated instrumentation for advanced nanomaterial synthesis and characterization.
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {facilitiesData.slice(0, 4).map((facility, idx) => {
          const Icon = facilityIcons[idx % facilityIcons.length];
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_50px_-12px_rgba(30,58,138,0.1)] transition-all duration-500 text-center flex flex-col items-center justify-between"
            >
              {/* Decorative Circle Background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-slate-50 rounded-full scale-0 group-hover:scale-150 transition-transform duration-700 -z-0 opacity-0 group-hover:opacity-100" />
              
              <div className="relative z-10 w-full flex flex-col items-center gap-6">
                <div className="w-16 h-16 rounded-3xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark group-hover:rotate-[10deg] transition-all duration-500 shadow-sm">
                  <Icon size={32} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                </div>
                
                <h3 className="text-lg font-black text-brand-blue-dark leading-tight group-hover:text-brand-blue-light transition-colors duration-300">
                  {facility.name}
                </h3>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-slate-50 w-full flex items-center justify-center gap-2">
                <ShieldCheck size={14} className="text-emerald-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">
                  {facility.status || "Operational"}
                </span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="mt-20 text-center">
        <PremiumLink 
          href="/facilities"
          showChevron={false}
          className="inline-flex items-center gap-4 bg-brand-blue-dark text-white px-10 py-5 rounded-2xl font-bold hover:bg-brand-blue-light transition-all shadow-xl hover:shadow-brand-blue-dark/20"
        >
          Explore All Facilities
          <Cpu size={20} className="text-brand-yellow" />
        </PremiumLink>
      </div>
    </motion.section>
  );
};

export default FacilitiesPreviewSection;
