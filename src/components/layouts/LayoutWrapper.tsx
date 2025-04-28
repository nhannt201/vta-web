import React, { ReactNode } from 'react';

interface LayoutWrapperProps {
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

const LayoutWrapper: React.FC<LayoutWrapperProps> = ({
  children,
  className = '',
  noPadding = false,
}) => {
  return (
    <div
      className={`pt-16 md:pt-20 ${
        noPadding ? '' : 'px-4 sm:px-6 lg:px-8'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default LayoutWrapper;
