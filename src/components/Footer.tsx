import React from 'react';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import contactData from '@/data/contact.json';

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark border-t border-white/10 text-slate-300 py-16 mt-auto">
      <div className="w-full px-8 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* About: Left aligned */}
        <div className="flex flex-col gap-5 items-start">
          <h4 className="text-xl font-black text-white mb-6 uppercase tracking-widest border-b-2 border-brand-blue-light pb-2 w-fit">
             Nano Functional Materials Lab
          </h4>
          <p className="text-base leading-relaxed max-w-sm">
            Department of Physics, Cochin University of Science and Technology. Dedicated to pioneering research in functional nanomaterials.
          </p>
        </div>

        {/* Quick Links: Centered */}
        <div className="flex flex-col gap-5 items-center text-center md:items-center">
          <h4 className="text-xl font-black text-white mb-6 uppercase tracking-widest border-b-2 border-brand-blue-light pb-2 w-fit">Quick Links</h4>
          <ul className="space-y-3 text-base">
            <li><a href="/" className="hover:text-brand-yellow transition-colors font-semibold">About</a></li>
            <li><a href="/team" className="hover:text-brand-yellow transition-colors font-semibold">Team</a></li>
            <li><a href="/research" className="hover:text-brand-yellow transition-colors font-semibold">Research Focus</a></li>
            <li><a href="/publications" className="hover:text-brand-yellow transition-colors font-semibold">Publications</a></li>
          </ul>
        </div>

        {/* Contact Info: Right aligned */}
        <div className="flex flex-col gap-5 md:items-end text-left md:text-right">
          <div className="flex flex-col gap-5 md:items-end">
            <h4 className="text-xl font-black text-white mb-6 uppercase tracking-widest border-b-2 border-brand-blue-light pb-2 w-fit">Contact Us</h4>
            <div className="flex items-start md:justify-end gap-4 text-base">
              <span className="text-brand-yellow mt-1 md:order-2"><MapPin size={20} /></span>
              <span className="max-w-[200px] text-left md:text-right md:order-1">{contactData.address}</span>
            </div>
            <div className="flex items-center md:justify-end gap-4 text-base">
              <span className="text-brand-yellow md:order-2"><Phone size={20} /></span>
              <span className="text-left md:text-right md:order-1">{contactData.phone}</span>
            </div>
            <div className="flex items-center md:justify-end gap-4 text-base">
              <span className="text-brand-yellow md:order-2"><Mail size={20} /></span>
              <span className="text-left md:text-right md:order-1">{contactData.email}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-8 md:px-12 mt-16 pt-8 border-t border-slate-800 font-medium text-sm text-center flex flex-col md:flex-row justify-between items-center">
        <p>© {new Date().getFullYear()} Nano Functional Materials Lab, CUSAT. All rights reserved.</p>
        <p className="mt-4 md:mt-0 flex items-center gap-2">Connecting Nanoscience with Applications <Globe size={16} /></p>
      </div>
    </footer>
  );
}
