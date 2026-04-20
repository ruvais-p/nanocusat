"use client";

import React from 'react';
import { motion } from 'framer-motion';

const ParticleDivider = () => {
  return (
    <div className="py-40 w-full flex items-center justify-center relative overflow-hidden pointer-events-none">
      {/* Soft Ambient Glows */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-32 bg-brand-blue-light/5 blur-[100px]" />
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-32 bg-brand-yellow/5 blur-[100px]" />
      
      <div className="relative w-full max-w-6xl px-10">
        {/* The Base Line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-100 to-transparent relative">
          {/* Animated Speed Line */}
          <motion.div 
            animate={{ 
              left: ["-50%", "150%"],
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: [0.4, 0, 0.2, 1],
              delay: 1 
            }}
            className="absolute top-0 w-48 h-full bg-gradient-to-r from-transparent via-brand-yellow/40 to-transparent"
          />
        </div>

        {/* Floating Molecular Nodes */}
        <div className="absolute inset-0 flex items-center justify-around px-20">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring" }}
              className="relative"
            >
              {/* Outer Orbitals/Pulse */}
              <motion.div
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.1, 0, 0.1]
                }}
                transition={{ 
                  duration: 2 + i, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute inset-0 rounded-full border border-brand-blue-light/20"
              />

              {/* The Core Node */}
              <motion.div
                animate={{ 
                  y: [0, i % 2 === 0 ? -12 : 12, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  duration: 4 + i, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: i * 0.2
                }}
                className={`
                  relative z-10 w-3 h-3 rounded-full border 
                  ${i % 3 === 0 ? 'bg-brand-yellow border-brand-yellow/50 shadow-[0_0_15px_rgba(240,214,55,0.4)]' : 
                    'bg-brand-blue-dark border-brand-blue-light/50 shadow-[0_0_15px_rgba(91,136,178,0.4)]'}
                  backdrop-blur-sm
                `}
              >
                {/* Micro Glint */}
                <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-white rounded-full opacity-60" />
              </motion.div>

              {/* Connecting vertical line (subtle) */}
              <div className={`absolute left-1/2 -translate-x-1/2 w-[1px] h-20 
                ${i % 2 === 0 ? 'top-1.5 bg-gradient-to-b' : 'bottom-1.5 bg-gradient-to-t'} 
                from-slate-100/50 to-transparent`} 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ParticleDivider;
