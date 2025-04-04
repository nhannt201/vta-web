import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  UserGroupIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ArrowsRightLeftIcon,
  ArrowLongRightIcon,
} from "@heroicons/react/24/outline";
import Button from "../../atoms/Button";
import DateRangePicker from "../../molecules/DateRangePicker";
import {
  useSearchForm,
  scrollIntoViewWithinContainer,
} from "./SearchFormContext";
import { airports, Airport } from "@/config/site";
import { formStyles, counterButtonStyles } from "@/styles/formStyles";

interface FlightSearchFormProps {
  showTripType?: boolean;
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

  // Local state for search term filtering
  const [originSearchTerm, setOriginSearchTerm] = useState<string>("");
  const [destinationSearchTerm, setDestinationSearchTerm] =
    useState<string>("");

  // Visibility states
  const [showOriginSuggestions, setShowOriginSuggestions] =
    useState<boolean>(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] =
    useState<boolean>(false);

  // Refs for click outside detection
  const originRef = useRef<HTMLDivElement>(null);
  const destinationRef = useRef<HTMLDivElement>(null);
  const flightPassengersRef = useRef<HTMLDivElement>(null);

  // Add state for origin/destination swap animation
  const [isSwapping, setIsSwapping] = useState(false);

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

  // Handle search input changes
  const handleOriginSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setOrigin(value);
    setOriginSearchTerm(value);
    setShowOriginSuggestions(true);
  };

  const handleDestinationSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDestination(value);
    setDestinationSearchTerm(value);
    setShowDestinationSuggestions(true);
  };

  // Filter functions for suggestions
  const getFilteredOriginResults = (): Airport[] => {
    if (!originSearchTerm.trim() || originSearchTerm === origin) {
      const results = airports;

      // If destination is selected, filter it out from origin options
      if (selectedDestinationAirport) {
        return results.filter(
          (airport) => airport.code !== selectedDestinationAirport.code
        );
      }

      return results;
    }

    const filtered = airports.filter(
      (airport) =>
        airport.city.toLowerCase().includes(originSearchTerm.toLowerCase()) ||
        airport.name.toLowerCase().includes(originSearchTerm.toLowerCase()) ||
        airport.code.toLowerCase().includes(originSearchTerm.toLowerCase())
    );

    // Filter out the selected destination if any
    if (selectedDestinationAirport) {
      return filtered.filter(
        (airport) => airport.code !== selectedDestinationAirport.code
      );
    }

    return filtered;
  };

  const getFilteredDestinationResults = (): Airport[] => {
    if (
      !destinationSearchTerm.trim() ||
      destinationSearchTerm === destination
    ) {
      const results = airports;

      // If origin is selected, filter it out from destination options
      if (selectedOriginAirport) {
        return results.filter(
          (airport) => airport.code !== selectedOriginAirport.code
        );
      }

      return results;
    }

    const filtered = airports.filter(
      (airport) =>
        airport.city
          .toLowerCase()
          .includes(destinationSearchTerm.toLowerCase()) ||
        airport.name
          .toLowerCase()
          .includes(destinationSearchTerm.toLowerCase()) ||
        airport.code.toLowerCase().includes(destinationSearchTerm.toLowerCase())
    );

    // Filter out the selected origin if any
    if (selectedOriginAirport) {
      return filtered.filter(
        (airport) => airport.code !== selectedOriginAirport.code
      );
    }

    return filtered;
  };

  // Selection handlers
  const selectOriginAirport = (airport: Airport): void => {
    setOrigin(`${airport.city} (${airport.code})`);
    setSelectedOriginAirport(airport);
    setOriginSearchTerm("");
    setShowOriginSuggestions(false);
  };

  const selectDestinationAirport = (airport: Airport): void => {
    setDestination(`${airport.city} (${airport.code})`);
    setSelectedDestinationAirport(airport);
    setDestinationSearchTerm("");
    setShowDestinationSuggestions(false);
  };

  // Check if an airport is selected
  const isOriginSelected = (airport: Airport): boolean => {
    if (selectedOriginAirport) {
      return selectedOriginAirport.code === airport.code;
    }

    const code = airport.code;
    const pattern = new RegExp(`\\(${code}\\)$`);
    return pattern.test(origin);
  };

  const isDestinationSelected = (airport: Airport): boolean => {
    if (selectedDestinationAirport) {
      return selectedDestinationAirport.code === airport.code;
    }

    const code = airport.code;
    const pattern = new RegExp(`\\(${code}\\)$`);
    return pattern.test(destination);
  };

  // Handle date changes
  const handleDateChange = (start: Date, end?: Date) => {
    setDepartDate(start);
    if (end) {
      setReturnDate(end);
    }
  };

  // Passenger management
  const handlePassengerChange = (
    type: keyof typeof passengers,
    value: number
  ): void => {
    const total = passengers.adults + passengers.children + passengers.infants;

    // Validation
    if (value < 0) return;
    if (type === "adults" && value === 0) return; // At least 1 adult
    if (total + value - passengers[type] > 9) return; // Max 9 total passengers
    if (type === "infants" && value > passengers.adults) return; // Infants <= adults

    setPassengers({
      ...passengers,
      [type]: value,
    });
  };

  const getTotalPassengers = (): string => {
    const { adults, children, infants } = passengers;
    const total = adults + children + infants;
    return `${total} hành khách`;
  };

  // Handle outside clicks
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        originRef.current &&
        !originRef.current.contains(event.target as Node)
      ) {
        setShowOriginSuggestions(false);
      }

      if (
        destinationRef.current &&
        !destinationRef.current.contains(event.target as Node)
      ) {
        setShowDestinationSuggestions(false);
      }

      if (
        flightPassengersRef.current &&
        !flightPassengersRef.current.contains(event.target as Node) &&
        openDropdown === "flightPassengers"
      ) {
        toggleDropdown("flightPassengers");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdown, toggleDropdown]);

  // Ensure selected items are immediately scrolled into view without animation
  useEffect(() => {
    if (showOriginSuggestions) {
      const selectedItem = document.querySelector(".origin-item.bg-blue-50");
      const container = document.querySelector(".origin-suggestions-container");
      scrollIntoViewWithinContainer(selectedItem, container);
    }
  }, [showOriginSuggestions]);

  useEffect(() => {
    if (showDestinationSuggestions) {
      const selectedItem = document.querySelector(
        ".destination-item.bg-blue-50"
      );
      const container = document.querySelector(
        ".destination-suggestions-container"
      );
      scrollIntoViewWithinContainer(selectedItem, container);
    }
  }, [showDestinationSuggestions]);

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
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm text-gray-700">
                Khứ hồi
              </span>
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
              <span className="ml-1 sm:ml-2 text-xs sm:text-sm text-gray-700">
                Một chiều
              </span>
            </label>
          </div>
        </div>
      )}

      {/* Origin and Destination with standardized borders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 mb-2 sm:mb-4 relative">
        {/* Origin */}
        <div className="relative" ref={originRef}>
          <div className="relative">
            <div className={formStyles.iconContainer}>
              <span className="text-blue-700 text-[8px] sm:text-[10px] font-bold">
                A
              </span>
            </div>
            <input
              type="text"
              className={formStyles.input}
              placeholder="Điểm đi"
              value={origin}
              onChange={handleOriginSearch}
              onClick={() => setShowOriginSuggestions(true)}
              autoComplete="off"
            />
            <ChevronDownIcon
              className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
                showOriginSuggestions ? "rotate-180" : ""
              }`}
            />
          </div>
          {showOriginSuggestions && (
            <div
              className={`${formStyles.dropdownContainer} origin-suggestions-container`}
              style={{ maxHeight: "250px" }}
            >
              <div className="overflow-y-auto" style={{ maxHeight: "250px" }}>
                {getFilteredOriginResults().map((airport) => (
                  <div
                    key={airport.code}
                    className={`origin-item p-2 sm:p-3 hover:bg-gray-100 cursor-pointer ${
                      isOriginSelected(airport) ? "bg-blue-50" : ""
                    }`}
                    onClick={() => selectOriginAirport(airport)}
                  >
                    <div className="font-medium text-xs sm:text-sm">
                      {airport.city} ({airport.code})
                    </div>
                    <div className="text-xxs sm:text-xs text-gray-500">
                      {airport.name}, {airport.country}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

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

        {/* Destination */}
        <div className="relative" ref={destinationRef}>
          <div className="relative">
            <div
              className={formStyles.iconContainer}
              style={{ backgroundColor: "rgb(254, 226, 226)" }}
            >
              <span className="text-red-700 text-[8px] sm:text-[10px] font-bold">
                B
              </span>
            </div>
            <input
              type="text"
              className={formStyles.input}
              placeholder="Điểm đến"
              value={destination}
              onChange={handleDestinationSearch}
              onClick={() => setShowDestinationSuggestions(true)}
              autoComplete="off"
            />
            <ChevronDownIcon
              className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
                showDestinationSuggestions ? "rotate-180" : ""
              }`}
            />
          </div>
          {showDestinationSuggestions && (
            <div
              className={`${formStyles.dropdownContainer} destination-suggestions-container`}
              style={{ maxHeight: "250px" }}
            >
              <div className="overflow-y-auto" style={{ maxHeight: "250px" }}>
                {getFilteredDestinationResults().map((airport) => (
                  <div
                    key={airport.code}
                    className={`destination-item p-2 sm:p-3 hover:bg-gray-100 cursor-pointer ${
                      isDestinationSelected(airport) ? "bg-blue-50" : ""
                    }`}
                    onClick={() => selectDestinationAirport(airport)}
                  >
                    <div className="font-medium text-xs sm:text-sm">
                      {airport.city} ({airport.code})
                    </div>
                    <div className="text-xxs sm:text-xs text-gray-500">
                      {airport.name}, {airport.country}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Visual route indicator - only visible on mobile when both fields have values */}
        {origin && destination && (
          <div className="sm:hidden w-full flex items-center justify-center mt-1 text-xs text-gray-500">
            <span className="bg-blue-100 rounded-full w-3 h-3 flex items-center justify-center mr-1">
              <span className="text-blue-700 text-[6px] font-bold">A</span>
            </span>
            <ArrowLongRightIcon className="h-3 w-3 mx-1 text-gray-400" />
            <span className="bg-red-100 rounded-full w-3 h-3 flex items-center justify-center ml-1">
              <span className="text-red-700 text-[6px] font-bold">B</span>
            </span>
          </div>
        )}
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

        {/* Flight Passengers dropdown with standardized styling */}
        <div className="relative" ref={flightPassengersRef}>
          <div
            className={formStyles.dropdown}
            onClick={() => toggleDropdown("flightPassengers")}
          >
            <div className={formStyles.iconContainer}>
              <UserGroupIcon className={formStyles.icon} />
            </div>
            <span>{getTotalPassengers()}</span>
            <ChevronDownIcon
              className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
                openDropdown === "flightPassengers" ? "rotate-180" : ""
              }`}
            />
          </div>

          {/* Passengers dropdown - standardized counter buttons */}
          {openDropdown === "flightPassengers" && (
            <div className="absolute z-50 w-full right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-3 sm:p-4">
              {/* Adults */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div>
                  <div className="font-medium text-xs sm:text-sm">
                    Người lớn
                  </div>
                  <div className="text-xxs sm:text-xs text-gray-500">
                    Từ 12 tuổi trở lên
                  </div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    className={
                      passengers.adults <= 1
                        ? counterButtonStyles.disabled
                        : counterButtonStyles.enabled
                    }
                    onClick={() =>
                      handlePassengerChange("adults", passengers.adults - 1)
                    }
                    disabled={passengers.adults <= 1}
                  >
                    <span className="text-xs sm:text-sm">-</span>
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                    {passengers.adults}
                  </span>
                  <button
                    type="button"
                    className={
                      passengers.adults +
                        passengers.children +
                        passengers.infants >=
                      9
                        ? counterButtonStyles.disabled
                        : counterButtonStyles.enabled
                    }
                    onClick={() =>
                      handlePassengerChange("adults", passengers.adults + 1)
                    }
                    disabled={
                      passengers.adults +
                        passengers.children +
                        passengers.infants >=
                      9
                    }
                  >
                    <span className="text-xs sm:text-sm">+</span>
                  </button>
                </div>
              </div>

              {/* Children - with standardized styling */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div>
                  <div className="font-medium text-xs sm:text-sm">Trẻ em</div>
                  <div className="text-xxs sm:text-xs text-gray-500">
                    Từ 2 - 11 tuổi
                  </div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    className={
                      passengers.children <= 0
                        ? counterButtonStyles.disabled
                        : counterButtonStyles.enabled
                    }
                    onClick={() =>
                      handlePassengerChange("children", passengers.children - 1)
                    }
                    disabled={passengers.children <= 0}
                  >
                    <span className="text-xs sm:text-sm">-</span>
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                    {passengers.children}
                  </span>
                  <button
                    type="button"
                    className={
                      passengers.adults +
                        passengers.children +
                        passengers.infants >=
                      9
                        ? counterButtonStyles.disabled
                        : counterButtonStyles.enabled
                    }
                    onClick={() =>
                      handlePassengerChange("children", passengers.children + 1)
                    }
                    disabled={
                      passengers.adults +
                        passengers.children +
                        passengers.infants >=
                      9
                    }
                  >
                    <span className="text-xs sm:text-sm">+</span>
                  </button>
                </div>
              </div>

              {/* Infants - with standardized styling */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-xs sm:text-sm">Em bé</div>
                  <div className="text-xxs sm:text-xs text-gray-500">
                    Dưới 2 tuổi
                  </div>
                </div>
                <div className="flex items-center">
                  <button
                    type="button"
                    className={
                      passengers.infants <= 0
                        ? counterButtonStyles.disabled
                        : counterButtonStyles.enabled
                    }
                    onClick={() =>
                      handlePassengerChange("infants", passengers.infants - 1)
                    }
                    disabled={passengers.infants <= 0}
                  >
                    <span className="text-xs sm:text-sm">-</span>
                  </button>
                  <span className="w-6 sm:w-8 text-center text-xs sm:text-sm">
                    {passengers.infants}
                  </span>
                  <button
                    type="button"
                    className={
                      passengers.infants >= passengers.adults ||
                      passengers.adults +
                        passengers.children +
                        passengers.infants >=
                        9
                        ? counterButtonStyles.disabled
                        : counterButtonStyles.enabled
                    }
                    onClick={() =>
                      handlePassengerChange("infants", passengers.infants + 1)
                    }
                    disabled={
                      passengers.infants >= passengers.adults ||
                      passengers.adults +
                        passengers.children +
                        passengers.infants >=
                        9
                    }
                  >
                    <span className="text-xs sm:text-sm">+</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Search Button with standardized styling */}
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
