import React, { useRef, useEffect } from 'react';

interface DropdownProps {
  triggerElement: React.ReactNode;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  triggerElement,
  children,
  isOpen,
  onToggle,
  className = '',
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Xử lý click bên ngoài để đóng dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        if (isOpen) {
          onToggle();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onToggle]);

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div onClick={onToggle} className="cursor-pointer">
        {triggerElement}
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          {children}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
