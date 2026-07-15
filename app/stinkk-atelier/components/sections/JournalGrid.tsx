import React from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';

const JournalGrid = ({ entries }) => {
  const router = useRouter();

  const handleEntryClick = (slug) => {
    router.push(`/journal/${slug}`);
  };

  return (
    <section className="journal-grid">
      <div className="container">
        <h2 className="section-title">Journal</h2>
        <div className="grid">
          {entries.map((entry) => (
            <motion.div
              key={entry.slug}
              className="journal-card"
              onClick={() => handleEntryClick(entry.slug)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img src={entry.image} alt={entry.title} className="journal-image" />
              <div className="journal-info">
                <h3 className="journal-title">{entry.title}</h3>
                <p className="journal-excerpt">{entry.excerpt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JournalGrid;