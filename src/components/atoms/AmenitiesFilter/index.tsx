import React, { useState, useRef } from "react";
import { MagnifyingGlassIcon, CheckIcon } from "@heroicons/react/24/outline";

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
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Filter amenities by search term
  const filteredAmenities = availableAmenities.filter((amenity) =>
    amenity.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Toggle selection of an amenity
  const toggleAmenity = (amenity: string) => {
    const newAmenities = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter((a) => a !== amenity)
      : [...selectedAmenities, amenity];

    onChange(newAmenities);
  };

  // Clear all selected amenities
  const clearAllAmenities = (e: React.MouseEvent) => {
    e.preventDefault();
    onChange([]);
  };

  return (
    <div className="w-full">
      {/* Header with counter and search */}
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-medium">
          {selectedAmenities.length > 0 ? (
            <span className="text-blue-600">
              {selectedAmenities.length} tiện nghi đã chọn
            </span>
          ) : (
            <span className="text-gray-600">Chọn tiện nghi</span>
          )}
        </div>

        {selectedAmenities.length > 0 && (
          <button
            type="button"
            onClick={clearAllAmenities}
            className="text-sm text-red-600 hover:text-red-800 py-1 px-2 rounded hover:bg-red-50"
          >
            Bỏ chọn tất cả
          </button>
        )}
      </div>

      {/* Search box */}
      <div className="mb-3">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Tìm tiện nghi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Amenities grid - directly visible */}
      <div className="max-h-[300px] overflow-y-auto border border-gray-200 rounded-lg p-2">
        {filteredAmenities.length > 0 ? (
          <div className="grid grid-cols-1 gap-2">
            {filteredAmenities.map((amenity) => (
              <div
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors ${
                  selectedAmenities.includes(amenity)
                    ? "bg-blue-50 text-blue-700"
                    : "hover:bg-gray-50"
                }`}
                role="checkbox"
                aria-checked={selectedAmenities.includes(amenity)}
              >
                <div
                  className={`w-5 h-5 mr-3 flex-shrink-0 rounded border ${
                    selectedAmenities.includes(amenity)
                      ? "border-blue-500 bg-blue-500"
                      : "border-gray-300"
                  } flex items-center justify-center`}
                >
                  {selectedAmenities.includes(amenity) && (
                    <CheckIcon className="h-3 w-3 text-white" />
                  )}
                </div>
                <span className="text-sm">{amenity}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 text-sm text-gray-500 text-center">
            Không tìm thấy tiện nghi
          </div>
        )}
      </div>
    </div>
  );
};

export default AmenitiesFilter;
