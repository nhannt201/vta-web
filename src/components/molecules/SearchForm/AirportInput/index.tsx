import React, { useState, useEffect, useRef } from "react";
import {
  ChevronDownIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import { formStyles } from "@/styles/formStyles";
import { Airport } from "@/config/site";
import SlideUpModal from "@/components/atoms/Modal/SlideUpModal";
import { scrollIntoViewWithinContainer } from "../SearchFormContext";

interface AirportInputProps {
  value: string;
  onChange: (value: string) => void;
  onSelect: (airport: Airport) => void;
  placeholder: string;
  label: string;
  airports: Airport[];
  selectedAirport: Airport | null;
  filterOutAirport?: Airport | null;
  icon?: React.ReactNode;
  isMobileView?: boolean;
  isDeparture?: boolean; // Add this to identify if it's departure field
}

const AirportInput: React.FC<AirportInputProps> = ({
  value,
  onChange,
  onSelect,
  placeholder,
  label,
  airports,
  selectedAirport,
  filterOutAirport,
  icon,
  isMobileView = false,
  isDeparture = false, // Default to false
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const inputRef = useRef<HTMLDivElement>(null);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    setSearchTerm(newValue);

    if (isMobileView) {
      // In mobile mode, open modal instead of dropdown
      if (!isModalOpen) {
        setIsModalOpen(true);
      }
    } else {
      // In desktop mode, show suggestions dropdown
      setShowSuggestions(true);
    }
  };

  // Handle input focus
  const handleInputFocus = () => {
    if (isMobileView) {
      setIsModalOpen(true);
    } else {
      setShowSuggestions(true);
    }
  };

  // Filter airports based on search term and excluded airport
  const getFilteredAirports = () => {
    let filtered = airports;

    // Filter out excluded airport (e.g., don't show origin in destination dropdown)
    if (filterOutAirport) {
      filtered = filtered.filter(
        (airport) => airport.code !== filterOutAirport.code,
      );
    }

    // Filter by search term if provided
    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (airport) =>
          airport.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
          airport.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          airport.code.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    return filtered;
  };

  // Check if an airport is selected
  const isAirportSelected = (airport: Airport): boolean => {
    if (selectedAirport) {
      return selectedAirport.code === airport.code;
    }

    const code = airport.code;
    const pattern = new RegExp(`\\(${code}\\)$`);
    return pattern.test(value);
  };

  // Handle airport selection
  const handleSelectAirport = (airport: Airport) => {
    onSelect(airport);
    setShowSuggestions(false);
    setIsModalOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Scroll selected item into view
  useEffect(() => {
    if (showSuggestions) {
      const selectedItem = document.querySelector(".airport-item.bg-blue-50");
      const container = document.querySelector(
        ".airport-suggestions-container",
      );
      scrollIntoViewWithinContainer(selectedItem, container);
    }
  }, [showSuggestions]);

  // Get the appropriate icon for the input
  const getIcon = () => {
    if (icon) return icon;

    // Use the original icon for departure (rotated) or arrival
    return (
      <PaperAirplaneIcon
        className={`${formStyles.icon} ${isDeparture ? "rotate-45" : ""}`}
      />
    );
  };

  return (
    <>
      {/* Desktop input */}
      <div className="relative" ref={inputRef}>
        <div className="relative">
          <div className={formStyles.iconContainer}>{getIcon()}</div>

          {/* Floating label */}
          <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 pointer-events-none">
            <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm text-[8px] sm:text-[10px] font-medium whitespace-nowrap">
              {label}
            </span>
          </div>

          <input
            type="text"
            className={formStyles.input}
            placeholder={placeholder}
            value={value}
            onChange={handleInputChange}
            onClick={handleInputFocus}
            autoComplete="off"
          />
          <ChevronDownIcon
            className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${
              showSuggestions ? "rotate-180" : ""
            }`}
          />
        </div>

        {/* Suggestions dropdown (desktop only) */}
        {!isMobileView && showSuggestions && (
          <div className={`${formStyles.dropdownContainer}`}>
            <div
              className="airport-suggestions-container overflow-y-auto"
              style={{ maxHeight: "250px" }}
            >
              {getFilteredAirports().map((airport) => (
                <div
                  key={airport.code}
                  className={`airport-item p-2 sm:p-3 hover:bg-gray-100 cursor-pointer ${
                    isAirportSelected(airport) ? "bg-blue-50" : ""
                  }`}
                  onClick={() => handleSelectAirport(airport)}
                >
                  <div className="font-medium text-xs sm:text-sm">
                    {airport.city} ({airport.code})
                  </div>
                  <div className="text-xxs sm:text-xs text-gray-500">
                    {airport.name}, {airport.country}
                  </div>
                </div>
              ))}

              {getFilteredAirports().length === 0 && (
                <div className="p-3 text-center text-gray-500 text-xs">
                  Không tìm thấy kết quả phù hợp.
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Modal */}
      {isMobileView && (
        <SlideUpModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Chọn ${label.toLowerCase()}`}
          height="tall"
        >
          <div className="p-4 flex flex-col h-full">
            {/* Search input */}
            <div className="mb-4 relative">
              <input
                type="text"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={`Tìm ${placeholder.toLowerCase()}`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              {searchTerm && (
                <button
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  onClick={() => setSearchTerm("")}
                >
                  <ChevronDownIcon className="h-5 w-5 text-gray-400" />
                </button>
              )}
            </div>

            {/* Results list */}
            <div className="flex-1 overflow-y-auto pb-4">
              {getFilteredAirports().map((airport) => (
                <div
                  key={airport.code}
                  className="px-2 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50"
                  onClick={() => handleSelectAirport(airport)}
                >
                  <div className="font-medium">
                    {airport.city} ({airport.code})
                  </div>
                  <div className="text-xs text-gray-500">
                    {airport.name}, {airport.country}
                  </div>
                </div>
              ))}

              {getFilteredAirports().length === 0 && (
                <div className="p-4 text-center text-gray-500">
                  Không tìm thấy kết quả phù hợp.
                </div>
              )}
            </div>

            {/* Use search input button */}
            <div className="mt-4 p-4 border-t border-gray-200">
              <button
                type="button"
                className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium"
                onClick={() => {
                  // Use the current search term as custom input
                  onChange(searchTerm);
                  setIsModalOpen(false);
                }}
              >
                Sử dụng &quot;{searchTerm}&quot;
              </button>
            </div>
          </div>
        </SlideUpModal>
      )}
    </>
  );
};

export default AirportInput;
