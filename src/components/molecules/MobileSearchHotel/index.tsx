import React, { useState } from "react";
import { format } from "date-fns";
import { useRouter } from "next/router";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import LocationInput from "@/components/molecules/LocationInput";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import RoomsGuestPicker from "@/components/molecules/RoomsGuestPicker";

interface SearchValues {
  searchTerm: string;
  checkInDate: Date;
  checkOutDate: Date;
  roomCount: number;
  guestCount: number;
}

interface MobileSearchHotelProps {
  initialValues: SearchValues;
  onSearch: (e: React.FormEvent) => void;
  onClose: () => void;
}

const MobileSearchHotel: React.FC<MobileSearchHotelProps> = ({
  initialValues,
  onSearch,
  onClose,
}) => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(initialValues.searchTerm);
  const [searchParams, setSearchParams] = useState({
    checkInDate: initialValues.checkInDate,
    checkOutDate: initialValues.checkOutDate,
    roomCount: initialValues.roomCount,
    guestCount: initialValues.guestCount,
  });

  // Handle date changes
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    setSearchParams({
      ...searchParams,
      checkInDate: startDate,
      checkOutDate: endDate || searchParams.checkOutDate,
    });
  };

  // Handle room and guest changes
  const handleRoomChange = (value: number) => {
    setSearchParams({ ...searchParams, roomCount: value });
  };

  const handleGuestChange = (value: number) => {
    setSearchParams({ ...searchParams, guestCount: value });
  };

  // Form submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Update URL parameters
    router.push(
      {
        pathname: router.pathname,
        query: {
          ...router.query,
          q: searchTerm,
          checkIn: format(searchParams.checkInDate, "yyyy-MM-dd"),
          checkOut: format(searchParams.checkOutDate, "yyyy-MM-dd"),
          rooms: searchParams.roomCount,
          guests: searchParams.guestCount,
        },
      },
      undefined,
      { shallow: true }
    );

    // Call the onSearch callback
    onSearch(e);

    // Close the modal
    onClose();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-grow p-4 space-y-6">
        {/* Location Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Điểm đến
          </label>
          <LocationInput
            value={searchTerm}
            onChange={(value) => setSearchTerm(value)}
            placeholder="Thành phố, địa điểm hoặc tên khách sạn"
          />
        </div>

        {/* Date Range Picker */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Ngày nhận & trả phòng
          </label>
          <DateRangePicker
            mode="range"
            startDate={searchParams.checkInDate}
            endDate={searchParams.checkOutDate}
            onChange={handleDateChange}
            minDate={new Date()}
            startPlaceholder="Nhận phòng"
            endPlaceholder="Trả phòng"
          />
        </div>

        {/* Rooms & Guests */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Số phòng & khách
          </label>
          <RoomsGuestPicker
            rooms={searchParams.roomCount}
            guests={searchParams.guestCount}
            onRoomsChange={handleRoomChange}
            onGuestsChange={handleGuestChange}
            maxRooms={5}
            maxGuests={10}
            minGuests={1}
            immediateUpdate={false}
          />
        </div>
      </div>

      {/* Bottom fixed search button */}
      <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t">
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

export default MobileSearchHotel;
