import React, { useState, useEffect, useRef } from 'react';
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
  const [isSticky, setIsSticky] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        const offset = navRef.current.getBoundingClientRect().top;
        setIsSticky(offset <= 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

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
    } else { return 'bg-gray-100 text-gray-700 hover:bg-gray-200'; }
  }; return (
    <div
      ref={navRef}
      className={`hidden md:block sticky top-0 z-30 bg-white ${isSticky ? 'rounded-b-2xl' : 'rounded-2xl'
        } shadow-md overflow-hidden mb-6 transition-all duration-300`}
    >
      <div className="px-4 py-3">
        {/* Category Pills */}
        <div className="flex overflow-x-auto hide-scrollbar gap-1.5 sm:gap-2">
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
