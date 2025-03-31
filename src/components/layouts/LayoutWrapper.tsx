import React, { ReactNode } from 'react';

interface LayoutWrapperProps {
  children: ReactNode;
  className?: string;
}

const LayoutWrapper: React.FC<LayoutWrapperProps> = ({ children, className = '' }) => {
  return (
    <div className={`pt-16 md:pt-20 ${className}`}>
      {children}
    </div>
  );
};

export default LayoutWrapper;
