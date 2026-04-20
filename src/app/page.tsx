"use client";

import React from 'react';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import FocusAreasSection from '@/components/FocusAreasSection';
import TeamPreviewSection from '@/components/TeamPreviewSection';
import ResearchPreviewSection from '@/components/ResearchPreviewSection';
import ProjectsPreviewSection from '@/components/ProjectsPreviewSection';
import PublicationsPreviewSection from '@/components/PublicationsPreviewSection';
import SeminarsPreviewSection from '@/components/SeminarsPreviewSection';
import FacilitiesPreviewSection from '@/components/FacilitiesPreviewSection';
import ParticleDivider from '@/components/ParticleDivider';

export default function HomePage() {
  return (
    <div className="flex flex-col pb-20">
      <Hero />
      <div className="flex flex-col gap-32 pt-20">
        <AboutSection />
        <FocusAreasSection />
        <TeamPreviewSection />
        <ResearchPreviewSection />
        <ProjectsPreviewSection />
        <PublicationsPreviewSection />
        <SeminarsPreviewSection />
        <FacilitiesPreviewSection />
      </div>
    </div>
  );
}
