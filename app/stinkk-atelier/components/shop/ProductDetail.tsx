import React from 'react';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { fetchProjectDetails } from '../../lib/api';
import styles from './ProductDetail.module.css';

const ProductDetail = () => {
  const router = useRouter();
  const { projectId } = router.query;
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (projectId) {
      const getProjectDetails = async () => {
        const data = await fetchProjectDetails(projectId);
        setProject(data);
        setLoading(false);
      };
      getProjectDetails();
    }
  }, [projectId]);

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  if (!project) {
    return <div className={styles.error}>Project not found.</div>;
  }

  return (
    <div className={styles.productDetail}>
      <div className={styles.imageContainer}>
        <img src={project.imageUrl} alt={project.name} className={styles.productImage} />
      </div>
      <div className={styles.infoContainer}>
        <h1 className={styles.productName}>{project.name}</h1>
        <p className={styles.productPrice}>${project.price}</p>
        <p className={styles.productDescription}>{project.description}</p>
        <h2 className={styles.productStory}>Story</h2>
        <p className={styles.productStoryText}>{project.story}</p>
        <h2 className={styles.productMaterials}>Materials</h2>
        <p className={styles.productMaterialsText}>{project.materials}</p>
        <h2 className={styles.productFit}>Fit</h2>
        <p className={styles.productFitText}>{project.fit}</p>
        <h2 className={styles.productCare}>Care</h2>
        <p className={styles.productCareText}>{project.care}</p>
        <h2 className={styles.productShipping}>Shipping</h2>
        <p className={styles.productShippingText}>{project.shipping}</p>
      </div>
    </div>
  );
};

export default ProductDetail;