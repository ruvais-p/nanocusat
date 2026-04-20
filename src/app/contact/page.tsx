"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Clock,
  Globe,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import contactData from '@/data/contact.json';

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

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/herosection/contact_hero.jpg"
            alt="Contact the Laboratory"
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
              Connect With Us
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter">
              Get in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-white to-brand-yellow bg-[length:200%_auto] animate-gradient">
                Touch
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto font-medium leading-relaxed">
              We welcome inquiries about our research, collaborative opportunities, and postgraduate studies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <span className="text-brand-yellow font-bold tracking-[0.2em] uppercase text-sm flex items-center gap-3">
                <div className="w-8 h-[2px] bg-brand-yellow/30" />
                Contact Details
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-brand-blue-dark leading-tight tracking-tight">
                Our <span className="text-brand-blue-light italic">Location</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium">
                The laboratory is based within the Department of Physics at Cochin University of Science and Technology.
              </p>
            </div>

            <div className="space-y-8">
              <motion.div variants={itemVariants} className="group flex items-start gap-6">
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark transition-colors duration-500">
                  <MapPin size={28} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-brand-blue-dark mb-2">Visit Us</h3>
                  <p className="text-slate-600 font-medium leading-relaxed max-w-md">
                    {contactData.address}
                  </p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="group flex items-start gap-6">
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark transition-colors duration-500">
                  <Mail size={28} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-brand-blue-dark mb-2">Email Us</h3>
                  <div className="space-y-1">
                    {contactData.email.split(',').map((email, idx) => (
                      <a key={idx} href={`mailto:${email.trim()}`} className="text-slate-600 font-medium hover:text-brand-yellow transition-colors block">
                        {email.trim()}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="group flex items-start gap-6">
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-brand-blue-dark/5 flex items-center justify-center group-hover:bg-brand-blue-dark transition-colors duration-500">
                  <Phone size={28} className="text-brand-blue-dark group-hover:text-white transition-colors duration-500" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-brand-blue-dark mb-2">Call Us</h3>
                  <p className="text-slate-600 font-medium whitespace-pre-line">
                    {contactData.phone}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-slate-50/50 p-8 md:p-12 rounded-[3.5rem] border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)]"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue-light/20 focus:border-brand-blue-light transition-all font-medium text-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@research.edu"
                    className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue-light/20 focus:border-brand-blue-light transition-all font-medium text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-2">Subject</label>
                <input
                  type="text"
                  placeholder="Inquiry about Research Collaboration"
                  className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue-light/20 focus:border-brand-blue-light transition-all font-medium text-slate-700"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 pl-2">Message</label>
                <textarea
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-blue-light/20 focus:border-brand-blue-light transition-all font-medium text-slate-700 resize-none"
                />
              </div>

              <button className="w-full bg-brand-blue-dark text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-brand-yellow hover:text-brand-blue-dark transition-all shadow-xl group">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32 group">
        <div className="relative w-full h-[500px] rounded-[4rem] overflow-hidden border border-slate-100 shadow-[0_30px_60px_-12px_rgba(30,58,138,0.1)] grayscale hover:grayscale-0 transition-all duration-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.53696683832!2d76.326233!3d10.0401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c3a6699c673%3A0xeab50d37e6da4561!2sDepartment%20of%20Physics%2C%20Cochin%20University%20of%20Science%20and%20Technology!5e0!3m2!1sen!2sin!4v1713600000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="transition-transform duration-700 scale-100 group-hover:scale-105"
          />

          <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl space-y-2 pointer-events-none border border-white/20">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Research Hub</span>
            </div>
            <p className="font-black text-brand-blue-dark">Department of Physics, CUSAT</p>
          </div>
        </div>
      </section>
    </main>
  );
}

