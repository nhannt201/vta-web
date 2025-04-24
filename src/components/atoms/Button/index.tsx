import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'text';
  size?: 'small' | 'sm' | 'md' | 'lg';
  onClick?: (e?: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean; // Keep the new "loading" property
  isLoading?: boolean; // Add back the old "isLoading" property for backward compatibility
  loadingText?: string;
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  href,
  type = 'button',
  disabled = false,
  loading = false,
  isLoading = false, // Add back the old property with default value
  loadingText,
}: ButtonProps) => {
  // Use either loading prop or isLoading prop (prioritize loading)
  const isLoadingState = loading || isLoading;

  const baseStyle =
    'rounded-full inline-flex items-center justify-center font-medium transition-colors';

  const variantStyles = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 border border-transparent',
    secondary:
      'bg-gray-200 text-gray-800 hover:bg-gray-300 border border-transparent',
    outline:
      'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50',
    danger:
      'bg-red-600 text-white hover:bg-red-700 border border-transparent',
    text:
      'bg-transparent text-blue-600 hover:text-blue-800 border border-transparent',
  };

  const sizeStyles = {
    small: 'text-xs px-3 py-1.5',
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-6 py-3',
  };

  // Handle disabled state styles
  const disabledStyles = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : '';

  const buttonStyle = `${baseStyle} ${variantStyles[variant]} ${sizeStyles[size === 'small' ? 'small' : size]} ${disabledStyles} ${className}`;

  // Loading spinner component
  const LoadingSpinner = () => (
    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  const content = (
    <motion.span
      className="flex items-center gap-2"
      whileTap={!disabled && !isLoadingState ? { scale: 0.98 } : {}}
    >
      {isLoadingState && <LoadingSpinner />}
      {isLoadingState && loadingText ? loadingText : children}
    </motion.span>
  );

  if (href && !disabled) {
    return (
      <a href={href} className={buttonStyle}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonStyle}
      disabled={disabled || isLoadingState}
    >
      {content}
    </button>
  );
};

export default Button;
