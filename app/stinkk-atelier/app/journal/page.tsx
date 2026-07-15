import React from 'react';
import JournalGrid from '@/components/sections/JournalGrid';
import PageTransition from '@/components/layout/PageTransition';

const JournalPage = () => {
  return (
    <PageTransition>
      <main className="journal-page">
        <h1 className="page-title">Journal</h1>
        <p className="page-description">
          Explore our latest thoughts, insights, and stories from the atelier.
        </p>
        <JournalGrid />
      </main>
    </PageTransition>
  );
};

export default JournalPage;