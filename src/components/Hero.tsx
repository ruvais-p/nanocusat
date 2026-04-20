"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function Hero() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions: any = useMemo(() => ({
    fullScreen: { enable: false },
    particles: {
      number: { value: 150, density: { enable: true, value_area: 800 } },
      color: { value: ["#F0D637", "#5B88B2"] },
      shape: { type: "circle" },
      opacity: { value: 0.6, random: true },
      size: { value: 3, random: true },
      links: {
        enable: true,
        distance: 150,
        color: "#FBF9E3",
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        random: true,
        straight: false,
        outModes: "out",
        bounce: false
      }
    },
    interactivity: {
      detectsOn: "canvas",
      events: {
        onHover: { enable: true, mode: "grab" },
        onClick: { enable: true, mode: "push" },
        resize: true
      },
      modes: {
        grab: { distance: 200, links: { opacity: 0.5 } },
        push: { quantity: 4 }
      }
    },
    detectRetina: true
  }), []);

  return (
    <header className="relative bg-brand-blue-dark text-center overflow-hidden flex flex-col items-center justify-center h-screen w-full">
      {init && (
        <Particles
          id="tsparticles"
          options={particlesOptions}
          className="absolute inset-0 z-0 pointer-events-auto"
        />
      )}
      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center gap-10">
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-black text-background pointer-events-auto tracking-tight"
          >
            Nano <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-brand-blue-light to-brand-yellow bg-[length:200%_auto] animate-gradient">Functional Materials</span> Lab
          </motion.h1>

          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-slate-200 text-xl md:text-2xl font-medium tracking-wide uppercase"
            >
              Department of Physics
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-slate-400 text-lg md:text-xl font-light"
            >
              Cochin University of Science and Technology
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
          className="mt-4"
        >
          <img
            src="/cusat_logo.png"
            alt="CUSAT Logo"
            className="w-32 md:w-40 h-auto brightness-0 invert opacity-80 hover:opacity-100 transition-opacity duration-300"
          />
        </motion.div>
      </div>
    </header>
  );
}
