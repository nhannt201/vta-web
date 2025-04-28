'use client';
import React from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import Dropdown from '@/components/atoms/Dropdown';

interface IconDropdownProps {
  icon: React.ReactNode;
  value: string | React.ReactNode;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

const IconDropdown: React.FC<IconDropdownProps> = ({
  icon,
  value,
  children,
  isOpen,
  onToggle,
  className = '',
}) => {
  // Trigger element với icon và value - giữ nguyên style từ HotelSearchForm
  const triggerElement = (
    <div
      className={`w-full pl-10 border rounded-lg py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer bg-white flex items-center ${className}`}
    >
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        {icon}
      </div>
      <span className="block truncate">{value}</span>
      <ChevronDownIcon
        className={`h-5 w-5 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
          isOpen ? 'rotate-180' : ''
        }`}
      />
    </div>
  );

  return (
    <Dropdown
      triggerElement={triggerElement}
      isOpen={isOpen}
      onToggle={onToggle}
    >
      {children}
    </Dropdown>
  );
};

export default IconDropdown;
