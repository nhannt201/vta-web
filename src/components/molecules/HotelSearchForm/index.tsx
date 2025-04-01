import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import LocationInput from "@/components/molecules/LocationInput";
import RoomsGuestPicker from "@/components/molecules/RoomsGuestPicker";
import { format } from "date-fns";

interface HotelSearchFormProps {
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
}

const HotelSearchForm: React.FC<HotelSearchFormProps> = ({
  searchTerm,
  setSearchTerm,
  searchParams,
  setSearchParams,
  onSearch,
}) => {
  // Handle date changes
  const handleDateChange = (startDate: Date, endDate?: Date) => {
    setSearchParams((prev) => ({
      ...prev,
      checkInDate: startDate,
      checkOutDate: endDate || prev.checkOutDate,
    }));
  };

  // Form submit handler
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    // Đảm bảo có format từ date-fns
    const formattedCheckIn = format(searchParams.checkInDate, "yyyy-MM-dd");
    const formattedCheckOut = format(searchParams.checkOutDate, "yyyy-MM-dd");

    onSearch(e);
  };

  return (
    <form onSubmit={handleSearch} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Location input using component */}
        <div className="md:col-span-3">
          <LocationInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Địa điểm, khách sạn hoặc từ khóa..."
          />
        </div>

        {/* Date Range Picker */}
        <div className="md:col-span-4">
          <DateRangePicker
            mode="range"
            startDate={searchParams.checkInDate}
            endDate={searchParams.checkOutDate}
            onChange={handleDateChange}
            minDate={new Date()}
            startPlaceholder="Ngày đến"
            endPlaceholder="Ngày đi"
          />
        </div>

        {/* Room & Guest selector component */}
        <div className="md:col-span-3">
          <RoomsGuestPicker
            rooms={searchParams.roomCount}
            guests={searchParams.guestCount}
            onRoomsChange={(value) =>
              setSearchParams((prev) => ({ ...prev, roomCount: value }))
            }
            onGuestsChange={(value) =>
              setSearchParams((prev) => ({ ...prev, guestCount: value }))
            }
            maxRooms={5}
            maxGuests={10}
            minGuests={1}
          />
        </div>

        {/* Search button - now in same row */}
        <div className="md:col-span-2 flex items-center">
          <button
            type="submit"
            className="w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white py-2 sm:py-3 px-4 sm:px-8 text-sm sm:text-base rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center"
          >
            <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
            Tìm kiếm
          </button>
        </div>
      </div>
    </form>
  );
};

export default HotelSearchForm;
