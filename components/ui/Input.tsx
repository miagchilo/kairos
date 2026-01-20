import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full mb-8 group">
      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-3 ml-0 transition-colors group-focus-within:text-white">
        {label}
      </label>
      <input
        className={`
          w-full px-0 py-3 bg-transparent border-b
          ${error ? 'border-red-500' : 'border-gray-800 group-hover:border-gray-600 focus:border-white'} 
          text-white placeholder-gray-800
          focus:outline-none focus:ring-0
          transition-all duration-300 font-sans text-xl
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-2 text-[10px] text-red-500 tracking-wide uppercase">{error}</p>}
    </div>
  );
};