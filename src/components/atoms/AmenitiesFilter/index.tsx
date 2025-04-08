import React, { useState, useRef, useEffect } from "react";
import {
  MagnifyingGlassIcon,
  CheckIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/24/outline";

interface AmenitiesFilterProps {
  selectedAmenities: string[];
  availableAmenities: string[];
  onChange: (amenities: string[]) => void;
}

const AmenitiesFilter: React.FC<AmenitiesFilterProps> = ({
  selectedAmenities,
  availableAmenities,
  onChange,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [useSingleColumn, setUseSingleColumn] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const SHOW_LIMIT = 3;

  // Filter amenities by search term
  const filteredAmenities = availableAmenities.filter((amenity) =>
    amenity.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Toggle selection of an amenity
  const toggleAmenity = (amenity: string) => {
    const newAmenities = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter((a) => a !== amenity)
      : [...selectedAmenities, amenity];

    onChange(newAmenities);

    // Don't reset search term or change expanded state when selecting an item
    // This keeps the search context active
  };

  // Clear search input but maintain expanded state
  const clearSearch = () => {
    setSearchTerm("");
    searchInputRef.current?.focus();
  };

  // Check if we have any long amenity names that need single column layout
  useEffect(() => {
    // Check if any amenity name is longer than 18 characters
    const hasLongAmenities = availableAmenities.some(
      (name) => name.length > 18,
    );

    // Check container width to determine if we need single column
    const checkWidth = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        setUseSingleColumn(containerWidth < 220 || hasLongAmenities);
      }
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);

    return () => {
      window.removeEventListener("resize", checkWidth);
    };
  }, [availableAmenities]);

  // Handle search activation - track when search is active
  const handleSearchFocus = () => {
    setIsSearchActive(true);
    if (!isExpanded) {
      setIsExpanded(true);
    }
  };

  // Determine how many amenities to show in collapsed state
  const visibleAmenities = isExpanded
    ? filteredAmenities
    : filteredAmenities.slice(0, SHOW_LIMIT);
  const hasMoreAmenities = filteredAmenities.length > SHOW_LIMIT;

  return (
    <div className="w-full" ref={containerRef}>
      {/* Search box - always visible when expanded or searching */}
      {(isExpanded || isSearchActive || selectedAmenities.length === 0) && (
        <div className="mb-2">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-3 w-3" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Tìm tiện nghi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={handleSearchFocus}
              className="w-full pl-7 pr-7 py-1.5 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                type="button"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <XMarkIcon className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Compact amenity list */}
      <div
        className={`rounded-lg ${
          isExpanded
            ? "border border-gray-200 p-2 max-h-[200px] overflow-y-auto"
            : ""
        }`}
      >
        {filteredAmenities.length > 0 ? (
          <div
            className={`grid ${
              useSingleColumn ? "grid-cols-1" : "grid-cols-2"
            } gap-1 text-xs`}
          >
            {visibleAmenities.map((amenity) => (
              <div
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`flex items-center px-2 py-1.5 rounded-md cursor-pointer transition-colors ${
                  selectedAmenities.includes(amenity)
                    ? "bg-blue-50 text-blue-700"
                    : "hover:bg-gray-50"
                }`}
                role="checkbox"
                aria-checked={selectedAmenities.includes(amenity)}
              >
                <div
                  className={`w-3 h-3 mr-1.5 flex-shrink-0 rounded-sm border ${
                    selectedAmenities.includes(amenity)
                      ? "border-blue-500 bg-blue-500"
                      : "border-gray-300"
                  } flex items-center justify-center`}
                >
                  {selectedAmenities.includes(amenity) && (
                    <CheckIcon className="h-2 w-2 text-white" />
                  )}
                </div>
                <span className={useSingleColumn ? "" : "truncate"}>
                  {amenity}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-2 text-xs text-gray-500 text-center">
            Không tìm thấy tiện nghi
          </div>
        )}
      </div>

      {/* Show more/less button - always visible when there are more amenities */}
      {hasMoreAmenities && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 text-xs text-blue-600 hover:text-blue-800 flex items-center"
        >
          {isExpanded ? (
            <>
              <ChevronUpIcon className="h-3 w-3 mr-1" />
              Thu gọn
            </>
          ) : (
            <>
              <ChevronDownIcon className="h-3 w-3 mr-1" />
              Xem thêm ({filteredAmenities.length - SHOW_LIMIT} tiện nghi khác)
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default AmenitiesFilter;
