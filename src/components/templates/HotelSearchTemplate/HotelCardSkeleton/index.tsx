'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HotelCardSkeleton: React.FC = () => {
  // Use React state instead of Math.random() directly in the JSX
  const [showDiscount, setShowDiscount] = useState(false);
  const [showOriginalPrice, setShowOriginalPrice] = useState(false);

  // Set the random states after component mounts on client side
  useEffect(() => {
    setShowDiscount(Math.random() > 0.5);
    setShowOriginalPrice(Math.random() > 0.5);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 animate-pulse"
    >
      {/* Image section with location overlay */}
      <div className="relative h-48">
        <div className="w-full h-full bg-gray-200"></div>

        {/* Location overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-500/30 to-transparent p-3">
          <div className="flex items-center">
            <div className="h-4 w-4 bg-gray-300 rounded-full mr-1 flex-shrink-0"></div>
            <div className="h-4 bg-gray-300 rounded w-24"></div>
          </div>
        </div>

        {/* Star rating - top right */}
        <div className="absolute top-2 right-2 bg-gray-300 px-2 py-1 rounded-lg flex items-center w-14 h-6">
          {/* Removed yellow bg-yellow-300 color to make it consistent */}
        </div>

        {/* Discount tag - shown based on state instead of inline Math.random() */}
        {showDiscount && (
          <div className="absolute top-2 left-2 bg-gray-300 w-12 h-6 rounded"></div>
        )}
      </div>

      {/* Content section */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Hotel title */}
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>

        {/* Guest capacity - the only info shown now */}
        <div className="mb-4 flex-grow">
          <div className="flex items-center">
            <div className="h-4 w-4 bg-gray-300 rounded-full mr-1 flex-shrink-0"></div>
            <div className="h-4 bg-gray-200 rounded w-28"></div>
          </div>
        </div>

        {/* Price - with responsive design */}
        <div className="mb-3">
          <div className="flex flex-wrap items-center">
            <div className="h-6 bg-gray-300 rounded w-20 mr-2"></div>
            {showOriginalPrice && (
              <div className="h-4 bg-gray-200 rounded w-16 mr-1"></div>
            )}
            <div className="h-3 bg-gray-200 rounded w-10"></div>
          </div>
        </div>

        {/* Button - full width */}
        <div className="h-9 bg-gray-300 rounded-lg w-full shadow-sm"></div>
      </div>
    </motion.div>
  );
};

export default HotelCardSkeleton;
