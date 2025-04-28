'use client';
import React, { useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import LocationInput from '@/components/molecules/LocationInput';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import RoomsGuestPicker from '@/components/molecules/RoomsGuestPicker';
import useHotelSearchParams from '../useHotelSearchParams';
import useHotelFiltering from '../useHotelFiltering'; // Add this import

interface MobileHotelSearchPanelProps {
  onClose?: () => void;
  minPrice: number; // Add these props to get the filtering hook
  maxPrice: number;
}

const MobileHotelSearchPanel: React.FC<MobileHotelSearchPanelProps> = ({
  onClose,
  minPrice,
  maxPrice,
}) => {
  // Use the custom hooks directly
  const { parseSearchParams, updateSearchParamsUrl } = useHotelSearchParams();
  const { applySearch } = useHotelFiltering(minPrice, maxPrice); // Use the filtering hook

  const { parsedParams } = parseSearchParams();

  // Local state for form values
  const [searchTerm, setSearchTerm] = useState(parsedParams.searchTerm);
  const [searchValues, setSearchValues] = useState({
    checkInDate: parsedParams.checkInDate,
    checkOutDate: parsedParams.checkOutDate,
    roomCount: parsedParams.roomCount,
    guestCount: parsedParams.guestCount,
  });

  // Handle date changes
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    setSearchValues({
      ...searchValues,
      checkInDate: startDate,
      checkOutDate: endDate || searchValues.checkOutDate,
    });
  };

  // Handle room and guest changes
  const handleRoomChange = (value: number) => {
    setSearchValues({ ...searchValues, roomCount: value });
  };

  const handleGuestChange = (value: number) => {
    setSearchValues({ ...searchValues, guestCount: value });
  };

  // Form submit handler - update URL query params when search button is clicked
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    // Apply search filters
    applySearch(searchTerm, {
      checkInDate: searchValues.checkInDate,
      checkOutDate: searchValues.checkOutDate,
      roomCount: searchValues.roomCount,
      guestCount: searchValues.guestCount,
    });

    // Update URL with search parameters
    updateSearchParamsUrl({
      q: searchTerm,
      checkInDate: searchValues.checkInDate,
      checkOutDate: searchValues.checkOutDate,
      roomCount: searchValues.roomCount,
      guestCount: searchValues.guestCount,
    });

    // Close the modal if onClose is provided
    if (onClose) onClose();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow p-4 space-y-4">
        {/* Location Input */}
        <div className="space-y-2">
          <LocationInput
            id="mobile-location"
            value={searchTerm}
            onChange={value => setSearchTerm(value)}
            placeholder="Bạn muốn đi đến đâu?"
            labelText="Điểm đến, loại hình lưu trú"
          />
        </div>

        {/* Date Range Picker */}
        <div className="space-y-2">
          <DateRangePicker
            mode="range"
            startDate={searchValues.checkInDate}
            endDate={searchValues.checkOutDate}
            onChange={handleDateChange}
            minDate={new Date()}
            startPlaceholder="Nhận phòng"
            endPlaceholder="Trả phòng"
          />
        </div>

        {/* Rooms & Guests */}
        <div className="space-y-2">
          <RoomsGuestPicker
            id="mobile-room-guest"
            rooms={searchValues.roomCount}
            guests={searchValues.guestCount}
            onRoomsChange={handleRoomChange}
            onGuestsChange={handleGuestChange}
            maxRooms={5}
            maxGuests={10}
            minGuests={1}
            labelText="Số phòng & khách"
          />
        </div>
      </div>

      {/* Bottom fixed search button */}
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <button
          onClick={handleSearch}
          className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg flex items-center justify-center"
        >
          <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
          Tìm kiếm
        </button>
      </div>
    </div>
  );
};

export default MobileHotelSearchPanel;
