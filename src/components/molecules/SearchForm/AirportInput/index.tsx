'use client';
import React, { useState, useEffect, useRef, KeyboardEvent } from 'react';
import {
  ChevronDownIcon,
  PaperAirplaneIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { formStyles } from '@/styles/formStyles';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { geocodeData, GeoCodeItem } from './data';
import { AirportInputProps, GroupedAirports } from './types';
import HighlightMatch from './HighlightMatch';
import { calculateSearchScore, convertToAirport, isAirportSelected } from './airportUtils';

const AirportInput: React.FC<AirportInputProps> = ({
  value,
  onChange,
  onSelect,
  placeholder,
  label,
  airports, // Keep but don't use
  selectedAirport,
  filterOutAirport,
  icon,
  isMobileView = false,
  isDeparture = false,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [groupedResults, setGroupedResults] = useState<GroupedAirports[]>([]);
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [flatResults, setFlatResults] = useState<GeoCodeItem[]>([]);

  const inputRef = useRef<HTMLDivElement>(null);
  const inputFieldRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Get all airports from geocodeData grouped by category
  const getAllAirportsGrouped = (): GroupedAirports[] => {
    const result: GroupedAirports[] = [];

    // Use Vietnamese language data by default (first in the array)
    const languageData = geocodeData[0];

    // Process each main category
    languageData.datas.forEach(category => {
      // Add airports from top-level dataGeoCode if exists
      if (category.dataGeoCode && category.dataGeoCode.length > 0) {
        result.push({
          title: category.title,
          airports: [...category.dataGeoCode]
        });
      }

      // Add airports from subcategories if they exist
      if (category.subData && category.subData.length > 0) {
        category.subData.forEach(subCategory => {
          if (subCategory.dataGeoCode && subCategory.dataGeoCode.length > 0) {
            result.push({
              title: `${category.title} - ${subCategory.title}`,
              airports: [...subCategory.dataGeoCode]
            });
          }
        });
      }
    });

    return result;
  };

  // Get all airports as a flat list
  const getAllAirports = (): GeoCodeItem[] => {
    const allAirports: GeoCodeItem[] = [];

    // Use Vietnamese language data by default (first in the array)
    const languageData = geocodeData[0];

    // Loop through each category
    languageData.datas.forEach(category => {
      // Add airports from top-level dataGeoCode
      if (category.dataGeoCode.length > 0) {
        allAirports.push(...category.dataGeoCode);
      }

      // Loop through subcategories if they exist
      if (category.subData.length > 0) {
        category.subData.forEach(subCategory => {
          if (subCategory.dataGeoCode.length > 0) {
            allAirports.push(...subCategory.dataGeoCode);
          }
        });
      }
    });

    return allAirports;
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    setSearchTerm(newValue);
    setFocusedIndex(-1); // Reset focus when input changes

    // Clear any existing timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    if (isMobileView) {
      // In mobile mode, open modal instead of dropdown
      if (!isModalOpen) {
        setIsModalOpen(true);
      }
    } else {
      // In desktop mode, show suggestions dropdown
      setShowSuggestions(true);

      // Set a timeout to try auto-complete after user stops typing
      const newTimeout = setTimeout(() => {
        tryAutoComplete(newValue);
      }, 300);

      setSearchTimeout(newTimeout);
    }
  };

  // Try to auto-complete when user stops typing
  const tryAutoComplete = (term: string) => {
    if (!term) return;

    const allAirports = getAllAirports();
    const searchTermLower = term.toLowerCase();

    // Filter out excluded airport
    const filteredAirports = filterOutAirport
      ? allAirports.filter(airport => airport.code !== filterOutAirport.code)
      : allAirports;

    // Exact match with a code
    const exactCodeMatch = filteredAirports.find(
      airport => airport.code.toLowerCase() === searchTermLower
    );

    if (exactCodeMatch) {
      handleSelectAirport(exactCodeMatch);
      return;
    }

    // Exact match with a city name
    const exactCityMatch = filteredAirports.find(
      airport => airport.cityName.toLowerCase() === searchTermLower
    );

    if (exactCityMatch) {
      handleSelectAirport(exactCityMatch);
      return;
    }

    // Check for perfect match with "City (CODE)" format
    const cityCodeRegex = /^(.+)\s+\(([A-Z]{3})\)$/i;
    const match = term.match(cityCodeRegex);

    if (match) {
      const [, cityName, code] = match;
      const cityCodeMatch = filteredAirports.find(
        airport =>
          airport.code.toLowerCase() === code.toLowerCase() &&
          airport.cityName.toLowerCase() === cityName.toLowerCase()
      );

      if (cityCodeMatch) {
        handleSelectAirport(cityCodeMatch);
      }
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

  // Toggle dropdown when arrow is clicked
  const handleArrowClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isMobileView) {
      setIsModalOpen(prev => !prev);
    } else {
      setShowSuggestions(prev => !prev);

      // Focus the input when opening the dropdown
      if (!showSuggestions && inputFieldRef.current) {
        inputFieldRef.current.focus();
      }
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || flatResults.length === 0) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex(prevIndex => {
          const nextIndex = prevIndex < flatResults.length - 1 ? prevIndex + 1 : 0;
          scrollToItem(nextIndex);
          return nextIndex;
        });
        break;

      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex(prevIndex => {
          const nextIndex = prevIndex > 0 ? prevIndex - 1 : flatResults.length - 1;
          scrollToItem(nextIndex);
          return nextIndex;
        });
        break;

      case 'Tab':
        if (focusedIndex >= 0 && focusedIndex < flatResults.length) {
          e.preventDefault();
          handleSelectAirport(flatResults[focusedIndex]);
        }
        break;

      case 'Enter':
        if (focusedIndex >= 0 && focusedIndex < flatResults.length) {
          e.preventDefault();
          handleSelectAirport(flatResults[focusedIndex]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        setShowSuggestions(false);
        break;
    }
  };

  // Scroll to a focused item
  const scrollToItem = (index: number) => {
    if (index < 0 || !listRef.current) return;

    const item = listRef.current.querySelector(`[data-index="${index}"]`);
    if (item) {
      item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  };

  // Filter and sort airports based on search term and excluded airport
  const getFilteredAirportsGrouped = (): GroupedAirports[] => {
    const results: GroupedAirports[] = [];
    const allGroups = getAllAirportsGrouped();

    // Create a special group for the selected airport if it exists
    if (selectedAirport && !searchTerm.trim()) {
      const selectedAirportData = getAllAirports().find(
        airport => airport.code === selectedAirport.code
      );

      if (selectedAirportData) {
        results.push({
          title: "Đã chọn",
          airports: [selectedAirportData]
        });
      }
    }

    // If search term is provided, filter and sort by relevance
    if (searchTerm.trim()) {
      // Split search term into keywords for better matching
      const searchTerms = searchTerm
        .toLowerCase()
        .split(/\s+/)
        .filter(term => term.length > 0);

      if (searchTerms.length > 0) {
        // Process each group
        allGroups.forEach(group => {
          // Filter airports in this group
          const filteredAirports = group.airports.filter(airport => {
            // First, filter out the excluded airport if provided
            if (filterOutAirport && airport.code === filterOutAirport.code) {
              return false;
            }

            const cityNameLower = airport.cityName.toLowerCase();
            const codeLower = airport.code.toLowerCase();
            const countryNameLower = airport.countryName.toLowerCase();

            return searchTerms.some(term =>
              cityNameLower.includes(term) ||
              codeLower.includes(term) ||
              countryNameLower.includes(term)
            );
          });

          // Sort airports in this group by relevance score
          const sortedAirports = filteredAirports.sort((a, b) => {
            const scoreA = calculateSearchScore(a, searchTerms);
            const scoreB = calculateSearchScore(b, searchTerms);

            if (scoreB !== scoreA) {
              return scoreB - scoreA; // Higher score first
            }

            // If scores are equal, sort alphabetically by city name
            return a.cityName.localeCompare(b.cityName);
          });

          // Only add groups that have matching airports
          if (sortedAirports.length > 0) {
            results.push({
              title: group.title,
              airports: sortedAirports
            });
          }
        });
      }
    } else {
      // If no search term, include all groups but filter out excluded airport
      allGroups.forEach(group => {
        const filteredAirports = group.airports.filter(airport =>
          !filterOutAirport || airport.code !== filterOutAirport.code
        );

        // Also filter out the selected airport as it's already shown at the top
        const airportsWithoutSelected = selectedAirport
          ? filteredAirports.filter(airport => airport.code !== selectedAirport.code)
          : filteredAirports;

        // Sort by featured/popular first, then alphabetically
        const sortedAirports = airportsWithoutSelected.sort((a, b) => {
          // Featured/Popular airports first
          if (a.fontWeight && !b.fontWeight) return -1;
          if (!a.fontWeight && b.fontWeight) return 1;

          // Then sort alphabetically by city name
          return a.cityName.localeCompare(b.cityName);
        });

        if (sortedAirports.length > 0) {
          results.push({
            title: group.title,
            airports: sortedAirports
          });
        }
      });
    }

    return results;
  };

  // Update flat results list for keyboard navigation
  const updateFlatResults = (groups: GroupedAirports[]) => {
    const flatList: GeoCodeItem[] = [];
    groups.forEach(group => {
      flatList.push(...group.airports);
    });
    setFlatResults(flatList);
    setFocusedIndex(-1); // Reset focused index when results change
  };

  // Update grouped results when search changes
  useEffect(() => {
    const groups = getFilteredAirportsGrouped();
    setGroupedResults(groups);
    updateFlatResults(groups);
  }, [searchTerm, filterOutAirport, selectedAirport]);

  // Handle airport selection
  const handleSelectAirport = (airport: GeoCodeItem) => {
    // Convert GeoCodeItem to Airport format
    const airportFormat = convertToAirport(airport);

    // Display format: City (CODE)
    onChange(`${airport.cityName} (${airport.code})`);

    // Pass the airport object to parent component
    onSelect(airportFormat);

    setShowSuggestions(false);
    setIsModalOpen(false);
    setSearchTerm('');
  };

  // Clear input
  const handleClearInput = () => {
    onChange('');
    setSearchTerm('');
    // Focus the input after clearing
    if (inputFieldRef.current) {
      inputFieldRef.current.focus();
    }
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

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get the appropriate icon for the input
  const getIcon = () => {
    if (icon) return icon;

    // Use the original icon for departure (rotated) or arrival
    return (
      <PaperAirplaneIcon
        className={`${formStyles.icon} ${isDeparture ? 'rotate-45' : ''}`}
      />
    );
  };

  // Render an airport item (extracted for readability)
  const renderAirportItem = (airport: GeoCodeItem, index: number) => {
    const isFocused = index === focusedIndex;
    const isSelected = isAirportSelected(airport, selectedAirport, value);

    return (
      <div
        key={airport.code}
        data-index={index}
        data-code={airport.code}
        className={`airport-item p-2 sm:p-3 hover:bg-gray-100 cursor-pointer 
          ${isSelected ? 'bg-blue-50 font-semibold' : ''} 
          ${isFocused ? 'bg-blue-100' : ''}`}
        onClick={() => handleSelectAirport(airport)}
      >
        <div className={`font-medium text-xs sm:text-sm ${airport.fontWeight || isSelected ? 'font-bold' : ''}`}>
          <HighlightMatch
            text={`${airport.cityName} (${airport.code})`}
            highlight={searchTerm}
          />
        </div>
        <div className="text-xxs sm:text-xs text-gray-500">
          <HighlightMatch
            text={airport.countryName}
            highlight={searchTerm}
          />
        </div>
      </div>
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
            onKeyDown={handleKeyDown}
            autoComplete="off"
            ref={inputFieldRef}
          />

          {/* Clear button if input has value */}
          {value && (
            <button
              type="button"
              onClick={handleClearInput}
              className="absolute right-8 sm:right-10 top-1/2 transform -translate-y-1/2 p-1"
            >
              <XMarkIcon className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}

          {/* Arrow button - now clickable to toggle dropdown */}
          <div
            onClick={handleArrowClick}
            className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 p-1 cursor-pointer"
          >
            <ChevronDownIcon
              className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 transition-transform ${showSuggestions ? 'rotate-180' : ''}`}
            />
          </div>
        </div>

        {/* Suggestions dropdown (desktop only) */}
        {!isMobileView && showSuggestions && (
          <div className={`${formStyles.dropdownContainer}`}>
            <div
              ref={listRef}
              className="airport-suggestions-container overflow-y-auto"
              style={{ maxHeight: '300px' }}
            >
              {groupedResults.length > 0 ? (
                groupedResults.map((group, groupIndex) => (
                  <div key={groupIndex} className="mb-2">
                    <div className="px-3 py-1 bg-gray-100 text-xs font-medium text-gray-700 sticky top-0">
                      {group.title}
                    </div>
                    {group.airports.map((airport, airportIndex) => {
                      const globalIndex = flatResults.findIndex(a => a.code === airport.code);
                      return renderAirportItem(airport, globalIndex);
                    })}
                  </div>
                ))
              ) : (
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
                onChange={e => setSearchTerm(e.target.value)}
                autoFocus
              />
              {searchTerm && (
                <button
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  onClick={() => setSearchTerm('')}
                >
                  <XMarkIcon className="h-5 w-5 text-gray-400" />
                </button>
              )}
            </div>

            {/* Results list */}
            <div className="flex-1 overflow-y-auto pb-4">
              {groupedResults.length > 0 ? (
                groupedResults.map((group, groupIndex) => (
                  <div key={groupIndex} className="mb-3">
                    <div className="px-2 py-1 bg-gray-100 text-sm font-medium text-gray-700 sticky top-0">
                      {group.title}
                    </div>
                    {group.airports.map(airport => {
                      const globalIndex = flatResults.findIndex(a => a.code === airport.code);
                      const isSelected = isAirportSelected(airport, selectedAirport, value);

                      return (
                        <div
                          key={airport.code}
                          data-code={airport.code}
                          className={`px-2 py-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50
                            ${isSelected ? 'bg-blue-50' : ''}`}
                          onClick={() => handleSelectAirport(airport)}
                        >
                          <div className={`font-medium ${airport.fontWeight || isSelected ? 'font-bold' : ''}`}>
                            <HighlightMatch
                              text={`${airport.cityName} (${airport.code})`}
                              highlight={searchTerm}
                            />
                          </div>
                          <div className="text-xs text-gray-500">
                            <HighlightMatch
                              text={airport.countryName}
                              highlight={searchTerm}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))
              ) : (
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
