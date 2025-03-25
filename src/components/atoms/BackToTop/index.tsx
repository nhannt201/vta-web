'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUpIcon } from '@heroicons/react/24/outline';

interface BackToTopProps {
  threshold?: number; // Number of pixels to scroll before showing button
  showLabel?: boolean; // Whether to show text label beside icon
  position?: 'right' | 'left'; // Position on the screen
  className?: string; // Additional custom styling
}

const BackToTop: React.FC<BackToTopProps> = ({
  threshold = 300,
  showLabel = false,
  position = 'right',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  // Show/hide button based on scroll position
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > threshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, [threshold]);

  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Determine position classes
  const positionClasses = position === 'left' 
    ? 'left-6' 
    : 'right-6';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          aria-label="Về đầu trang"
          onClick={scrollToTop}
          className={`cursor-pointer fixed bottom-6 ${positionClasses} z-50 flex items-center justify-center rounded-full bg-blue-600 p-3 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all ${className}`}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronUpIcon className="h-4 w-4" />
          {showLabel && <span className="ml-2 font-medium">Lên đầu trang</span>}
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
