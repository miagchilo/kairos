import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  isLoading = false,
  disabled,
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center text-xs font-bold uppercase tracking-widest px-8 py-4 transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-white text-black hover:bg-gray-200 border border-white", 
    secondary: "bg-gray-900 text-white hover:bg-gray-800",
    outline: "border border-gray-700 text-gray-400 hover:border-white hover:text-white bg-transparent",
    text: "text-gray-500 hover:text-white px-0 py-2 bg-transparent"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : null}
      {children}
    </button>
  );
};