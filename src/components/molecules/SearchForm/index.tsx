'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowPathRoundedSquareIcon,
  ArrowLongRightIcon,
} from '@heroicons/react/24/outline';
import FlyingMask from '../../molecules/FlyingMask';

// Dùng V2 để trả trực tiếp về trang dùng plugin của datacom
import FlightSearchForm from './FlightSearchFormV2';

// Main SearchForm component that serves as a container for the form variants
const SearchForm = () => {
  const [tripType, setTripType] = useState<'roundtrip' | 'oneway'>('roundtrip');
  const [isDesktop, setIsDesktop] = useState(false);
  const [isShortScreen, setIsShortScreen] = useState(false);

  // Use useMemo to prevent unnecessary re-rendering of form components
  const flightForm = useMemo(
    () => <FlightSearchForm tripType={tripType} />,
    [tripType],
  );

  // Check if the screen is desktop-sized and if height is too short
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
      setIsShortScreen(window.innerHeight <= 660);
    };

    // Initial check
    checkScreenSize();

    // Add event listener
    window.addEventListener('resize', checkScreenSize);

    // Cleanup
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Prevent default scrolling behavior when dropdowns are toggled
  const handleDropdownClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  // Handle tab changes
  const handleTabChange = (type: 'roundtrip' | 'oneway') => {
    if (type !== tripType) {
      setTripType(type);
    }
  };

  // Generate tab button class based on active state
  const getTabClass = (type: 'roundtrip' | 'oneway') => {
    return `cursor-pointer relative py-1.5 sm:py-2 px-2 sm:px-4 md:px-5 font-medium text-[10px] sm:text-xs rounded-xl transition-all duration-200 flex-1 
      ${tripType === type
        ? `bg-blue-600 text-white shadow-md`
        : 'text-gray-600 hover:bg-gray-200 hover:text-blue-600 group'
      }`;
  };

  return (
    <div className="relative">
      {/* Flying airplane and clouds animation - only visible on desktop and when screen is tall enough */}
      {isDesktop && !isShortScreen && (
        <>
          {/* Cloud 1 - Behind the plane */}
          <div
            className="absolute -top-50 lg:-top-40 xl:-top-50 -left-50 z-[1]"
            style={{ pointerEvents: 'none' }}
          >
            <FlyingMask
              imagePath="/images/herosection/top-cloud.png"
              width={250}
              height={140}
              customAnimation={{
                x: ['0%', '5%', '10%', '5%', '0%'],
                y: ['0%', '2%', '0%', '-2%', '0%'],
                rotate: [0, 1, 0, -1, 0],
                duration: 50,
              }}
            />
          </div>

          {/* Airplane animation - in the middle layer */}
          <div
            className="absolute -top-65 lg:-top-55 xl:-top-65 -left-10 z-[2]"
            style={{ pointerEvents: 'none' }}
          >
            <FlyingMask
              imagePath="/images/herosection/plane.png"
              direction="right"
              width={230}
              height={320}
              customAnimation={{
                x: ['0%', '10%', '20%', '25%', '20%', '10%', '0%'],
                y: ['0%', '-2%', '0%', '2%', '0%'],
                rotate: [-2, 0, 2, 0, -2],
                duration: 60,
              }}
            />
          </div>
          {/* Cloud 2 - In front but positioned to not fully cover the plane */}
          <div
            className="absolute -top-25 lg:-top-15 xl:-top-25 left-45 z-[3]"
            style={{ pointerEvents: 'none' }}
          >
            <FlyingMask
              imagePath="/images/herosection/bottom-cloud.png"
              width={130}
              height={90}
              customAnimation={{
                x: ['0%', '10%', '15%', '8%', '0%'],
                y: ['0%', '-3%', '0%', '15%', '25%', '0%'],
                rotate: [0, -8, 0, 1, 0],
                duration: 75,
              }}
            />
          </div>

          {/* Cloud 3 */}
          <div
            className="absolute -top-25 lg:-top-15 xl:-top-25 -left-20 z-[3]"
            style={{ pointerEvents: 'none' }}
          >
            <FlyingMask
              imagePath="/images/herosection/bottom-cloud.png"
              width={140}
              height={90}
              customAnimation={{
                x: ['0%', '10%', '15%', '8%', '0%'],
                y: ['0%', '-3%', '0%', '15%', '0%'],
                rotate: [-15, -8, 0, 1, 0],
                duration: 65,
              }}
            />
          </div>
        </>
      )}

      {/* Search Type Tabs */}
      {/* <div className="flex flex-wrap bg-gray-100 p-1 rounded-2xl mb-4 sm:mb-5"> */}
      {/* Flight Tab */}
      {/* <button
            className={getTabClass('flight')}
            onClick={() => handleTabChange('flight')}
          >
            <div className="flex items-center justify-center">
              <PaperAirplaneIcon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
              Vé máy bay
            </div>
            {searchType !== 'flight' && (
              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-400 
                w-0 group-hover:w-1/3 opacity-0 group-hover:opacity-100 transition-all duration-200"
              ></div>
            )}
          </button> */}

      {/* Hotel Tab */}
      {/* <button
            className={getTabClass('hotel')}
            onClick={() => handleTabChange('hotel')}
          >
            <div className="flex items-center justify-center">
              <BuildingOfficeIcon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
              Khách sạn
            </div>
            {searchType !== 'hotel' && (
              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-400 
                w-0 group-hover:w-1/3 opacity-0 group-hover:opacity-100 transition-all duration-200"
              ></div>
            )}
          </button> */}

      {/* Tour Tab */}
      {/* <button
            className={getTabClass('tour')}
            onClick={() => handleTabChange('tour')}
          >
            <div className="flex items-center justify-center">
              <GlobeAsiaAustraliaIcon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
              Tour du lịch
            </div>
            {searchType !== 'tour' && (
              <div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-blue-400 
                w-0 group-hover:w-1/3 opacity-0 group-hover:opacity-100 transition-all duration-200"
              ></div>
            )}
          </button> */}
      {/* </div> */}

      <motion.div
        className="bg-white rounded-xl shadow-xl p-3 sm:p-4 md:p-6 w-full max-w-5xl mx-auto relative z-[20]"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        onClick={handleDropdownClick}
      >
        {/* Trip Type Tabs */}
        <div className="flex flex-wrap bg-gray-100 p-1 rounded-2xl mb-4 sm:mb-5">
          {/* Roundtrip Tab */}
          <button
            className={getTabClass('roundtrip')}
            onClick={() => handleTabChange('roundtrip')}
          >
            <div className="flex items-center justify-center">
              <ArrowPathRoundedSquareIcon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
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
            onClick={() => handleTabChange('oneway')}
          >
            <div className="flex items-center justify-center">
              <ArrowLongRightIcon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" />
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

        {/* Tab Content with Simple Fade Animation */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={tripType}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="w-full"
            >
              {flightForm}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default SearchForm;