import React from 'react';
import Link from 'next/link';

interface ProjectCardProps {
  projectId: string;
  title: string;
  price: string;
  description: string;
  imageUrl: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ projectId, title, price, description, imageUrl }) => {
  return (
    <div className="project-card">
      <Link href={`/shop/${projectId}`}>
        <div className="project-image">
          <img src={imageUrl} alt={title} className="image" />
        </div>
        <div className="project-info">
          <h3 className="project-title">{title}</h3>
          <p className="project-price">{price}</p>
          <p className="project-description">{description}</p>
        </div>
      </Link>
      <style jsx>{`
        .project-card {
          background-color: #171717;
          border: 1px solid #252525;
          border-radius: 4px;
          overflow: hidden;
          transition: transform 0.3s ease;
        }
        .project-card:hover {
          transform: scale(1.05);
        }
        .project-image {
          height: 300px;
          overflow: hidden;
        }
        .image {
          width: 100%;
          height: auto;
          object-fit: cover;
        }
        .project-info {
          padding: 16px;
        }
        .project-title {
          font-family: 'Cormorant Garamond', serif;
          color: #f5f5f3;
          font-size: 1.5rem;
          margin: 0;
        }
        .project-price {
          font-family: 'Neue Montreal', sans-serif;
          color: #eceae6;
          font-size: 1.25rem;
          margin: 8px 0;
        }
        .project-description {
          font-family: 'Inter', sans-serif;
          color: #a0a0a0;
          font-size: 1rem;
        }
      `}</style>
    </div>
  );
};

export default ProjectCard;