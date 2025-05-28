'use client';
import React, { useState, useEffect, useRef, KeyboardEvent } from 'react';
import {
  ChevronDownIcon,
  PaperAirplaneIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { formStyles } from '@/styles/formStyles';
import { AirportInputProps, GroupedAirports } from './types';
import HighlightMatch from './HighlightMatch';
import MobileAirportInput from './MobileAirportInput';
import {
  calculateSearchScore,
  convertToAirport,
  isAirportSelected,
} from './airportUtils';
import { geocodeData, GeoCodeItem } from '@/data/geocode';

const AirportInput: React.FC<AirportInputProps> = ({
  value,
  onChange,
  onSelect,
  placeholder,
  label,
  selectedAirport,
  filterOutAirport,
  icon,
  isMobileView = false,
  isDeparture = false,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [groupedResults, setGroupedResults] = useState<GroupedAirports[]>([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [flatResults, setFlatResults] = useState<GeoCodeItem[]>([]);

  const inputRef = useRef<HTMLDivElement>(null);
  const inputFieldRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Get all airports from geocodeData grouped by category
  const getAllAirportsGrouped = (): GroupedAirports[] => {
    const result: GroupedAirports[] = [];
    const languageData = geocodeData[0];

    languageData.datas.forEach(category => {
      if (category.dataGeoCode && category.dataGeoCode.length > 0) {
        result.push({
          title: category.title,
          airports: [...category.dataGeoCode],
        });
      }

      if (category.subData && category.subData.length > 0) {
        category.subData.forEach(subCategory => {
          if (subCategory.dataGeoCode && subCategory.dataGeoCode.length > 0) {
            result.push({
              title: `${category.title} - ${subCategory.title}`,
              airports: [...subCategory.dataGeoCode],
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
    const languageData = geocodeData[0];

    languageData.datas.forEach(category => {
      if (category.dataGeoCode.length > 0) {
        allAirports.push(...category.dataGeoCode);
      }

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
    setFocusedIndex(-1);

    if (isMobileView) {
      if (!isModalOpen) {
        setIsModalOpen(true);
      }
    } else {
      setShowSuggestions(true);
    }
  };

  // Try to auto-complete when user stops typing
  const tryAutoComplete = (term: string) => {
    if (!term) return;

    const allAirports = getAllAirports();
    const searchTermLower = term.toLowerCase();

    const filteredAirports = filterOutAirport
      ? allAirports.filter(airport => airport.code !== filterOutAirport.code)
      : allAirports;

    // Exact match with a code
    const exactCodeMatch = filteredAirports.find(
      airport => airport.code.toLowerCase() === searchTermLower,
    );

    if (exactCodeMatch) {
      handleSelectAirport(exactCodeMatch);
      return;
    }

    // Exact match with a city name
    const exactCityMatch = filteredAirports.find(
      airport => airport.cityName.toLowerCase() === searchTermLower,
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
          airport.cityName.toLowerCase() === cityName.toLowerCase(),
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
          const nextIndex =
            prevIndex < flatResults.length - 1 ? prevIndex + 1 : 0;
          scrollToItem(nextIndex);
          return nextIndex;
        });
        break;

      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex(prevIndex => {
          const nextIndex =
            prevIndex > 0 ? prevIndex - 1 : flatResults.length - 1;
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
  const getFilteredAirportsGrouped = (searchQuery: string = ''): GroupedAirports[] => {
    const results: GroupedAirports[] = [];
    const allGroups = getAllAirportsGrouped();

    // Create a special group for the selected airport if it exists
    if (selectedAirport && !searchQuery.trim()) {
      const selectedAirportData = getAllAirports().find(
        airport => airport.code === selectedAirport.code,
      );

      if (selectedAirportData) {
        results.push({
          title: 'Đã chọn',
          airports: [selectedAirportData],
        });
      }
    }

    // If search term is provided, filter and sort by relevance
    if (searchQuery.trim()) {
      const searchTerms = searchQuery
        .toLowerCase()
        .split(/\s+/)
        .filter(term => term.length > 0);

      if (searchTerms.length > 0) {
        allGroups.forEach(group => {
          const filteredAirports = group.airports.filter(airport => {
            if (filterOutAirport && airport.code === filterOutAirport.code) {
              return false;
            }

            const cityNameLower = airport.cityName.toLowerCase();
            const codeLower = airport.code.toLowerCase();
            const countryNameLower = airport.countryName.toLowerCase();

            return searchTerms.some(
              term =>
                cityNameLower.includes(term) ||
                codeLower.includes(term) ||
                countryNameLower.includes(term),
            );
          });

          const sortedAirports = filteredAirports.sort((a, b) => {
            const scoreA = calculateSearchScore(a, searchTerms);
            const scoreB = calculateSearchScore(b, searchTerms);

            if (scoreB !== scoreA) {
              return scoreB - scoreA;
            }

            return a.cityName.localeCompare(b.cityName);
          });

          if (sortedAirports.length > 0) {
            results.push({
              title: group.title,
              airports: sortedAirports,
            });
          }
        });
      }
    } else {
      // If no search term, include all groups but filter out excluded airport
      allGroups.forEach(group => {
        const filteredAirports = group.airports.filter(
          airport =>
            !filterOutAirport || airport.code !== filterOutAirport.code,
        );

        const airportsWithoutSelected = selectedAirport
          ? filteredAirports.filter(
            airport => airport.code !== selectedAirport.code,
          )
          : filteredAirports;

        const sortedAirports = airportsWithoutSelected.sort((a, b) => {
          if (a.fontWeight && !b.fontWeight) return -1;
          if (!a.fontWeight && b.fontWeight) return 1;
          return a.cityName.localeCompare(b.cityName);
        });

        if (sortedAirports.length > 0) {
          results.push({
            title: group.title,
            airports: sortedAirports,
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
    setFocusedIndex(-1);
  };

  // Update grouped results when value changes (for desktop search)
  useEffect(() => {
    if (!isMobileView) {
      const groups = getFilteredAirportsGrouped(value);
      setGroupedResults(groups);
      updateFlatResults(groups);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, filterOutAirport, selectedAirport, isMobileView]);

  // Handle airport selection
  const handleSelectAirport = (airport: GeoCodeItem) => {
    const airportFormat = convertToAirport(airport);
    onChange(`${airport.cityName} (${airport.code})`);
    onSelect(airportFormat);
    setShowSuggestions(false);
    setIsModalOpen(false);
  };

  // Clear input
  const handleClearInput = () => {
    onChange('');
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
        <div
          className={`font-medium text-xs sm:text-sm ${airport.fontWeight || isSelected ? 'font-bold' : ''}`}
        >
          <HighlightMatch
            text={`${airport.cityName} (${airport.code})`}
            highlight={value}
          />
        </div>
        <div className="text-xxs sm:text-xs text-gray-500">
          <HighlightMatch text={airport.countryName} highlight={value} />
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
                    {group.airports.map(airport => {
                      const globalIndex = flatResults.findIndex(
                        a => a.code === airport.code,
                      );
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
        <MobileAirportInput
          value={value}
          onChange={onChange}
          onSelect={onSelect}
          placeholder={placeholder}
          label={label}
          selectedAirport={selectedAirport}
          filterOutAirport={filterOutAirport}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};

export default AirportInput;
