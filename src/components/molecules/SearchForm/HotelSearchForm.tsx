import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import { format } from "date-fns";
import { formStyles } from "@/styles/formStyles";
import { useSearchForm } from "./SearchFormContext";
import LocationInput from "@/components/molecules/LocationInput";
import Button from "@/components/atoms/Button";
import RoomsGuestPicker from "@/components/molecules/RoomsGuestPicker";

const HotelSearchForm: React.FC = ({}) => {
  const router = useRouter();

  // Use the hook to get state and actions
  const {
    hotelLocation,
    setHotelLocation,
    checkInDate,
    setCheckInDate,
    checkOutDate,
    setCheckOutDate,
    rooms,
    setRooms,
    guests,
    setGuests,
  } = useSearchForm();

  // Check URL for query parameters on component mount
  useEffect(() => {
    // Parse query parameters from URL if available
    if (router.isReady) {
      const {
        q,
        checkIn,
        checkOut,
        rooms: roomsParam,
        guests: guestsParam,
      } = router.query;

      if (typeof q === "string" && q) {
        setHotelLocation(q);
      }

      if (typeof checkIn === "string" && checkIn) {
        try {
          setCheckInDate(new Date(checkIn));
        } catch {
          console.warn("Invalid checkIn date format in URL");
        }
      }

      if (typeof checkOut === "string" && checkOut) {
        try {
          setCheckOutDate(new Date(checkOut));
        } catch {
          console.warn("Invalid checkOut date format in URL");
        }
      }

      if (typeof roomsParam === "string" && !isNaN(parseInt(roomsParam))) {
        setRooms(parseInt(roomsParam));
      }

      if (typeof guestsParam === "string" && !isNaN(parseInt(guestsParam))) {
        setGuests(parseInt(guestsParam));
      }
    }
  }, [
    router.isReady,
    router.query,
    setCheckInDate,
    setCheckOutDate,
    setGuests,
    setHotelLocation,
    setRooms,
  ]);

  // Handle date changes
  const handleHotelDateChange = (checkIn: Date, checkOut?: Date) => {
    setCheckInDate(checkIn);

    if (checkOut) {
      // Ensure checkout is at least one day after checkin
      const checkInDay = new Date(checkIn);
      checkInDay.setHours(0, 0, 0, 0);

      const checkOutDay = new Date(checkOut);
      checkOutDay.setHours(0, 0, 0, 0);

      if (checkInDay.getTime() === checkOutDay.getTime()) {
        const nextDay = new Date(checkIn);
        nextDay.setDate(nextDay.getDate() + 1);
        setCheckOutDate(nextDay);
      } else {
        setCheckOutDate(checkOut);
      }
    }
  };

  // Form submit handler - now uses query parameters instead of localStorage
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Navigate with query params in the URL
    router.push({
      pathname: "/khach-san",
      query: {
        q: hotelLocation,
        checkIn: format(checkInDate, "yyyy-MM-dd"),
        checkOut: format(checkOutDate, "yyyy-MM-dd"),
        rooms,
        guests,
      },
    });
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col">
      {/* Hotel location input with floating label */}
      <div className="mb-2 sm:mb-4 relative">
        <LocationInput
          id="hotel-location"
          value={hotelLocation}
          onChange={setHotelLocation}
          placeholder="Thành phố, địa điểm hoặc tên khách sạn"
          labelText="Điểm đến"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-6">
        {/* Date Range Picker - simplified to use our enhanced component */}
        <div className="relative">
          <DateRangePicker
            mode="range"
            startDate={checkInDate}
            endDate={checkOutDate}
            onChange={handleHotelDateChange}
            minDate={new Date()}
            startPlaceholder="Nhận phòng"
            endPlaceholder="Trả phòng"
          />
        </div>

        {/* Rooms & Guests - use enhanced RoomsGuestPicker */}
        <div className="relative">
          <RoomsGuestPicker
            id="room-guest-picker"
            rooms={rooms}
            guests={guests}
            onRoomsChange={setRooms}
            onGuestsChange={setGuests}
            maxRooms={5}
            maxGuests={10}
            minGuests={1}
            immediateUpdate={true}
            labelText="Phòng & Khách"
          />
        </div>
      </div>

      <div className="flex justify-center">
        <Button type="submit" className={formStyles.searchButton}>
          <MagnifyingGlassIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          Tìm kiếm
        </Button>
      </div>
    </form>
  );
};

export default HotelSearchForm;
