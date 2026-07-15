import React from 'react';
import { Inter } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

const AuthLayout = ({ children }) => {
  return (
    <div className={`${inter.className} bg-[#090909] text-[#F5F5F3]`}>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default AuthLayout;