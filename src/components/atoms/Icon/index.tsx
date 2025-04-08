import React from 'react';

interface IconProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

// Giả lập một thư viện icon đơn giản
const iconPaths: Record<string, string> = {
  plane:
    'M8 16c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1s-1 .45-1 1v12c0 .55.45 1 1 1zm8 0c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1s-1 .45-1 1v12c0 .55.45 1 1 1zm4 0c.55 0 1-.45 1-1V3c0-.55-.45-1-1-1s-1 .45-1 1v12c0 .55.45 1 1 1zm-9-2V6c0-.55-.45-1-1-1s-1 .45-1 1v8c0 .55.45 1 1 1s1-.45 1-1',
  hotel:
    'M4 7c0-.55.45-1 1-1h2c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1H5c-.55 0-1-.45-1-1V7zm6 0c0-.55.45-1 1-1h2c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1h-2c-.55 0-1-.45-1-1V7zm6 0c0-.55.45-1 1-1h2c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1h-2c-.55 0-1-.45-1-1V7zm-12 6c0-.55.45-1 1-1h2c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1H5c-.55 0-1-.45-1-1v-2zm6 0c0-.55.45-1 1-1h2c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1h-2c-.55 0-1-.45-1-1v-2zm6 0c0-.55.45-1 1-1h2c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1h-2c-.55 0-1-.45-1-1v-2',
  search:
    'M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z',
  'arrow-right': 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
};

const Icon = ({ name, size = 'md', className = '' }: IconProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  // Sử dụng SVG làm icons
  return (
    <svg
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={iconPaths[name] || ''} />
    </svg>
  );
};

export default Icon;
