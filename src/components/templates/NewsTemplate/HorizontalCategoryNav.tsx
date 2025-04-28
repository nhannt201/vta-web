import React from 'react';
import { motion } from 'framer-motion';
import { FireIcon } from '@heroicons/react/24/outline';

interface HorizontalCategoryNavProps {
  categories: Array<{ name: string; color?: string | null }>;
  activeCategory: string;
  onCategoryClick: (category: string) => void;
}

const HorizontalCategoryNav: React.FC<HorizontalCategoryNavProps> = ({
  categories,
  activeCategory,
  onCategoryClick,
}) => {
  // Function to determine button style based on active state and category color
  const getCategoryStyle = (
    categoryName: string,
    categoryColor: string | null | undefined,
  ) => {
    if (activeCategory === categoryName) {
      if (categoryName === 'Tin hot') {
        return 'bg-red-600 text-white';
      } else {
        // Use the category color if available, otherwise default to blue
        return categoryColor
          ? `bg-[${categoryColor}] text-white`
          : 'bg-blue-600 text-white';
      }
    } else {
      return 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    }
  };

  return (
    <div className="hidden md:block sticky top-[64px] md:top-[80px] bg-white z-30 py-4 border-b border-gray-200">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        {/* Category Pills */}
        <div className="flex overflow-x-auto hide-scrollbar gap-1.5 sm:gap-2 -mx-1 px-1">
          {categories.map(category => (
            <motion.button
              key={category.name}
              onClick={() => onCategoryClick(category.name)}
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer flex items-center whitespace-nowrap px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-shrink-0 
                ${getCategoryStyle(category.name, category.color)}`}
              style={
                activeCategory === category.name &&
                category.name !== 'Tin hot' &&
                category.color &&
                !category.color.startsWith('bg-')
                  ? { backgroundColor: category.color }
                  : {}
              }
            >
              {category.name === 'Tin hot' && (
                <FireIcon className="h-3.5 w-3.5 mr-1.5 text-yellow-400" />
              )}
              {category.name}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorizontalCategoryNav;
