import React from 'react';
import Hero from '../components/sections/Hero';
import Manifesto from '../components/sections/Manifesto';
import ProjectsGrid from '../components/sections/ProjectsGrid';
import PageTransition from '../components/layout/PageTransition';

const HomePage = () => {
  return (
    <PageTransition>
      <main>
        <Hero />
        <Manifesto />
        <ProjectsGrid />
      </main>
    </PageTransition>
  );
};

export default HomePage;