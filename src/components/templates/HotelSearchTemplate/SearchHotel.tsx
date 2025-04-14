import React, { useState, useEffect, useRef } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import LocationInput from '@/components/molecules/LocationInput';
import RoomsGuestPicker from '@/components/molecules/RoomsGuestPicker';


// Import custom hooks
import useHotelSearchParams from './useHotelSearchParams';
import useHotelFiltering from './useHotelFiltering';

interface SearchHotelProps {
  minPrice: number;
  maxPrice: number;
}

const SearchHotel: React.FC<SearchHotelProps> = ({
  minPrice,
  maxPrice,
}) => {
  const { parseSearchParams, updateSearchParamsUrl } = useHotelSearchParams();

  // Get filtering functionality
  const {
    searchTerm,
    setSearchTerm,
    searchParamsState,
    setSearchParamsState,
    filters,
    applySearch
  } = useHotelFiltering(minPrice, maxPrice);

  // Use useRef to store the parsed params to avoid re-renders
  const parsedParamsRef = useRef(parseSearchParams().parsedParams);

  // Initialize local state from URL parameters
  const [localSearchTerm, setLocalSearchTerm] = useState(parsedParamsRef.current.searchTerm);
  const [localSearchParams, setLocalSearchParams] = useState({
    checkInDate: parsedParamsRef.current.checkInDate,
    checkOutDate: parsedParamsRef.current.checkOutDate,
    roomCount: parsedParamsRef.current.roomCount,
    guestCount: parsedParamsRef.current.guestCount,
  });

  // Sync local state with useHotelFiltering when component mounts
  useEffect(() => {
    setSearchTerm(localSearchTerm);
    setSearchParamsState({
      checkInDate: localSearchParams.checkInDate,
      checkOutDate: localSearchParams.checkOutDate,
      roomCount: localSearchParams.roomCount,
      guestCount: localSearchParams.guestCount
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle date changes - update local state
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    setLocalSearchParams(prev => ({
      ...prev,
      checkInDate: startDate,
      checkOutDate: endDate || prev.checkOutDate,
    }));
  };

  // Handle room and guest changes - update local state
  const handleRoomChange = (value: number) => {
    setLocalSearchParams(prev => ({
      ...prev,
      roomCount: value
    }));
  };

  const handleGuestChange = (value: number) => {
    setLocalSearchParams(prev => ({
      ...prev,
      guestCount: value
    }));
  };

  // Form submit handler - updates URL and applies filtering
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Update the filtering hook's state
    setSearchTerm(localSearchTerm);
    setSearchParamsState({
      checkInDate: localSearchParams.checkInDate,
      checkOutDate: localSearchParams.checkOutDate,
      roomCount: localSearchParams.roomCount,
      guestCount: localSearchParams.guestCount
    });

    // Apply search filters
    applySearch();

    // Update URL with new search parameters
    updateSearchParamsUrl({
      q: localSearchTerm,
      type: filters.type,
      checkInDate: localSearchParams.checkInDate,
      checkOutDate: localSearchParams.checkOutDate,
      roomCount: localSearchParams.roomCount,
      guestCount: localSearchParams.guestCount
    });
  };

  // Popular hotel destinations in Vietnam
  const popularDestinations = [
    "Hà Nội", "Hồ Chí Minh", "Đà Nẵng", "Nha Trang",
    "Đà Lạt", "Phú Quốc", "Hội An", "Huế",
    "Vũng Tàu", "Sapa", "Hạ Long"
  ];

  // Handle popular destination click
  const handleDestinationClick = (destination: string) => {
    setLocalSearchTerm(destination);
  };

  // Only horizontal layout
  return (
    <div className="w-full">
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-3"
      >
        {/* Location input - Now with labelText */}
        <div className="md:w-1/3">
          <LocationInput
            id="location-search"
            value={localSearchTerm}
            onChange={setLocalSearchTerm}
            placeholder="Bạn muốn đi đến đâu?"
            labelText="Điểm đến, loại hình lưu trú"
          />
        </div>

        {/* Date Range Picker */}
        <div className="md:w-1/3">
          <DateRangePicker
            mode="range"
            startDate={localSearchParams.checkInDate}
            endDate={localSearchParams.checkOutDate}
            onChange={handleDateChange}
            minDate={new Date()}
            startPlaceholder="Nhận phòng"
            endPlaceholder="Trả phòng"
          />
        </div>

        {/* Rooms & Guests - Now with labelText */}
        <div className="md:w-1/4">
          <RoomsGuestPicker
            id="room-guest"
            rooms={localSearchParams.roomCount}
            guests={localSearchParams.guestCount}
            onRoomsChange={handleRoomChange}
            onGuestsChange={handleGuestChange}
            maxRooms={5}
            maxGuests={10}
            minGuests={1}
            labelText="Số phòng & khách"
          />
        </div>

        {/* Search button */}
        <div className="md:w-auto">
          <button
            type="submit"
            className="w-full md:w-auto cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-3 px-3 md:px-6 text-sm rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center whitespace-nowrap h-[42px] md:h-[46px]"
          >
            <MagnifyingGlassIcon className="h-4 w-4 mr-1" />
            Tìm kiếm
          </button>
        </div>
      </form>

      {/* Popular destinations */}
      <div className="mt-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-gray-700 whitespace-nowrap">Điểm đến phổ biến:</p>
          {popularDestinations.map((destination) => (
            <button
              key={destination}
              onClick={() => handleDestinationClick(destination)}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-full transition-colors"
            >
              {destination}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchHotel;
