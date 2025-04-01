import React from "react";
import { useRouter } from "next/router";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import LocationInput from "@/components/molecules/LocationInput";
import RoomsGuestPicker from "@/components/molecules/RoomsGuestPicker";
import { format } from "date-fns";

interface HotelSearchFormHorizontalProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  searchParams: {
    checkInDate: Date;
    checkOutDate: Date;
    roomCount: number;
    guestCount: number;
  };
  setSearchParams: React.Dispatch<
    React.SetStateAction<{
      checkInDate: Date;
      checkOutDate: Date;
      roomCount: number;
      guestCount: number;
    }>
  >;
  onSearch: (e: React.FormEvent) => void;
  layout?: "vertical" | "horizontal"; // Add layout prop
}

const HotelSearchFormHorizontal: React.FC<HotelSearchFormHorizontalProps> = ({
  searchTerm,
  setSearchTerm,
  searchParams,
  setSearchParams,
  onSearch,
  layout = "vertical", // Default to vertical layout
}) => {
  const router = useRouter();

  // Handle date changes - only update local state, not URL
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    const newParams = {
      ...searchParams,
      checkInDate: startDate,
      checkOutDate: endDate || searchParams.checkOutDate,
    };

    setSearchParams(newParams);
    // Don't update URL until search button is clicked
  };

  // Handle room and guest changes - only update local state, not URL
  const handleRoomChange = (value: number) => {
    const newParams = { ...searchParams, roomCount: value };
    setSearchParams(newParams);
    // Don't update URL until search button is clicked
  };

  const handleGuestChange = (value: number) => {
    const newParams = { ...searchParams, guestCount: value };
    setSearchParams(newParams);
    // Don't update URL until search button is clicked
  };

  // Form submit handler - now updates URL query params when search button is clicked
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Update URL query parameters only when the search button is clicked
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

    // Then perform the search
    onSearch(e);
  };

  // Conditional rendering based on layout
  if (layout === "horizontal") {
    return (
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-3"
      >
        {/* Location input */}
        <div className="md:w-1/3">
          <LocationInput
            value={searchTerm}
            onChange={(value) => {
              setSearchTerm(value);
            }}
            placeholder="Thành phố, địa điểm hoặc tên khách sạn"
          />
        </div>

        {/* Date Range Picker */}
        <div className="md:w-1/3">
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

        {/* Rooms & Guests - Set immediateUpdate to false */}
        <div className="md:w-1/4">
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

        {/* Search button */}
        <div className="md:w-auto">
          <button
            type="submit"
            className="w-full md:w-auto cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 md:px-4 text-sm rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center whitespace-nowrap"
          >
            <MagnifyingGlassIcon className="h-4 w-4 mr-1" />
            Tìm kiếm
          </button>
        </div>
      </form>
    );
  }

  // Vertical layout (existing)
  return (
    <form onSubmit={handleSearch} className="flex flex-col">
      {/* Location input with standardized colors */}
      <div className="mb-2 sm:mb-4 relative">
        <LocationInput
          value={searchTerm}
          onChange={(value) => {
            setSearchTerm(value);
          }}
          placeholder="Thành phố, địa điểm hoặc tên khách sạn"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-6">
        {/* Date Range Picker */}
        <div className="relative">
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

        {/* Rooms & Guests - Set immediateUpdate to false */}
        <div className="relative">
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

      {/* Search button */}
      <div className="flex justify-center">
        <button
          type="submit"
          className="w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white py-2 sm:py-3 px-4 sm:px-8 text-sm sm:text-base rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center"
        >
          <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
          Tìm kiếm
        </button>
      </div>
    </form>
  );
};

export default HotelSearchFormHorizontal;
