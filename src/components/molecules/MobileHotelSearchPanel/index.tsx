'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import LocationInput from '@/components/molecules/LocationInput';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import RoomsGuestPicker from '@/components/molecules/RoomsGuestPicker';

interface SearchValues {
  searchTerm: string;
  checkInDate: Date;
  checkOutDate: Date;
  roomCount: number;
  guestCount: number;
}

interface MobileHotelSearchPanelProps {
  initialValues: SearchValues;
  onSearch: (e: React.FormEvent) => void;
}

const MobileHotelSearchPanel: React.FC<MobileHotelSearchPanelProps> = ({
  initialValues,
  onSearch,
}) => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(initialValues.searchTerm);
  const [searchValues, setSearchValues] = useState({
    checkInDate: initialValues.checkInDate,
    checkOutDate: initialValues.checkOutDate,
    roomCount: initialValues.roomCount,
    guestCount: initialValues.guestCount,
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

  // Form submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create URLSearchParams object for the query parameters
    const params = new URLSearchParams();

    if (searchTerm) {
      params.set('q', searchTerm);
    }

    params.set('checkIn', format(searchValues.checkInDate, 'yyyy-MM-dd'));
    params.set('checkOut', format(searchValues.checkOutDate, 'yyyy-MM-dd'));
    params.set('rooms', searchValues.roomCount.toString());
    params.set('guests', searchValues.guestCount.toString());

    // Update URL without refreshing the page, keeping the current path
    router.push(`?${params.toString()}`);

    // Call the onSearch callback with the event
    onSearch(e);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow p-4 space-y-6">
        {/* Location Input - replaced label with labelText prop */}
        <div className="space-y-2">
          <LocationInput
            id="mobile-location"
            value={searchTerm}
            onChange={value => setSearchTerm(value)}
            placeholder="Thành phố, địa điểm hoặc tên khách sạn"
            labelText="Điểm đến, loại hình lưu trú"
          />
        </div>

        {/* Date Range Picker - using built-in labels */}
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

        {/* Rooms & Guests - using labelText prop */}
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
            labelText="Số phòng & Khách"
          />
        </div>
      </div>

      {/* Bottom fixed search button */}
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
        <button
          onClick={handleSubmit}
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
