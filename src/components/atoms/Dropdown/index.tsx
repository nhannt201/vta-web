import React, { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { formStyles } from "@/styles/formStyles";

interface DropdownProps {
  triggerElement: React.ReactNode;
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
  contentClassName?: string;
  chevronClassName?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  triggerElement,
  children,
  isOpen,
  onToggle,
  className = "",
  contentClassName = "",
  chevronClassName = "",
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

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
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
