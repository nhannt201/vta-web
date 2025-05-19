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
      className={`pt-2 md:pt-4 ${noPadding ? '' : 'px-4 md:px-8 lg:px-12 xl:px-16 max-w-screen-xl mx-auto'
        } ${className}`}
    >
      {children}
    </div>
  );
};

export default LayoutWrapper;
