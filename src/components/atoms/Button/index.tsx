import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'danger'
    | 'text'
    | 'action'
    | 'action-danger';
  size?: 'small' | 'sm' | 'md' | 'lg';
  onClick?: (e?: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  isLoading?: boolean; // For backward compatibility
  loadingText?: string;
  title?: string; // Add title prop for tooltip text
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
  isLoading = false,
  loadingText,
  title,
}: ButtonProps) => {
  // Use either loading prop or isLoading prop (prioritize loading)
  const isLoadingState = loading || isLoading;

  // Consider a button disabled if explicitly disabled or in loading state
  const isDisabled = disabled || isLoadingState;

  const baseStyle =
    'rounded-full inline-flex items-center justify-center font-medium transition-colors cursor-pointer disabled:cursor-not-allowed';

  const variantStyles = {
    primary:
      'bg-blue-600 text-white hover:bg-blue-700 border border-transparent disabled:opacity-60 disabled:bg-blue-400 disabled:hover:bg-blue-400 disabled:filter disabled:grayscale',
    secondary:
      'bg-gray-200 text-gray-800 hover:bg-gray-300 border border-transparent disabled:opacity-60 disabled:bg-gray-100 disabled:text-gray-500 disabled:hover:bg-gray-100 disabled:filter disabled:grayscale',
    outline:
      'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50 disabled:opacity-60 disabled:text-blue-300 disabled:border-blue-300 disabled:hover:bg-transparent disabled:filter disabled:grayscale',
    danger:
      'bg-red-600 text-white hover:bg-red-700 border border-transparent disabled:opacity-60 disabled:bg-red-400 disabled:hover:bg-red-400 disabled:filter disabled:grayscale',
    text: 'bg-transparent text-blue-600 hover:text-blue-800 border border-transparent disabled:opacity-60 disabled:text-blue-300 disabled:hover:text-blue-300 disabled:filter disabled:grayscale',
    // New table action button variants
    action:
      'bg-transparent text-blue-600 hover:bg-blue-50 border border-transparent p-1 disabled:opacity-60 disabled:text-blue-300 disabled:hover:bg-transparent',
    'action-danger':
      'bg-transparent text-red-600 hover:bg-red-50 border border-transparent p-1 disabled:opacity-60 disabled:text-red-300 disabled:hover:bg-transparent',
  };

  const sizeStyles = {
    small: 'text-xs px-3 py-1.5',
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2',
    lg: 'text-base px-6 py-3',
  };

  // For action buttons, we override the size styles
  const buttonStyle = `${baseStyle} ${variantStyles[variant]} ${
    variant.startsWith('action')
      ? ''
      : sizeStyles[size === 'small' ? 'small' : size]
  } ${className}`;

  // Loading spinner component
  const LoadingSpinner = () => (
    <svg
      className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );

  const content = (
    <motion.span
      className="flex items-center gap-2"
      whileTap={!isDisabled ? { scale: 0.98 } : {}}
    >
      {isLoadingState && <LoadingSpinner />}
      {isLoadingState && loadingText ? loadingText : children}
    </motion.span>
  );

  // For href links when enabled, render an anchor
  if (href && !isDisabled) {
    return (
      <a href={href} className={buttonStyle}>
        {content}
      </a>
    );
  }

  // For disabled links, render a styled div
  if (href && isDisabled) {
    // For disabled links, we can't use the disabled attribute, so we create a styled div
    return (
      <div
        className={`${buttonStyle} opacity-60 cursor-not-allowed grayscale`}
        aria-disabled="true"
      >
        {content}
      </div>
    );
  }

  // For regular buttons
  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonStyle}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      title={title}
    >
      {content}
    </button>
  );
};

export default Button;
