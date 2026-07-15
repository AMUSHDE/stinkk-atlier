import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, ...props }) => {
  const baseStyles = 'px-6 py-3 text-lg font-semibold transition-all duration-300';
  const variantStyles = variant === 'primary' 
    ? 'bg-[#252525] text-[#F5F5F3] border border-[#252525] hover:bg-[#F5F5F3] hover:text-[#252525]' 
    : 'bg-transparent text-[#F5F5F3] border border-[#F5F5F3] hover:bg-[#F5F5F3] hover:text-[#252525]';

  return (
    <button className={`${baseStyles} ${variantStyles}`} {...props}>
      {children}
    </button>
  );
};

export default Button;