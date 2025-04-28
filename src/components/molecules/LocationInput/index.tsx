'use client';
import React, { useState, useEffect, useRef } from 'react';
import {
  MapPinIcon,
  XMarkIcon,
  HomeIcon,
  GlobeAsiaAustraliaIcon,
} from '@heroicons/react/24/outline';
import LocationPickerModal from './LocationPickerModal';
import { getAllLocations, LocationItem, searchLocations } from './locationData';

interface LocationInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  id?: string;
  labelText?: string;
  allowCustomInput?: boolean; // New prop to allow custom input
}

const LocationInput: React.FC<LocationInputProps> = ({
  value,
  onChange,
  placeholder = 'Địa điểm, khách sạn hoặc từ khóa...',
  className = '',
  id = 'location-input',
  labelText = 'Điểm đến',
  allowCustomInput = true, // Default to true to allow custom input
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<LocationItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LocationItem | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Check if we're on mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    // Initial check
    checkIfMobile();

    // Add listener for window resize
    window.addEventListener('resize', checkIfMobile);

    // Cleanup
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);

  // Find matching location item for current value
  useEffect(() => {
    if (value) {
      // Try to find an exact match for the current value in our location data
      const exactMatch = getAllLocations().find(
        item => item.name.toLowerCase() === value.toLowerCase(),
      );

      if (exactMatch) {
        setSelectedItem(exactMatch);
      } else {
        // If no exact match, create a custom location item
        setSelectedItem(null);
      }
    } else {
      setSelectedItem(null);
    }
  }, [value]);

  // Handle search when value changes
  useEffect(() => {
    if (value.length > 0) {
      // Search across all location types
      const results = searchLocations(value);
      setSearchResults(results.slice(0, 8)); // Limit to 8 results
    } else {
      // Return popular/featured items when no search term
      setSearchResults(getAllLocations().slice(0, 8));
    }
  }, [value]);

  // Handle clicks outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleFocus = () => {
    if (isMobile) {
      // Open modal on mobile
      setIsModalOpen(true);
    } else {
      // Show dropdown on desktop
      setIsFocused(true);
    }
  };

  const handleClear = () => {
    onChange('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleSelect = (
    location: LocationItem | null,
    customValue?: string,
  ) => {
    // If location is null but customValue is provided, use the custom value
    if (!location && customValue) {
      onChange(customValue);
    } else if (location) {
      onChange(location.name);
    }
    setIsFocused(false);
  };

  // Get icon based on location type
  const getIconForType = (type: string) => {
    switch (type) {
      case 'continent':
      case 'country':
      case 'region':
        return (
          <GlobeAsiaAustraliaIcon className="h-5 w-5 text-gray-400 mr-2" />
        );
      case 'city':
        return <MapPinIcon className="h-5 w-5 text-gray-400 mr-2" />;
      case 'hotel':
        return <HomeIcon className="h-5 w-5 text-gray-400 mr-2" />;
      default:
        return <MapPinIcon className="h-5 w-5 text-gray-400 mr-2" />;
    }
  };

  // Get descriptive text based on location type
  const getLabelForType = (type: string): string => {
    switch (type) {
      case 'continent':
        return 'Châu lục';
      case 'country':
        return 'Quốc gia';
      case 'region':
        return 'Vùng miền';
      case 'city':
        return 'Thành phố';
      case 'hotel':
        return 'Khách sạn';
      case 'category':
        return 'Thể loại du lịch';
      default:
        return type;
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {/* Icon */}
        <div className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 bg-blue-100 rounded-full">
          <HomeIcon className="h-2 w-2 sm:h-2.5 sm:w-2.5 text-blue-700" />
        </div>

        {/* Floating Label */}
        <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 pointer-events-none">
          <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm text-[8px] sm:text-[10px] font-medium whitespace-nowrap">
            {labelText}
          </span>
        </div>

        <input
          id={id}
          ref={inputRef}
          type="text"
          className="w-full pl-8 sm:pl-10 pr-8 sm:pr-10 py-2 sm:py-3 text-xs sm:text-sm border border-gray-300 focus:border-gray-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-500 transition-all"
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={handleFocus}
          onClick={handleFocus}
        />

        {/* Clear button */}
        {value && (
          <button
            type="button"
            className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-6 h-6"
            onClick={handleClear}
            aria-label="Xóa tìm kiếm"
          >
            <XMarkIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
          </button>
        )}
      </div>

      {/* Dropdown for desktop */}
      {isFocused && !isMobile && (
        <div
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-72 overflow-y-auto"
        >
          {/* Section title */}
          {value.length === 0 && (
            <div className="px-4 py-2 text-xs font-medium text-gray-500 bg-gray-50 border-b border-gray-100">
              Địa điểm phổ biến
            </div>
          )}

          {/* Results list */}
          <div className="py-1">
            {searchResults.length > 0 ? (
              searchResults.map(item => (
                <div
                  key={`${item.type}-${item.id}`}
                  className="px-4 py-2 hover:bg-gray-50 cursor-pointer flex items-center"
                  onClick={() => handleSelect(item)}
                >
                  {getIconForType(item.type)}
                  <div>
                    <div className="text-sm text-gray-700">{item.name}</div>
                    <div className="text-xs text-gray-500">
                      {getLabelForType(item.type)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-4 py-2 text-sm text-gray-500">
                Không tìm thấy kết quả phù hợp
              </div>
            )}

            {/* Add option to use custom text if allowCustomInput is true and we have input text */}
            {allowCustomInput && value && searchResults.length === 0 && (
              <div
                className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center border-t border-gray-100"
                onClick={() => handleSelect(null, value)}
              >
                <MapPinIcon className="h-5 w-5 text-blue-500 mr-2" />
                <div>
                  <div className="text-sm text-blue-600 font-medium">
                    Sử dụng &quot;{value}&quot;
                  </div>
                  <div className="text-xs text-gray-500">
                    Tìm kiếm với địa điểm tự nhập
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile modal - Pass selectedItem as a prop */}
      <LocationPickerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelect={item => {
          onChange(item.name);
          setSelectedItem(item);
          setIsModalOpen(false);
        }}
        onUseCustomValue={customValue => {
          onChange(customValue);
          setIsModalOpen(false);
        }}
        initialValue={value}
        allowCustomInput={allowCustomInput}
        currentSelection={selectedItem}
      />
    </div>
  );
};

export default LocationInput;
