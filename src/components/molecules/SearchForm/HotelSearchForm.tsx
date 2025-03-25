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

const HotelSearchForm: React.FC = () => {
  const router = useRouter();
  const {
    hotelLocation, setHotelLocation,
    checkInDate, setCheckInDate,
    checkOutDate, setCheckOutDate,
    rooms, setRooms,
    guests, setGuests,
    openDropdown, toggleDropdown
  } = useSearchForm();
  
  // Local state for search term filtering
  const [hotelSearchTerm, setHotelSearchTerm] = useState<string>('');
  
  // Visibility states
  const [showHotelLocationSuggestions, setShowHotelLocationSuggestions] = useState<boolean>(false);
  
  // Refs for click outside detection
  const hotelLocationRef = useRef<HTMLDivElement>(null);
  const hotelPassengersRef = useRef<HTMLDivElement>(null);
  
  // Handle search input changes
  const handleHotelLocationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHotelLocation(value);
    setHotelSearchTerm(value);
    setShowHotelLocationSuggestions(true);
  };
  
  // Filter functions for suggestions
  const getFilteredHotelLocations = (): Airport[] => {
    if (!hotelSearchTerm.trim() || hotelSearchTerm === hotelLocation) {
      return airports;
    }
    
    return airports.filter(airport => 
      airport.city.toLowerCase().includes(hotelSearchTerm.toLowerCase()) || 
      airport.country.toLowerCase().includes(hotelSearchTerm.toLowerCase())
    );
  };
  
  // Selection handlers
  const isHotelLocationSelected = (airport: Airport): boolean => {
    return hotelLocation === `${airport.city}, ${airport.country}`;
  };
  
  const selectHotelLocation = (airport: Airport): void => {
    setHotelLocation(airport.city + ', ' + airport.country);
    setHotelSearchTerm('');
    setShowHotelLocationSuggestions(false);
  };
  
  // Handle date changes
  const handleHotelDateChange = (checkIn: Date, checkOut?: Date) => {
    setCheckInDate(checkIn);
    if (checkOut) {
      setCheckOutDate(checkOut);
    }
  };
  
  // Room and guest handlers
  const handleRoomChange = (change: number) => {
    const newValue = rooms + change;
    if (newValue > 0 && newValue <= 5) {
      setRooms(newValue);
    }
  };
  
  const handleGuestChange = (change: number) => {
    const newValue = guests + change;
    if (newValue > 0 && newValue <= 10) {
      setGuests(newValue);
    }
  };
  
  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (hotelLocationRef.current && !hotelLocationRef.current.contains(event.target as Node)) {
        setShowHotelLocationSuggestions(false);
      }
      
      if (hotelPassengersRef.current && !hotelPassengersRef.current.contains(event.target as Node) && openDropdown === 'hotelPassengers') {
        toggleDropdown('hotelPassengers');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openDropdown, toggleDropdown]);
  
  // Update the scrolling behavior for hotel locations
  useEffect(() => {
    if (showHotelLocationSuggestions) {
      const selectedItem = document.querySelector('.hotel-location-item.bg-blue-50');
      const container = document.querySelector('.hotel-location-suggestions-container');
      scrollIntoViewWithinContainer(selectedItem, container);
    }
  }, [showHotelLocationSuggestions]);
  
  // Form submit handler
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();
    
    router.push(`/hotels/search-results?location=${encodeURIComponent(hotelLocation)}&checkIn=${format(checkInDate, 'yyyy-MM-dd')}&checkOut=${format(checkOutDate, 'yyyy-MM-dd')}&rooms=${rooms}&guests=${guests}`);
  };
  
  return (
    <form onSubmit={handleSearch} className="flex flex-col">
      {/* Hotel location input */}
      <div className="mb-2 sm:mb-4 relative" ref={hotelLocationRef}>
        <div className="relative">
          <MapPinIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            placeholder="Thành phố, địa điểm hoặc tên khách sạn"
            value={hotelLocation}
            onChange={handleHotelLocationSearch}
            onClick={() => setShowHotelLocationSuggestions(true)}
            autoComplete="off"
          />
          <ChevronDownIcon 
            className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${showHotelLocationSuggestions ? 'rotate-180' : ''}`} 
          />
        </div>
        {showHotelLocationSuggestions && (
          <div className="absolute z-30 mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-48 sm:max-h-60 overflow-hidden w-full">
            <div className="hotel-location-suggestions-container max-h-48 sm:max-h-60 overflow-y-auto">
              {getFilteredHotelLocations().map((location) => (
                <div
                  key={location.code}
                  className={`hotel-location-item p-2 sm:p-3 hover:bg-gray-100 cursor-pointer ${isHotelLocationSelected(location) ? 'bg-blue-50' : ''}`}
                  onClick={() => selectHotelLocation(location)}
                >
                  <div className="font-medium text-xs sm:text-sm">{location.city}, {location.country}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-6">
        {/* Check-in/check-out dates */}
        <DateRangePicker 
          mode="range"
          startDate={checkInDate}
          endDate={checkOutDate}
          onChange={handleHotelDateChange}
          minDate={new Date()}
          startPlaceholder="Nhận phòng"
          endPlaceholder="Trả phòng"
        />
        
        {/* Rooms & Guests */}
        <div className="relative" ref={hotelPassengersRef}>
          <div
            className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border rounded-lg cursor-pointer flex items-center"
            onClick={() => toggleDropdown('hotelPassengers')}
          >
            <UserGroupIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2" />
            <span>{`${rooms} phòng, ${guests} khách`}</span>
            <ChevronDownIcon className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${openDropdown === 'hotelPassengers' ? 'rotate-180' : ''}`} />
          </div>
          
          {openDropdown === 'hotelPassengers' && (
            <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg p-3 sm:p-4">
              {/* Rooms */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div>
                  <div className="font-medium text-xs sm:text-sm">Phòng</div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${rooms <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleRoomChange(-1)}
                    disabled={rooms <= 1}
                  >
                    <span className="text-xs sm:text-sm">-</span>
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">{rooms}</span>
                  <button
                    type="button"
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${rooms >= 5 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleRoomChange(1)}
                    disabled={rooms >= 5}
                  >
                    <span className="text-xs sm:text-sm">+</span>
                  </button>
                </div>
              </div>
              
              {/* Guests */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-xs sm:text-sm">Số khách</div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${guests <= 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleGuestChange(-1)}
                    disabled={guests <= 1}
                  >
                    <span className="text-xs sm:text-sm">-</span>
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">{guests}</span>
                  <button
                    type="button"
                    className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center ${guests >= 10 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:bg-gray-100'}`}
                    onClick={() => handleGuestChange(1)}
                    disabled={guests >= 10}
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

export default HotelSearchForm;
