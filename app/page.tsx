import React from 'react';
import Hero from '../components/sections/Hero';
import Manifesto from '../components/sections/Manifesto';
import ProjectsSection from '../components/sections/ProjectsSection';
import PageTransition from '../components/layout/PageTransition';

const HomePage = () => {
  return (
    <PageTransition>
      <main>
        <Hero />
        <Manifesto />
        <ProjectsSection />
      </main>
    </PageTransition>
  );
};

export default HomePage;