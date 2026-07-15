import React from 'react';
import JournalSection from '../../components/sections/JournalSection';
import { PageTransition } from '../../components/layout/PageTransition';

const JournalPage = () => {
  return (
    <PageTransition>
      <main>
        <JournalSection />
      </main>
    </PageTransition>
  );
};

export default JournalPage;