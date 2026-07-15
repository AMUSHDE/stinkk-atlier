import React from 'react';
import Manifesto from '@/components/sections/Manifesto';
import ProjectsGrid from '@/components/sections/ProjectsGrid';
import PageTransition from '@/components/layout/PageTransition';

const AtelierPage = () => {
  return (
    <PageTransition>
      <main className="atelier-page">
        <Manifesto />
        <ProjectsGrid />
      </main>
    </PageTransition>
  );
};

export default AtelierPage;