import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="mb-6">
      <label className="block text-primary-text mb-2" htmlFor={props.id}>
        {label}
      </label>
      <input
        className="w-full p-4 border border-borders bg-cards text-primary-text placeholder-muted-text focus:outline-none focus:border-accent transition duration-200"
        {...props}
      />
    </div>
  );
};

export default Input;