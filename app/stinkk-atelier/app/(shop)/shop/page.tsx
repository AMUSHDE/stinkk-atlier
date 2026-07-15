import React from 'react';
import { useEffect, useState } from 'react';
import { ProjectCard } from '../../../components/shop/ProjectCard';
import { fetchProjects } from '../../../lib/api';

const ShopPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      const data = await fetchProjects();
      setProjects(data);
      setLoading(false);
    };

    loadProjects();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="shop-page">
      <h1 className="shop-title">Explore Our Projects</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ShopPage;