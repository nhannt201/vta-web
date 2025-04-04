import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  MagnifyingGlassIcon,
  ArrowsRightLeftIcon,
} from "@heroicons/react/24/outline";
import Button from "../../atoms/Button";
import DateRangePicker from "../../molecules/DateRangePicker";
import { useSearchForm } from "./SearchFormContext";
import { airports } from "@/config/site";
import { formStyles } from "@/styles/formStyles";
import AirportInput from "./AirportInput";
import PassengersSelect from "./PassengersSelect";

interface FlightSearchFormProps {
  showTripType?: boolean;
  isInModal?: boolean; // Add prop to know if in modal
}

const FlightSearchForm: React.FC<FlightSearchFormProps> = ({
  showTripType = false,
}) => {
  const router = useRouter();
  const {
    tripType,
    setTripType,
    origin,
    setOrigin,
    destination,
    setDestination,
    departDate,
    setDepartDate,
    returnDate,
    setReturnDate,
    passengers,
    setPassengers,
    openDropdown,
    toggleDropdown,
    selectedOriginAirport,
    setSelectedOriginAirport,
    selectedDestinationAirport,
    setSelectedDestinationAirport,
  } = useSearchForm();

  // State for detecting mobile view
  const [isMobileView, setIsMobileView] = useState(false);

  // Add state for origin/destination swap animation
  const [isSwapping, setIsSwapping] = useState(false);

  // Mobile detection
  useEffect(() => {
    const checkMobileView = () => {
      setIsMobileView(window.innerWidth < 1024);
    };

    checkMobileView();
    window.addEventListener("resize", checkMobileView);

    return () => {
      window.removeEventListener("resize", checkMobileView);
    };
  }, []);

  // Function to swap origin and destination
  const swapOriginDestination = () => {
    setIsSwapping(true);
    setTimeout(() => {
      const tempOrigin = origin;
      const tempOriginAirport = selectedOriginAirport;

      setOrigin(destination);
      setSelectedOriginAirport(selectedDestinationAirport);

      setDestination(tempOrigin);
      setSelectedDestinationAirport(tempOriginAirport);

      setIsSwapping(false);
    }, 300);
  };

  // Handle date changes
  const handleDateChange = (start: Date, end?: Date) => {
    setDepartDate(start);
    if (end) {
      setReturnDate(end);
    }
  };

  // Form submit handler
  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();

    // Prepare flight search data
    const searchData = {
      searchType: "flight",
      tripType,
      origin,
      destination,
      departDate: format(departDate, "yyyy-MM-dd"),
      returnDate:
        tripType === "roundtrip" ? format(returnDate, "yyyy-MM-dd") : undefined,
      passengers,
    };

    router.push(
      `/flights/search-results?data=${encodeURIComponent(
        JSON.stringify(searchData)
      )}`
    );
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col">
      {/* Trip Type Selection - only if needed */}
      {showTripType && (
        <div className="mb-3 sm:mb-4">
          <div className="flex space-x-3 sm:space-x-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="tripType"
                value="roundtrip"
                checked={tripType === "roundtrip"}
                onChange={() => setTripType("roundtrip")}
                className="form-radio h-3 w-3 sm:h-4 sm:w-4 text-blue-600"
              />
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Khứ hồi</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="tripType"
                value="oneway"
                checked={tripType === "oneway"}
                onChange={() => setTripType("oneway")}
                className="form-radio h-3 w-3 sm:h-4 sm:w-4 text-blue-600"
              />
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm">Một chiều</span>
            </label>
          </div>
        </div>
      )}

      {/* Origin and Destination with standardized borders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-2 sm:mb-4 relative">
        {/* Origin - using AirportInput component with isDeparture flag */}
        <AirportInput
          value={origin}
          onChange={setOrigin}
          onSelect={(airport) => setSelectedOriginAirport(airport)}
          placeholder="Thành phố hoặc sân bay"
          label="Điểm đi"
          airports={airports}
          selectedAirport={selectedOriginAirport}
          filterOutAirport={selectedDestinationAirport}
          isMobileView={isMobileView}
          isDeparture={true} // Set to true for departure field
        />

        {/* Swap button - added for better UX */}
        <button
          type="button"
          onClick={swapOriginDestination}
          className="absolute left-1/2 top-1/2 hidden sm:flex -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-white rounded-full border border-gray-200 shadow-sm items-center justify-center hover:bg-gray-50 hover:shadow transition-all z-10"
          aria-label="Đổi điểm đi - điểm đến"
        >
          <ArrowsRightLeftIcon
            className={`h-3.5 w-3.5 text-blue-600 transition-transform duration-300 ${
              isSwapping ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Destination - using AirportInput component */}
        <AirportInput
          value={destination}
          onChange={setDestination}
          onSelect={(airport) => setSelectedDestinationAirport(airport)}
          placeholder="Thành phố hoặc sân bay"
          label="Điểm đến"
          airports={airports}
          selectedAirport={selectedDestinationAirport}
          filterOutAirport={selectedOriginAirport}
          isMobileView={isMobileView}
          isDeparture={false} // Set to false for arrival field
        />
      </div>

      {/* Dates & Passengers with standardized colors and borders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-6">
        {/* Date Range Picker */}
        <div className="relative">
          <DateRangePicker
            mode={tripType === "oneway" ? "single" : "range"}
            startDate={departDate}
            endDate={tripType === "roundtrip" ? returnDate : undefined}
            onChange={handleDateChange}
            minDate={new Date()}
            startPlaceholder="Ngày đi"
            endPlaceholder="Ngày về"
          />
        </div>

        {/* Flight Passengers - using PassengersSelect component */}
        <PassengersSelect
          passengers={passengers}
          onChange={setPassengers}
          label="Hành khách"
          isMobileView={isMobileView}
          isOpen={openDropdown === "flightPassengers"}
          onToggle={() => toggleDropdown("flightPassengers")}
          dropdownId="flightPassengers"
        />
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

export default FlightSearchForm;
