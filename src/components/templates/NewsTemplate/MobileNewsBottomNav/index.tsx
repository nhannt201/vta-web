'use client';
import React, { useState, useEffect } from 'react';
import {
  FireIcon,
  Squares2X2Icon,
  PhoneIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion'; // Import motion from framer-motion
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import useModalStore from '@/store/useModalStore';

interface MobileNewsBottomNavProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  categoryColors?: Record<string, string | null>; // Add category colors support
}

const MobileNewsBottomNav: React.FC<MobileNewsBottomNavProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
  categoryColors = {}, // Default to empty object
}) => {
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const setModalOpen = useModalStore(state => state.setModalOpen);
  const setButtonsPosition = useModalStore(state => state.setButtonsPosition);
  const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

  // Set buttons position to top when this component is mounted
  useEffect(() => {
    const checkVisibility = () => {
      const shouldBeVisible = window.innerWidth <= 1024;
      setIsVisible(shouldBeVisible);

      // Set buttons position to top when visible on mobile
      if (shouldBeVisible) {
        setButtonsPosition('top');
      }
    };

    // Check on mount and window resize
    checkVisibility();
    window.addEventListener('resize', checkVisibility);

    // Set showFixedButtons to false to hide the fixed buttons on news pages
    setShowFixedButtons(false);

    return () => {
      window.removeEventListener('resize', checkVisibility);
      // Reset when unmounted
      setShowFixedButtons(true);
    };
  }, [setButtonsPosition, setShowFixedButtons]);

  // Update modal state when category modal is opened/closed
  useEffect(() => {
    setModalOpen(isCategoryModalOpen);
  }, [isCategoryModalOpen, setModalOpen]);

  // Close the modal and set the selected category
  const handleCategorySelect = (category: string) => {
    onCategoryChange(category);
    setIsCategoryModalOpen(false);
  };

  // Handle contact button click - show the fixed buttons menu
  const handleContactClick = () => {
    // Update to directly use openContactMenu instead of setShowFixedButtonsMenu
    useModalStore.getState().openContactMenu();
  };

  // Don't render if not visible (larger screens)
  if (!isVisible) {
    return null;
  }

  // Function to get button style based on category color
  const getCategoryButtonStyle = (category: string) => {
    if (activeCategory === category) {
      const color = categoryColors[category];
      if (color) {
        return { backgroundColor: color, color: 'white' };
      }
      return {}; // Use default blue styling from className
    }
    return {};
  };

  return (
    <>
      {/* Bottom navigation bar - Height matched with MobileHotelSearchPanel */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-lg z-40"
        initial={{ y: 100 }} // Start position below the screen
        animate={{ y: 0 }} // End position at normal position
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
          duration: 0.4,
        }}
      >
        <div className="grid grid-cols-3 h-16 divide-x divide-gray-700">
          {/* Hot News */}
          <button
            onClick={() => onCategoryChange('Tin hot')}
            className={`flex flex-col items-center justify-center text-xs ${
              activeCategory === 'Tin hot'
                ? 'text-red-400'
                : 'text-gray-300 hover:text-white'
            } transition-colors`}
          >
            <FireIcon className="h-5 w-5 mb-1" />
            <span>Tin hot</span>
          </button>

          {/* Categories Button - Changed to show active category color */}
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className={`flex flex-col items-center justify-center text-xs ${
              activeCategory !== 'Tin hot'
                ? categoryColors[activeCategory]
                  ? 'text-blue-400'
                  : 'text-blue-400'
                : 'text-gray-300 hover:text-white'
            } transition-colors`}
            style={
              activeCategory !== 'Tin hot' && categoryColors[activeCategory]
                ? { color: categoryColors[activeCategory] }
                : {}
            }
          >
            <Squares2X2Icon className="h-5 w-5 mb-1" />
            <span>Danh mục</span>
          </button>

          {/* Contact button */}
          <button
            onClick={handleContactClick}
            className="flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white transition-colors"
          >
            <PhoneIcon className="h-5 w-5 mb-1" />
            <span>Liên hệ</span>
          </button>
        </div>
      </motion.div>

      {/* Categories Modal */}
      <SlideUpModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title="Chọn danh mục"
        height="medium"
      >
        <div className="flex flex-col h-full">
          <div className="flex-grow p-4 overflow-y-auto">
            <div className="grid grid-cols-2 gap-3">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`p-3 rounded-lg text-left transition-all ${
                    activeCategory === category
                      ? categoryColors[category]
                        ? 'text-white'
                        : 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                  style={getCategoryButtonStyle(category)}
                >
                  <span className="font-medium">{category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom fixed apply button for better UX */}
          <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
            <button
              onClick={() => setIsCategoryModalOpen(false)}
              className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg"
            >
              Đóng
            </button>
          </div>
        </div>
      </SlideUpModal>
    </>
  );
};

export default MobileNewsBottomNav;
