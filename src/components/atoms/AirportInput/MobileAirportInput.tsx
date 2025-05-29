'use client';
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { debounce } from 'lodash';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { AirportInputProps, GroupedAirports } from './types';
import HighlightMatch from './HighlightMatch';
import {
    calculateSearchScore,
    convertToAirport,
    isAirportSelected,
} from './airportUtils';
import { geocodeData, GeoCodeItem } from '@/data/geocode';

interface MobileAirportInputProps extends AirportInputProps {
    isOpen: boolean;
    onClose: () => void;
}

const MobileAirportInput: React.FC<MobileAirportInputProps> = ({
    value,
    onChange,
    onSelect,
    placeholder,
    label,
    selectedAirport,
    filterOutAirport,
    isOpen,
    onClose,
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    // Get all airports from geocodeData grouped by category
    const getAllAirportsGrouped = useCallback((): GroupedAirports[] => {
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
    }, []);

    // Get all airports as a flat list
    const getAllAirports = useCallback((): GeoCodeItem[] => {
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
    }, []);
    // Create debounced search function using lodash
    const debouncedSearch = useMemo(
        () => debounce((term: string) => {
            setDebouncedSearchTerm(term);
            setIsSearching(false);
        }, 200),
        [/* No dependencies needed here as the debounce callback only uses state setters */]
    );

    // Handle search input change with immediate debouncing
    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setSearchTerm(newValue);
        setIsSearching(true);
        debouncedSearch(newValue);
    }, [debouncedSearch]);

    // Filter and sort airports based on search term
    const groupedResults = useMemo((): GroupedAirports[] => {
        const results: GroupedAirports[] = [];
        const allGroups = getAllAirportsGrouped();

        // Create a special group for the selected airport if it exists
        if (selectedAirport && !debouncedSearchTerm.trim()) {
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
        if (debouncedSearchTerm.trim()) {
            const searchTerms = debouncedSearchTerm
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
                            airports: sortedAirports.slice(0, 10), // Limit results per group for performance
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
    }, [debouncedSearchTerm, filterOutAirport, selectedAirport, getAllAirportsGrouped, getAllAirports]);

    // Handle airport selection
    const handleSelectAirport = useCallback((airport: GeoCodeItem) => {
        const airportFormat = convertToAirport(airport);
        onChange(`${airport.cityName} (${airport.code})`);
        onSelect(airportFormat);
        onClose();
        setSearchTerm('');
    }, [onChange, onSelect, onClose]);
    // Clear search
    const clearSearch = useCallback(() => {
        setSearchTerm('');
        setDebouncedSearchTerm('');
        setIsSearching(false);
        debouncedSearch.cancel(); // Cancel pending debounced calls
    }, [debouncedSearch]);
    // Reset search when modal opens
    useEffect(() => {
        if (isOpen) {
            setSearchTerm('');
            setDebouncedSearchTerm('');
            setIsSearching(false);
            debouncedSearch.cancel(); // Cancel any pending searches
        }
    }, [isOpen, debouncedSearch]);

    return (
        <SlideUpModal
            isOpen={isOpen}
            onClose={onClose}
            title={`Chọn ${label.toLowerCase()}`}
            height="tall"
        >
            {/* Fixed container with specific height to prevent jumping */}
            <div className="flex flex-col h-[70vh] max-h-[600px] min-h-[400px]">
                {/* Fixed search input at the top */}
                <div className="sticky top-0 z-10 p-4 pb-2 bg-white border-b border-gray-100 flex-shrink-0">          <div className="relative">
                    <input
                        type="text"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                        placeholder={`Tìm ${placeholder.toLowerCase()}`}
                        value={searchTerm}
                        onChange={handleSearchChange}
                        autoFocus
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck="false"
                        inputMode="search"
                    />            {(searchTerm || isSearching) && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                            {isSearching && (
                                <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-500 border-t-transparent"></div>
                            )}
                            {searchTerm && (
                                <button
                                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                                    onClick={clearSearch}
                                    type="button"
                                >
                                    <XMarkIcon className="h-4 w-4 text-gray-400" />
                                </button>
                            )}
                        </div>
                    )}
                </div>
                </div>
                {/* Results list with fixed height to prevent modal jumping */}
                <div className="flex-1 overflow-hidden">
                    <div className="h-full overflow-y-auto overscroll-contain px-4 pb-4 scroll-smooth">
                        {isSearching ? (
                            <div className="flex items-center justify-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-500 border-t-transparent"></div>
                                <span className="ml-3 text-gray-500">Đang tìm kiếm...</span>
                            </div>
                        ) : groupedResults.length > 0 ? (
                            <div className="space-y-3 py-2">
                                {groupedResults.map((group, groupIndex) => (
                                    <div key={groupIndex}>                    <div className="sticky top-0 z-5 px-3 py-2 bg-gray-50/90 backdrop-blur-sm text-sm font-semibold text-gray-700 rounded-md mb-2 border-l-4 border-blue-500">
                                        {group.title}
                                    </div>
                                        <div className="space-y-1">
                                            {group.airports.map(airport => {
                                                const isSelected = isAirportSelected(
                                                    airport,
                                                    selectedAirport,
                                                    value,
                                                );

                                                return (<div
                                                    key={airport.code}
                                                    className={`px-4 py-4 rounded-xl cursor-pointer transition-all duration-200 transform active:scale-[0.98]
                              ${isSelected
                                                            ? 'bg-blue-50 border-2 border-blue-200 shadow-sm'
                                                            : 'hover:bg-gray-50 active:bg-gray-100 border-2 border-transparent'
                                                        }`}
                                                    onClick={() => handleSelectAirport(airport)}
                                                >                            <div
                                                    className={`font-medium text-base leading-tight ${airport.fontWeight || isSelected ? 'font-bold text-gray-900' : 'text-gray-800'
                                                        }`}
                                                >
                                                        <HighlightMatch
                                                            text={`${airport.cityName} (${airport.code})`}
                                                            highlight={searchTerm}
                                                        />
                                                    </div>
                                                    <div className="text-sm text-gray-500 mt-1 leading-tight">
                                                        <HighlightMatch
                                                            text={airport.countryName}
                                                            highlight={searchTerm}
                                                        />
                                                    </div>
                                                </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>) : (
                            <div className="flex items-center justify-center h-48 px-4">
                                <div className="text-center text-gray-500 max-w-sm">
                                    <div className="text-4xl mb-4">🔍</div>
                                    <div className="text-base font-medium mb-2">
                                        {searchTerm ? 'Không tìm thấy kết quả phù hợp' : 'Nhập tên thành phố hoặc mã sân bay'}
                                    </div>
                                    {searchTerm && (
                                        <div className="text-sm text-gray-400">
                                            Thử tìm kiếm với từ khóa khác
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </SlideUpModal>
    );
};

export default MobileAirportInput;
