import React from 'react';
import ProjectsGrid from '../../components/sections/ProjectsGrid';
import { motion } from 'framer-motion';

const ProjectsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-4xl font-serif mb-8">Our Projects</h1>
      <ProjectsGrid />
    </motion.div>
  );
};

export default ProjectsPage;