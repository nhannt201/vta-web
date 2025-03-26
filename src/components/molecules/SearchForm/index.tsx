import React, { useState, useEffect } from 'react';

import { motion } from 'framer-motion';
import { 
  PaperAirplaneIcon, 
  BuildingOfficeIcon, 
  GlobeAsiaAustraliaIcon,
} from '@heroicons/react/24/outline';
import { SearchFormContextProvider } from './SearchFormContext';
import FlyingMask from '../../molecules/FlyingMask';

import FlightSearchForm from './FlightSearchForm';
import HotelSearchForm from './HotelSearchForm';
import TourSearchForm from './TourSearchForm';

interface SearchFormProps {
  showTripType?: boolean;
}

// Main SearchForm component that serves as a container for the form variants
const SearchForm = ({ showTripType = false }: SearchFormProps) => {
  const [searchType, setSearchType] = useState<'flight' | 'hotel' | 'tour'>('flight');
  const [isDesktop, setIsDesktop] = useState(false);
  
  // Check if the screen is desktop-sized
  useEffect(() => {
    const checkIfDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    // Initial check
    checkIfDesktop();
    
    // Add event listener
    window.addEventListener('resize', checkIfDesktop);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkIfDesktop);
  }, []);
  
  // Add this function to prevent default scrolling behavior when dropdowns are toggled
  const handleDropdownClick = (e: React.MouseEvent) => {
    // Prevent event from bubbling up which might cause unwanted page scrolls
    e.stopPropagation();
  };

  return (
    <div className="relative">
      {/* Flying airplane and clouds animation - only on desktop */}
      {isDesktop && (
        <>
          {/* Cloud 1 - Behind the plane */}
          <div className="absolute -top-50 -left-50 z-[1]" style={{ pointerEvents: 'none' }}>
            <FlyingMask 
              imagePath="/images/herosection/top-cloud.png"
              width={250}
              height={140}
              customAnimation={{
                x: ['0%', '5%', '10%', '5%', '0%'],
                y: ['0%', '2%', '0%', '-2%', '0%'],
                rotate: [0, 1, 0, -1, 0],
                duration: 50
              }}
            />
          </div>
          
          {/* Airplane animation - in the middle layer */}
          <div className="absolute -top-65 -left-10 z-[2]" style={{ pointerEvents: 'none' }}>
            <FlyingMask 
              imagePath="/images/herosection/plane.png"
              direction="right"
              width={230}
              height={320}
              customAnimation={{
                x: ['0%', '10%', '20%', '25%', '20%', '10%', '0%'],
                y: ['0%', '-2%', '0%', '2%', '0%'],
                rotate: [-2, 0, 2, 0, -2],
                duration: 60
              }}
            />
          </div>
          
          {/* Cloud 2 - In front but positioned to not fully cover the plane */}
          <div className="absolute -top-25 left-45 z-[3]" style={{ pointerEvents: 'none' }}>
            <FlyingMask 
              imagePath="/images/herosection/bottom-cloud.png"
              width={130}
              height={90}
              customAnimation={{
                x: ['0%', '10%', '15%', '8%', '0%'],
                y: ['0%', '-3%', '0%', '15%', '25%', '0%'],
                rotate: [0, -8, 0, 1, 0],
                duration: 75
              }}
            />  
          </div>


            {/* Cloud 3 */}
            <div className="absolute -top-25 -left-20 z-[3]" style={{ pointerEvents: 'none' }}>
                  <FlyingMask 
                    imagePath="/images/herosection/bottom-cloud.png"
                    width={140}
                    height={90}
                    customAnimation={{
                      x: ['0%', '10%', '15%', '8%', '0%'],
                      y: ['0%', '-3%', '0%', '15%', '0%'],
                      rotate: [-15, -8, 0, 1, 0],
                      duration: 65
                    }}
                  />
                </div>
           
        </>
      )}
      
      <SearchFormContextProvider>
        <motion.div 
          className="bg-white rounded-xl shadow-xl p-3 sm:p-4 md:p-6 w-full max-w-5xl mx-auto relative z-[4]"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          onClick={handleDropdownClick}
        >
          {/* Search Type Tabs - Improved for small screens */}
          <div className="flex flex-wrap border-b mb-4 sm:mb-6">
            <button
              className={`pb-2 sm:pb-3 px-2 sm:px-4 md:px-6 font-medium text-xs sm:text-sm ${searchType === 'flight' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
              onClick={() => setSearchType('flight')}
            >
              <div className="flex items-center">
                <PaperAirplaneIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Vé máy bay
              </div>
            </button>
            <button
              className={`pb-2 sm:pb-3 px-2 sm:px-4 md:px-6 font-medium text-xs sm:text-sm ${searchType === 'hotel' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
              onClick={() => setSearchType('hotel')}
            >
              <div className="flex items-center">
                <BuildingOfficeIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Khách sạn
              </div>
            </button>
            <button
              className={`pb-2 sm:pb-3 px-2 sm:px-4 md:px-6 font-medium text-xs sm:text-sm ${searchType === 'tour' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600'}`}
              onClick={() => setSearchType('tour')}
            >
              <div className="flex items-center">
                <GlobeAsiaAustraliaIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Tour
              </div>
            </button>
          </div>
          
          <div className="relative">
            {searchType === 'flight' && <FlightSearchForm showTripType={showTripType} />}
            {searchType === 'hotel' && <HotelSearchForm />}
            {searchType === 'tour' && <TourSearchForm />}
          </div>
        </motion.div>
      </SearchFormContextProvider>
    </div>
  );
};

export default SearchForm;
