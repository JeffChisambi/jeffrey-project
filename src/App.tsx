import React from 'react';
import { AboutSection } from './components/AboutSection';
import { FaqSection } from './components/FaqSection';
import { FooterCta } from './components/FooterCta';
import { Hero } from './components/Hero';
import { InteractiveAvatar } from './components/InteractiveAvatar';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';

export const App: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#000000', color: '#ffffff' }}>
      <Navbar />
      <InteractiveAvatar />
      <main>
        <Hero />
        <ProjectsGrid />
        <AboutSection />
        <ProcessSection />
        <ServicesSection />
        <ReviewsSection />
        <FaqSection />
      </main>
      <FooterCta />
    </div>
  );
};

export default App;
