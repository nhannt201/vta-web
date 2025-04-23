'use client';
import React, { useState, useEffect } from 'react';
import {
  PaperAirplaneIcon,
  BuildingOfficeIcon,
  GlobeAsiaAustraliaIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion'; // Import motion from framer-motion
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import FlightSearchForm from '@/components/molecules/SearchForm/FlightSearchForm';
import HotelSearchForm from '@/components/molecules/SearchForm/HotelSearchForm';
import TourSearchForm from '@/components/molecules/SearchForm/TourSearchForm';
import useModalStore from '@/store/useModalStore';

const MobileHomeSearchBottomNav: React.FC = () => {
  const [activeModal, setActiveModal] = useState<
    'flight' | 'hotel' | 'tour' | null
  >(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isExtremelySmallScreen, setIsExtremelySmallScreen] = useState(false);

  const setButtonsPosition = useModalStore(state => state.setButtonsPosition);
  const setModalOpen = useModalStore(state => state.setModalOpen);
  const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

  // Set buttons position to top when this component is mounted (visible)
  useEffect(() => {
    const checkVisibility = () => {
      const shouldBeVisible = window.innerWidth < 1024;
      setIsVisible(shouldBeVisible);

      // Check for extremely small screens (< 320px)
      setIsExtremelySmallScreen(window.innerWidth < 320);

      // Set buttons position to top when visible on mobile
      if (shouldBeVisible) {
        setButtonsPosition('top');
        // Hide fixed buttons when this component is visible
        setShowFixedButtons(false);
      } else {
        // Show fixed buttons on desktop
        setShowFixedButtons(true);
      }
    };

    // Check on mount and window resize
    checkVisibility();
    window.addEventListener('resize', checkVisibility);

    return () => {
      window.removeEventListener('resize', checkVisibility);
      // Reset when unmounted
      setShowFixedButtons(true);
    };
  }, [setButtonsPosition, setShowFixedButtons]);

  // Update modal state when activeModal changes
  useEffect(() => {
    setModalOpen(activeModal !== null);
  }, [activeModal, setModalOpen]);

  const closeModal = () => {
    setActiveModal(null);
  };

  // Handle contact button click - show the fixed buttons menu
  const handleContactClick = () => {
    useModalStore.getState().openContactMenu();
  };

  // Don't render if not visible (mobile screens)
  if (!isVisible) {
    return null;
  }

  return (
    <>
      {/* Bottom navigation bar - updated with dark theme to match header */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 shadow-lg z-50 flex divide-x divide-gray-700 lg:hidden"
        initial={{ y: 100 }} // Start position below the screen
        animate={{ y: 0 }} // End position at normal position
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
          duration: 0.4
        }}
      >
        <button
          onClick={() => setActiveModal('flight')}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
        >
          <PaperAirplaneIcon className="h-5 w-5 mb-1" />
          {!isExtremelySmallScreen && <span>Vé máy bay</span>}
        </button>

        {/* <button
          onClick={() => setActiveModal('hotel')}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
        >
          <BuildingOfficeIcon className="h-5 w-5 mb-1" />
          {!isExtremelySmallScreen && <span>Khách sạn</span>}
        </button>

        <button
          onClick={() => setActiveModal('tour')}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
        >
          <GlobeAsiaAustraliaIcon className="h-5 w-5 mb-1" />
          {!isExtremelySmallScreen && <span>Tour du lịch</span>}
        </button> */}

        <button
          onClick={handleContactClick}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
        >
          <PhoneIcon className="h-5 w-5 mb-1" />
          {!isExtremelySmallScreen && <span>Liên hệ</span>}
        </button>
      </motion.div>

      {/* Search modals */}
      <SlideUpModal
        isOpen={activeModal === 'flight'}
        onClose={closeModal}
        title="Tìm kiếm vé máy bay"
        height="auto"
      >
        <div className="p-5 pt-2">
          <FlightSearchForm showTripType />
        </div>
      </SlideUpModal>

      <SlideUpModal
        isOpen={activeModal === 'hotel'}
        onClose={closeModal}
        title="Tìm khách sạn"
        height="auto"
      >
        <div className="p-5 pt-2">
          <HotelSearchForm />
        </div>
      </SlideUpModal>

      <SlideUpModal
        isOpen={activeModal === 'tour'}
        onClose={closeModal}
        title="Tìm tour du lịch"
        height="auto"
      >
        <div className="p-5 pt-2">
          <TourSearchForm />
        </div>
      </SlideUpModal>
    </>
  );
};

export default MobileHomeSearchBottomNav;
