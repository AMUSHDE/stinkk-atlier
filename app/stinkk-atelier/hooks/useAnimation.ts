import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const useAnimation = (initialState = false) => {
  const [isVisible, setIsVisible] = useState(initialState);

  const toggleVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const blurReveal = {
    initial: { filter: 'blur(10px)' },
    animate: { filter: 'blur(0px)' },
    exit: { filter: 'blur(10px)' },
  };

  const slowZoom = {
    initial: { scale: 0.95 },
    animate: { scale: 1 },
    exit: { scale: 0.95 },
  };

  useEffect(() => {
    if (isVisible) {
      // Additional logic when the component becomes visible
    }
  }, [isVisible]);

  return {
    isVisible,
    toggleVisibility,
    fadeIn,
    blurReveal,
    slowZoom,
    motion,
  };
};

export default useAnimation;