import React, { useState } from 'react';

import { motion } from 'framer-motion';
import { 
  PaperAirplaneIcon, 
  BuildingOfficeIcon, 
  GlobeAsiaAustraliaIcon,
} from '@heroicons/react/24/outline';
import { SearchFormContextProvider } from './SearchFormContext';

import FlightSearchForm from './FlightSearchForm';
import HotelSearchForm from './HotelSearchForm';
import TourSearchForm from './TourSearchForm';

interface SearchFormProps {
  showTripType?: boolean;
}

// Main SearchForm component that serves as a container for the form variants
const SearchForm = ({ showTripType = false }: SearchFormProps) => {
  const [searchType, setSearchType] = useState<'flight' | 'hotel' | 'tour'>('flight');
  
  // Add this function to prevent default scrolling behavior when dropdowns are toggled
  const handleDropdownClick = (e: React.MouseEvent) => {
    // Prevent event from bubbling up which might cause unwanted page scrolls
    e.stopPropagation();
  };

  return (
    <SearchFormContextProvider>
      <motion.div 
        className="bg-white rounded-xl shadow-xl p-3 sm:p-4 md:p-6 w-full max-w-5xl mx-auto"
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
              Tour du lịch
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
  );
};

export default SearchForm;
