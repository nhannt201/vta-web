import React, { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { 
  UserGroupIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';
import Button from '../../atoms/Button';
import DateRangePicker from '../../molecules/DateRangePicker';
import { useSearchForm, scrollIntoViewWithinContainer } from './SearchFormContext';
import { airports, Airport } from '@/config/site';

const TourSearchForm: React.FC = () => {
  const router = useRouter();
  const {
    tourDestination, setTourDestination,
    tourStartDate, setTourStartDate,
    tourEndDate, setTourEndDate,
    tourTravelers, setTourTravelers,
    openDropdown, toggleDropdown
  } = useSearchForm();
  
  // Local state for search term filtering
  const [tourSearchTerm, setTourSearchTerm] = useState<string>('');
  
  // Visibility states
  const [showTourDestinationSuggestions, setShowTourDestinationSuggestions] = useState<boolean>(false);
  
  // Refs for click outside detection
  const tourDestinationRef = useRef<HTMLDivElement>(null);
  const tourPassengersRef = useRef<HTMLDivElement>(null);
  
  // Handle search input changes
  const handleTourDestinationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTourDestination(value);
    setTourSearchTerm(value);
    setShowTourDestinationSuggestions(true);
  };
  
  // Filter functions for suggestions
  const getFilteredTourDestinations = (): Airport[] => {
    if (!tourSearchTerm.trim() || tourSearchTerm === tourDestination) {
      return airports;
    }
    
    return airports.filter(airport => 
      airport.city.toLowerCase().includes(tourSearchTerm.toLowerCase()) || 
      airport.country.toLowerCase().includes(tourSearchTerm.toLowerCase())
    );
  };
  
  // Selection handlers
  const isTourDestinationSelected = (airport: Airport): boolean => {
    return tourDestination === `${airport.city}, ${airport.country}`;
  };
  
  const selectTourDestination = (airport: Airport): void => {
    setTourDestination(airport.city + ', ' + airport.country);
    setTourSearchTerm('');
    setShowTourDestinationSuggestions(false);
  };
  
  // Handle date changes
  const handleTourDateChange = (startDate: Date, endDate?: Date) => {
    setTourStartDate(startDate);
    if (endDate) {
      setTourEndDate(endDate);
    }
  };
  
  // Travelers handler
  const handleTravelersChange = (change: number) => {
    const newValue = tourTravelers + change;
    if (newValue > 0 && newValue <= 20) {
      setTourTravelers(newValue);
    }
  };
  
  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (tourDestinationRef.current && !tourDestinationRef.current.contains(event.target as Node)) {
        setShowTourDestinationSuggestions(false);
      }
      
      if (tourPassengersRef.current && !tourPassengersRef.current.contains(event.target as Node) && openDropdown === 'tourPassengers') {
        toggleDropdown('tourPassengers');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown, toggleDropdown]);
  
  // Update the scrolling behavior for tour destinations
  useEffect(() => {
    if (showTourDestinationSuggestions) {
      const selectedItem = document.querySelector('.tour-destination-item.bg-blue-50');
      const container = document.querySelector('.tour-destination-suggestions-container');
      scrollIntoViewWithinContainer(selectedItem, container);
    }
  }, [showTourDestinationSuggestions]);
  
  // Form submit handler
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();
    
    router.push(`/tours/search-results?destination=${encodeURIComponent(tourDestination)}&startDate=${format(tourStartDate, 'yyyy-MM-dd')}&endDate=${format(tourEndDate, 'yyyy-MM-dd')}&travelers=${tourTravelers}`);
  };
  
  return (
    <form onSubmit={handleSearch} className="flex flex-col">
      {/* Tour destination input */}
      <div className="mb-2 sm:mb-4 relative" ref={tourDestinationRef}>
        <div className="relative">
          <MapPinIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            placeholder="Bạn muốn du lịch đến đâu?"
            value={tourDestination}
            onChange={handleTourDestinationSearch}
            onClick={() => setShowTourDestinationSuggestions(true)}
            autoComplete="off"
          />
          <ChevronDownIcon 
            className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${showTourDestinationSuggestions ? 'rotate-180' : ''}`} 
          />
        </div>
        {showTourDestinationSuggestions && (
          <div className="absolute z-30 mt-1 bg-white border border-gray-200 rounded-md shadow-lg w-full">
            <div className="tour-destination-suggestions-container max-h-48 sm:max-h-60 overflow-y-auto">
              {getFilteredTourDestinations().map((destination) => (
                <div
                  key={destination.code}
                  className={`tour-destination-item p-2 sm:p-3 hover:bg-gray-100 cursor-pointer ${isTourDestinationSelected(destination) ? 'bg-blue-50' : ''}`}
                  onClick={() => selectTourDestination(destination)}
                >
                  <div className="font-medium text-xs sm:text-sm">{destination.city}, {destination.country}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-6">
        {/* Tour dates */}
        <DateRangePicker 
          mode="range"
          startDate={tourStartDate}
          endDate={tourEndDate}
          onChange={handleTourDateChange}
          minDate={new Date()}
          startPlaceholder="Ngày bắt đầu"
          endPlaceholder="Ngày kết thúc"
        />
        
        {/* Travelers */}
        <div className="relative" ref={tourPassengersRef}>
          <div
            className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border rounded-lg cursor-pointer flex items-center"
            onClick={() => toggleDropdown('tourPassengers')}
          >
            <UserGroupIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2" />
            <span>{`${tourTravelers} du khách`}</span>
            <ChevronDownIcon className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${openDropdown === 'tourPassengers' ? 'rotate-180' : ''}`} />
          </div>
          
          {openDropdown === 'tourPassengers' && (
            <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-xs sm:text-sm">Du khách</div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${tourTravelers <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleTravelersChange(-1)}
                    disabled={tourTravelers <= 1}
                  >
                    <span className="text-xs sm:text-sm">-</span>
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">{tourTravelers}</span>
                  <button
                    type="button"
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${tourTravelers >= 20 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleTravelersChange(1)}
                    disabled={tourTravelers >= 20}
                  >
                    <span className="text-xs sm:text-sm">+</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Search button */}
      <div className="flex justify-center">
        <Button 
          type="submit" 
          className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-2 sm:py-3 px-4 sm:px-8 text-sm sm:text-base rounded-full shadow-md hover:shadow-lg transition-all w-full sm:w-auto sm:min-w-32 md:w-44"
        >
          <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          Tìm kiếm
        </Button>
      </div>
    </form>
  );
};

export default TourSearchForm;
