import React, { useState, useEffect, useCallback } from "react";
import { useSearchFormContext } from "../SearchFormContext";
import FlightTypeToggle from "./FlightTypeToggle";
import PassengerDropdown from "./PassengerDropdown";
import AirportSearchDropdown from "./AirportSearchDropdown";
import DaterangePicker from "./DaterangePicker";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

interface FlightSearchFormProps {
  showTripType?: boolean;
}

const FlightSearchForm = ({ showTripType = false }: FlightSearchFormProps) => {
  const { flightForm } = useSearchFormContext();
  const [isShortScreen, setIsShortScreen] = useState(false);

  // Check if screen height is small
  useEffect(() => {
    const checkScreenSize = () => {
      setIsShortScreen(window.innerHeight <= 660);
    };

    // Initial check
    checkScreenSize();

    // Add event listener
    window.addEventListener("resize", checkScreenSize);

    // Cleanup
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  // Get button size classes based on screen height
  const getButtonClasses = () => {
    if (isShortScreen) {
      return {
        button: "py-1.5 sm:py-2 px-3 sm:px-4 text-[10px] sm:text-xs",
        icon: "h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1",
      };
    }
    return {
      button: "py-2 sm:py-2.5 px-4 sm:px-6 text-xs sm:text-sm",
      icon: "h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 sm:mr-2",
    };
  };

  const buttonClasses = getButtonClasses();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format the search parameters for the URL
    const params = new URLSearchParams();
    params.append("fromAirport", flightForm.fromAirport.code);
    params.append("toAirport", flightForm.toAirport.code);
    params.append(
      "departDate",
      flightForm.departDate.toISOString().split("T")[0]
    );

    if (flightForm.tripType === "roundtrip" && flightForm.returnDate) {
      params.append(
        "returnDate",
        flightForm.returnDate.toISOString().split("T")[0]
      );
    }

    params.append("adults", flightForm.passengers.adults.toString());
    params.append("children", flightForm.passengers.children.toString());
    params.append("infants", flightForm.passengers.infants.toString());
    params.append("class", flightForm.cabinClass);

    // Redirect to the search results page
    window.location.href = `/tim-chuyen-bay?${params.toString()}`;
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Trip Type Toggle - Only show if showTripType is true */}
      {showTripType && <FlightTypeToggle />}

      {/* Main form elements */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-3">
        {/* Origin field */}
        <div className="relative">
          <AirportSearchDropdown
            type="from"
            label="Sân bay đi"
            placeholder="Chọn sân bay đi"
          />
        </div>

        {/* Destination field */}
        <div className="relative">
          <AirportSearchDropdown
            type="to"
            label="Sân bay đến"
            placeholder="Chọn sân bay đến"
          />
        </div>

        {/* Dates field */}
        <div className="relative">
          <DaterangePicker />
        </div>

        {/* Passengers field */}
        <div className="relative">
          <PassengerDropdown />
        </div>
      </div>

      {/* Submit button - Full width on mobile, right-aligned on larger screens */}
      <div className="flex justify-end">
        <button
          type="submit"
          className={`bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors ${buttonClasses.button} flex items-center justify-center`}
        >
          <MagnifyingGlassIcon className={buttonClasses.icon} />
          Tìm chuyến bay
        </button>
      </div>
    </form>
  );
};

export default FlightSearchForm;
