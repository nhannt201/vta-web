'use client';
import React, { useState, useEffect } from 'react';
import {
  PaperAirplaneIcon,
  PhoneIcon,
  ArrowPathRoundedSquareIcon,
  ArrowLongRightIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion'; // Import motion from framer-motion
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import FlightSearchForm from '@/components/molecules/SearchForm/FlightSearchFormV2';
import HotelSearchForm from '@/components/molecules/SearchForm/HotelSearchForm';
import TourSearchForm from '@/components/molecules/SearchForm/TourSearchForm';
import useModalStore from '@/store/useModalStore';

const MobileHomeSearchBottomNav: React.FC = () => {
  const [activeModal, setActiveModal] = useState<
    'flight' | 'hotel' | 'tour' | null
  >(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isExtremelySmallScreen, setIsExtremelySmallScreen] = useState(false);
  // Add state for trip type
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');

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

  // Handle tab changes for trip type
  const handleTripTypeChange = (type: 'roundtrip' | 'oneway') => {
    if (type !== tripType) {
      setTripType(type);
    }
  };

  // Generate tab button class based on active state
  const getTabClass = (type: 'roundtrip' | 'oneway') => {
    return `cursor-pointer relative py-1.5 px-2 sm:px-4 font-medium text-xs rounded-xl transition-all duration-200 flex-1 
      ${tripType === type
        ? `bg-blue-600 text-white shadow-md`
        : 'text-gray-600 hover:bg-gray-200 hover:text-blue-600 group'
      }`;
  };

  // Don't render if not visible (mobile screens)
  if (!isVisible) {
    return null;
  }

  return (
    <>      {/* Bottom navigation bar - updated with light theme to match header */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 flex divide-x divide-gray-200 lg:hidden pb-2"
        initial={{ y: 100 }} // Start position below the screen
        animate={{ y: 0 }} // End position at normal position
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
          duration: 0.4,
        }}
      >
        <button
          onClick={() => setActiveModal('flight')}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors"
        >
          <PaperAirplaneIcon className="h-5 w-5 mb-1 text-gray-700" />
          {!isExtremelySmallScreen && <span>Vé máy bay</span>}
        </button>

        {/* <button
          onClick={() => setActiveModal('hotel')}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors"
        >
          <BuildingOfficeIcon className="h-5 w-5 mb-1 text-gray-700" />
          {!isExtremelySmallScreen && <span>Khách sạn</span>}
        </button>

        <button
          onClick={() => setActiveModal('tour')}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors"
        >
          <GlobeAsiaAustraliaIcon className="h-5 w-5 mb-1 text-gray-700" />
          {!isExtremelySmallScreen && <span>Tour du lịch</span>}
        </button> */}

        <button
          onClick={handleContactClick}
          className="flex-1 py-3 flex flex-col items-center justify-center text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition-colors"
        >
          <PhoneIcon className="h-5 w-5 mb-1 text-gray-700" />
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
          {/* Trip Type Tabs */}
          <div className="flex flex-wrap bg-gray-100 p-1 rounded-2xl mb-4">
            {/* Roundtrip Tab */}
            <button
              className={getTabClass('roundtrip')}
              onClick={() => handleTripTypeChange('roundtrip')}
            >
              <div className="flex items-center justify-center">
                <ArrowPathRoundedSquareIcon className="h-3.5 w-3.5 mr-1.5" />
                Khứ hồi
              </div>
              {tripType !== 'roundtrip' && (
                <div
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-400 
                  w-0 group-hover:w-1/3 opacity-0 group-hover:opacity-100 transition-all duration-200"
                ></div>
              )}
            </button>

            {/* One-way Tab */}
            <button
              className={getTabClass('oneway')}
              onClick={() => handleTripTypeChange('oneway')}
            >
              <div className="flex items-center justify-center">
                <ArrowLongRightIcon className="h-3.5 w-3.5 mr-1.5" />
                Một chiều
              </div>
              {tripType !== 'oneway' && (
                <div
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-400 
                  w-0 group-hover:w-1/3 opacity-0 group-hover:opacity-100 transition-all duration-200"
                ></div>
              )}
            </button>
          </div>

          <FlightSearchForm tripType={tripType} />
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
