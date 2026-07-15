import React from 'react';
import LoginForm from '../../../components/forms/LoginForm';
import { motion } from 'framer-motion';

const LoginPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-center h-screen bg-[#090909] text-[#F5F5F3]"
    >
      <div className="auth-card bg-[#171717] p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-serif mb-4">Welcome Back</h2>
        <p className="mb-6 text-[#A0A0A0]">Sign in to access exclusive drops and your account.</p>
        <LoginForm />
      </div>
    </motion.div>
  );
};

export default LoginPage;