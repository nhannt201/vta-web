import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  href,
  type = 'button',
}: ButtonProps) => {
  const baseStyle = "rounded-full inline-flex items-center justify-center font-medium transition-colors";
  
  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 border border-transparent",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 border border-transparent",
    outline: "bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50"
  };
  
  const sizeStyles = {
    sm: "text-xs px-3 py-1.5",
    md: "text-sm px-4 py-2",
    lg: "text-base px-6 py-3"
  };
  
  const buttonStyle = `${baseStyle} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;
  
  const content = (
    <motion.span
      className="flex items-center gap-2"
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.span>
  );
  
  if (href) {
    return (
      <a href={href} className={buttonStyle}>
        {content}
      </a>
    );
  }
  
  return (
    <button type={type} onClick={onClick} className={buttonStyle}>
      {content}
    </button>
  );
};

export default Button;
