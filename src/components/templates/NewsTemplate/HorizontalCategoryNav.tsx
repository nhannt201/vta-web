import React from 'react';
import { motion } from 'framer-motion';
import { FireIcon } from '@heroicons/react/24/outline';

interface HorizontalCategoryNavProps {
  categories: string[];
  activeCategory: string;
  onCategoryClick: (category: string) => void;
}

const HorizontalCategoryNav: React.FC<HorizontalCategoryNavProps> = ({
  categories,
  activeCategory,
  onCategoryClick,
}) => {
  return (
    <div className="hidden md:block sticky top-[64px] md:top-[80px] bg-white z-30 py-4 border-b border-gray-200">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        {/* Category Pills */}
        <div className="flex overflow-x-auto hide-scrollbar gap-1.5 sm:gap-2 -mx-1 px-1">
          {categories.map(category => (
            <motion.button
              key={category}
              onClick={() => onCategoryClick(category)}
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer flex items-center whitespace-nowrap px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-shrink-0 ${activeCategory === category
                ? category === 'Tin hot'
                  ? 'bg-red-600 text-white'
                  : 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              {category === 'Tin hot' && (
                <FireIcon className="h-3.5 w-3.5 mr-1.5 text-yellow-400" />
              )}
              {category}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorizontalCategoryNav;
