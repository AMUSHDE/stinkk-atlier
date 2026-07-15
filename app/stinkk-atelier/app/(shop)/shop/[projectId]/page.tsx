import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getProjectById } from '@/lib/api';
import ProductDetail from '@/components/shop/ProductDetail';
import LoadingScreen from '@/components/layout/LoadingScreen';

const ProjectPage = () => {
  const router = useRouter();
  const { projectId } = router.query;
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      const fetchProject = async () => {
        const data = await getProjectById(projectId);
        setProject(data);
        setLoading(false);
      };
      fetchProject();
    }
  }, [projectId]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <ProductDetail
      name={project.name}
      price={project.price}
      description={project.description}
      story={project.story}
      materials={project.materials}
      fit={project.fit}
      care={project.care}
      shipping={project.shipping}
      images={project.images}
    />
  );
};

export default ProjectPage;