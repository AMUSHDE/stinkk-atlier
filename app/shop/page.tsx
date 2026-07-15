import React from 'react';
import { ProjectsSection } from '../../components/sections/ProjectsSection';
import { PageTransition } from '../../components/layout/PageTransition';

const ShopPage = () => {
  return (
    <PageTransition>
      <main className="shop-page">
        <h1 className="page-title">SHOP</h1>
        <ProjectsSection />
      </main>
    </PageTransition>
  );
};

export default ShopPage;