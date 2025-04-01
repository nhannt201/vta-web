import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/router";
import {
  HomeIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import DateRangePicker from "@/components/molecules/DateRangePicker";
import { format } from "date-fns";
import {
  saveHotelSearchParams,
  loadHotelSearchParams,
} from "@/utils/storageUtils";
import { formStyles } from "@/styles/formStyles";
import { Airport, airports } from "@/config/site";
import {
  scrollIntoViewWithinContainer,
  useSearchForm,
} from "./SearchFormContext";
import Button from "@/components/atoms/Button";

const HotelSearchForm: React.FC = () => {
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
    openDropdown,
    toggleDropdown,
  } = useSearchForm();

  // Local state for search term filtering
  const [hotelSearchTerm, setHotelSearchTerm] = useState<string>("");

  // Visibility states
  const [showHotelLocationSuggestions, setShowHotelLocationSuggestions] =
    useState<boolean>(false);

  // Refs for click outside detection
  const hotelLocationRef = useRef<HTMLDivElement>(null);
  const hotelPassengersRef = useRef<HTMLDivElement>(null);

  // Load initial values from localStorage on component mount
  useEffect(() => {
    const storedParams = loadHotelSearchParams();
    if (storedParams) {
      if (storedParams.location) {
        setHotelLocation(storedParams.location);
      }
      if (storedParams.checkInDate) {
        setCheckInDate(new Date(storedParams.checkInDate));
      }
      if (storedParams.checkOutDate) {
        setCheckOutDate(new Date(storedParams.checkOutDate));
      }
      if (storedParams.roomCount) {
        setRooms(storedParams.roomCount);
      }
      if (storedParams.guestCount) {
        setGuests(storedParams.guestCount);
      }
    }
  }, []);

  // Handle search input changes
  const handleHotelLocationSearch = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setHotelLocation(value);
    setHotelSearchTerm(value);
    setShowHotelLocationSuggestions(true);

    // Save to localStorage when location changes
    saveHotelSearchParams({
      location: value,
      checkInDate: format(checkInDate, "yyyy-MM-dd"),
      checkOutDate: format(checkOutDate, "yyyy-MM-dd"),
      roomCount: rooms,
      guestCount: guests,
    });
  };

  // Filter functions for suggestions
  const getFilteredHotelLocations = (): Airport[] => {
    if (!hotelSearchTerm.trim() || hotelSearchTerm === hotelLocation) {
      return airports;
    }

    return airports.filter(
      (airport) =>
        airport.city.toLowerCase().includes(hotelSearchTerm.toLowerCase()) ||
        airport.country.toLowerCase().includes(hotelSearchTerm.toLowerCase())
    );
  };

  // Selection handlers
  const isHotelLocationSelected = (airport: Airport): boolean => {
    return hotelLocation === `${airport.city}, ${airport.country}`;
  };

  const selectHotelLocation = (airport: Airport): void => {
    const locationString = airport.city + ", " + airport.country;
    setHotelLocation(locationString);
    setHotelSearchTerm("");
    setShowHotelLocationSuggestions(false);

    // Save to localStorage when location is selected
    saveHotelSearchParams({
      location: locationString,
      checkInDate: format(checkInDate, "yyyy-MM-dd"),
      checkOutDate: format(checkOutDate, "yyyy-MM-dd"),
      roomCount: rooms,
      guestCount: guests,
    });
  };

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

        // Save to localStorage with adjusted checkout date
        saveHotelSearchParams({
          location: hotelLocation,
          checkInDate: format(checkIn, "yyyy-MM-dd"),
          checkOutDate: format(nextDay, "yyyy-MM-dd"),
          roomCount: rooms,
          guestCount: guests,
        });
      } else {
        setCheckOutDate(checkOut);

        // Save to localStorage
        saveHotelSearchParams({
          location: hotelLocation,
          checkInDate: format(checkIn, "yyyy-MM-dd"),
          checkOutDate: format(checkOut, "yyyy-MM-dd"),
          roomCount: rooms,
          guestCount: guests,
        });
      }
    } else {
      // Just save check-in date
      saveHotelSearchParams({
        location: hotelLocation,
        checkInDate: format(checkIn, "yyyy-MM-dd"),
        checkOutDate: format(checkOutDate, "yyyy-MM-dd"),
        roomCount: rooms,
        guestCount: guests,
      });
    }
  };

  // Room and guest handlers
  const handleRoomChange = (change: number) => {
    const newValue = rooms + change;
    if (newValue > 0 && newValue <= 5) {
      setRooms(newValue);

      // Save to localStorage
      saveHotelSearchParams({
        location: hotelLocation,
        checkInDate: format(checkInDate, "yyyy-MM-dd"),
        checkOutDate: format(checkOutDate, "yyyy-MM-dd"),
        roomCount: newValue,
        guestCount: guests,
      });
    }
  };

  const handleGuestChange = (change: number) => {
    const newValue = guests + change;
    if (newValue > 0 && newValue <= 10) {
      setGuests(newValue);

      // Save to localStorage
      saveHotelSearchParams({
        location: hotelLocation,
        checkInDate: format(checkInDate, "yyyy-MM-dd"),
        checkOutDate: format(checkOutDate, "yyyy-MM-dd"),
        roomCount: rooms,
        guestCount: newValue,
      });
    }
  };

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        hotelLocationRef.current &&
        !hotelLocationRef.current.contains(event.target as Node)
      ) {
        setShowHotelLocationSuggestions(false);
      }

      if (
        hotelPassengersRef.current &&
        !hotelPassengersRef.current.contains(event.target as Node) &&
        openDropdown === "hotelPassengers"
      ) {
        toggleDropdown("hotelPassengers");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdown, toggleDropdown]);

  // Update the scrolling behavior for hotel locations
  useEffect(() => {
    if (showHotelLocationSuggestions) {
      const selectedItem = document.querySelector(
        ".hotel-location-item.bg-blue-50"
      );
      const container = document.querySelector(
        ".hotel-location-suggestions-container"
      );

      if (selectedItem && container) {
        scrollIntoViewWithinContainer(selectedItem, container);
      }
    }
  }, [showHotelLocationSuggestions]);

  // Form submit handler
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Save to localStorage before navigating
    saveHotelSearchParams({
      location: hotelLocation,
      checkInDate: format(checkInDate, "yyyy-MM-dd"),
      checkOutDate: format(checkOutDate, "yyyy-MM-dd"),
      roomCount: rooms,
      guestCount: guests,
    });

    // Navigate without query params
    router.push("/khach-san");
  };

  // Always return the JSX, never early return to avoid hook errors
  return (
    <form onSubmit={handleSearch} className="flex flex-col">
      {/* Hotel location input with standardized colors */}
      <div className="mb-2 sm:mb-4 relative" ref={hotelLocationRef}>
        <div className="relative">
          <div className={formStyles.iconContainer}>
            <HomeIcon className={formStyles.icon} />
          </div>
          <input
            type="text"
            className={formStyles.input}
            placeholder="Thành phố, địa điểm hoặc tên khách sạn"
            value={hotelLocation}
            onChange={handleHotelLocationSearch}
            onClick={() => setShowHotelLocationSuggestions(true)}
            autoComplete="off"
          />
          <ChevronDownIcon
            className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
              showHotelLocationSuggestions ? "rotate-180" : ""
            }`}
          />
        </div>
        {showHotelLocationSuggestions && (
          <div className={`${formStyles.dropdownContainer}`}>
            <div
              className="hotel-location-suggestions-container overflow-y-auto"
              style={{ maxHeight: "250px" }}
            >
              {getFilteredHotelLocations().map((location) => (
                <div
                  key={location.code}
                  className={`hotel-location-item p-2 sm:p-3 hover:bg-gray-100 cursor-pointer ${
                    isHotelLocationSelected(location) ? "bg-blue-50" : ""
                  }`}
                  onClick={() => selectHotelLocation(location)}
                >
                  <div className="font-medium text-xs sm:text-sm">
                    {location.city}, {location.country}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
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

        {/* Rooms & Guests with standardized colors */}
        <div className="relative" ref={hotelPassengersRef}>
          <div
            className={formStyles.dropdown}
            onClick={() => toggleDropdown("hotelPassengers")}
          >
            <div className={formStyles.iconContainer}>
              <UserGroupIcon className={formStyles.icon} />
            </div>
            <span>{`${rooms} phòng, ${guests} khách`}</span>
            <ChevronDownIcon
              className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
                openDropdown === "hotelPassengers" ? "rotate-180" : ""
              }`}
            />
          </div>

          {openDropdown === "hotelPassengers" && (
            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 sm:p-4">
              {/* Rooms */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div>
                  <div className="font-medium text-xs sm:text-sm">Phòng</div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => handleRoomChange(-1)}
                    disabled={rooms <= 1}
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border border-gray-300 disabled:border-gray-200 disabled:text-gray-300"
                  >
                    -
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                    {rooms}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRoomChange(1)}
                    disabled={rooms >= 5}
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border border-gray-300 disabled:border-gray-200 disabled:text-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Guests - with updated styles */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-xs sm:text-sm">Số khách</div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => handleGuestChange(-1)}
                    disabled={guests <= 1}
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border border-gray-300 disabled:border-gray-200 disabled:text-gray-300"
                  >
                    -
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                    {guests}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleGuestChange(1)}
                    disabled={guests >= 10}
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border border-gray-300 disabled:border-gray-200 disabled:text-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search button - updated to use the standard style */}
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
