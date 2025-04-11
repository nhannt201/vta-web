'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { addDays, addMonths } from 'date-fns';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import LocationInput from '@/components/molecules/LocationInput';
import PassengersSelect from '@/components/molecules/PassengersSelect';
import useTourSearchParams from './useTourSearchParams';
import useTourFiltering from './useTourFiltering';
import { TourContent } from '@/types/content';

interface SearchTourProps {
    tours: TourContent[];
    minPrice: number;
    maxPrice: number;
}

const SearchTour: React.FC<SearchTourProps> = ({
    tours,
    minPrice,
    maxPrice,
}) => {
    const { parseSearchParams, updateSearchParamsUrl } = useTourSearchParams();

    // Get filtering functionality
    const {
        setSearchTerm,
        setSearchParamsState,
        applySearch
    } = useTourFiltering(minPrice, maxPrice, tours);

    // Use useRef to store the parsed params to avoid re-renders
    const parsedParamsRef = useRef(parseSearchParams().parsedParams);

    // Initialize state only once with the ref values
    const [localSearchTerm, setLocalSearchTerm] = useState(parsedParamsRef.current.searchTerm);
    const [localSearchParams, setLocalSearchParams] = useState({
        startDate: parsedParamsRef.current.startDate,
        endDate: parsedParamsRef.current.endDate,
        passengers: parsedParamsRef.current.passengers,
    });

    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    // Sync local state with useTourFiltering when component mounts
    useEffect(() => {
        setSearchTerm(localSearchTerm);
        setSearchParamsState({
            startDate: localSearchParams.startDate,
            endDate: localSearchParams.endDate,
            passengers: localSearchParams.passengers
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Handle date changes for tour
    const handleDateChange = (startDate: Date, endDate?: Date) => {
        setLocalSearchParams(prev => ({
            ...prev,
            startDate,
            endDate: endDate || addDays(startDate, 7), // Default to 7 days if no end date selected
        }));
    };

    // Handle passengers count change
    const handlePassengersChange = (passengers: { adults: number; children: number; infants: number }) => {
        setLocalSearchParams(prev => ({
            ...prev,
            passengers,
        }));
    };

    // Toggle dropdown for passengers
    const toggleDropdown = (dropdown: string) => {
        if (openDropdown === dropdown) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(dropdown);
        }
    };

    // Form submit handler - update URL query params when search button is clicked
    const handleSearch = useCallback((e: React.FormEvent): void => {
        e.preventDefault();

        // Update the filtering hook's state
        setSearchTerm(localSearchTerm);
        setSearchParamsState({
            startDate: localSearchParams.startDate,
            endDate: localSearchParams.endDate,
            passengers: localSearchParams.passengers
        });

        // Update URL with search parameters
        updateSearchParamsUrl({
            q: localSearchTerm,
            startDate: localSearchParams.startDate,
            endDate: localSearchParams.endDate,
            passengers: localSearchParams.passengers
        });

        // Apply the search
        applySearch();
    }, [
        localSearchTerm,
        localSearchParams,
        setSearchTerm,
        setSearchParamsState,
        updateSearchParamsUrl,
        applySearch,
    ]);

    // Popular destinations in Vietnam
    const popularDestinations = [
        "Hà Nội", "Hạ Long Bay", "Đà Nẵng", "Hội An",
        "Huế", "Nha Trang", "Đà Lạt", "Phú Quốc",
        "Sapa", "Mũi Né", "Hồ Chí Minh"
    ];

    // Handle popular destination click
    const handleDestinationClick = (destination: string) => {
        setLocalSearchTerm(destination);
    };

    return (
        <div className="w-full">
            <form
                onSubmit={handleSearch}
                className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-3"
            >
                {/* Location input */}
                <div className="md:w-1/3">
                    <LocationInput
                        id="tour-destination"
                        value={localSearchTerm}
                        onChange={setLocalSearchTerm}
                        placeholder="Bạn muốn du lịch đến đâu?"
                        labelText="Điểm đến"
                    />
                </div>

                {/* Date Range Picker */}
                <div className="md:w-1/3">
                    <DateRangePicker
                        mode="range"
                        startDate={localSearchParams.startDate}
                        endDate={localSearchParams.endDate}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        maxDate={addMonths(new Date(), 12)}
                        startPlaceholder="Ngày đi"
                        endPlaceholder="Ngày về"
                    />
                </div>

                {/* Passengers */}
                <div className="md:w-1/4">
                    <PassengersSelect
                        passengers={localSearchParams.passengers}
                        onChange={handlePassengersChange}
                        label="Số khách"
                        isOpen={openDropdown === 'passengers'}
                        onToggle={() => toggleDropdown('passengers')}
                    />
                </div>

                {/* Search button */}
                <div className="md:w-auto">
                    <button
                        type="submit"
                        className="w-full md:w-auto cursor-pointer bg-blue-600 hover:bg-blue-700 text-white py-3 px-3 md:px-6 text-sm rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center whitespace-nowrap h-[42px] md:h-[46px]"
                    >
                        <MagnifyingGlassIcon className="h-4 w-4 mr-1" />
                        Tìm kiếm
                    </button>
                </div>
            </form>

            {/* Popular destinations */}
            <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-gray-700 whitespace-nowrap">Điểm đến phổ biến:</p>
                    {popularDestinations.map((destination) => (
                        <button
                            key={destination}
                            onClick={() => handleDestinationClick(destination)}
                            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm rounded-full transition-colors"
                        >
                            {destination}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SearchTour;
