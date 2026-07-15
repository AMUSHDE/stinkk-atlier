import React from 'react';
import ProjectCard from '../shop/ProjectCard';

const ProjectsGrid = ({ projects }) => {
  return (
    <section className="projects-grid">
      <div className="container">
        <h2 className="section-title">Our Projects</h2>
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;