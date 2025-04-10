import React from 'react';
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
  onSearch: () => void;
}

const SearchHotel: React.FC<SearchHotelProps> = ({
  minPrice,
  maxPrice,
  onSearch
}) => {
  const { updateSearchParamsUrl } = useHotelSearchParams();
  const {
    searchTerm,
    setSearchTerm,
    searchParamsState,
    setSearchParamsState,
    filters,
    applySearch
  } = useHotelFiltering(minPrice, maxPrice);

  // Handle date changes - only update local state, not URL
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    setSearchParamsState(prev => ({
      ...prev,
      checkInDate: startDate,
      checkOutDate: endDate || prev.checkOutDate,
    }));
  };

  // Handle room and guest changes - only update local state, not URL
  const handleRoomChange = (value: number) => {
    setSearchParamsState(prev => ({
      ...prev,
      roomCount: value
    }));
  };

  const handleGuestChange = (value: number) => {
    setSearchParamsState(prev => ({
      ...prev,
      guestCount: value
    }));
  };

  // Form submit handler - now updates URL query params when search button is clicked
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Apply search filters
    applySearch();

    // Update URL with new search parameters
    updateSearchParamsUrl({
      q: searchTerm,
      type: filters.type,
      ...searchParamsState
    });

    // Notify parent component
    onSearch();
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
            value={searchTerm}
            onChange={value => {
              setSearchTerm(value);
            }}
            placeholder="Thành phố, địa điểm hoặc tên khách sạn"
            labelText="Điểm đến, loại hình lưu trú"
          />
        </div>

        {/* Date Range Picker */}
        <div className="md:w-1/3">
          <DateRangePicker
            mode="range"
            startDate={searchParamsState.checkInDate}
            endDate={searchParamsState.checkOutDate}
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
            rooms={searchParamsState.roomCount}
            guests={searchParamsState.guestCount}
            onRoomsChange={handleRoomChange}
            onGuestsChange={handleGuestChange}
            maxRooms={5}
            maxGuests={10}
            minGuests={1}
            labelText="Số phòng & Khách"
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
    </div>
  );
};

export default SearchHotel;
