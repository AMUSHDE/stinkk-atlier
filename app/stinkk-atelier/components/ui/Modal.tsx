import React from 'react';
import { motion } from 'framer-motion';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} />
      <motion.div
        className="bg-[#171717] rounded-lg p-6 relative"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
      >
        {title && <h2 className="text-primary-text text-2xl mb-4">{title}</h2>}
        <div>{children}</div>
        <button
          className="absolute top-4 right-4 text-secondary-text"
          onClick={onClose}
        >
          &times;
        </button>
      </motion.div>
    </motion.div>
  );
};

export default Modal;