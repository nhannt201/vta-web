'use client';
import React, { useState } from 'react';
import { format, addDays, addMonths } from 'date-fns';
import { useRouter } from 'next/navigation';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import LocationInput from '@/components/molecules/LocationInput';
import TravelersSelect from '@/components/molecules/SearchForm/TravelersSelect';

interface SearchTourProps {
    searchTerm: string;
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
    searchParams: {
        startDate: Date;
        endDate: Date;
        travelers: number;
    };
    setSearchParams: React.Dispatch<
        React.SetStateAction<{
            startDate: Date;
            endDate: Date;
            travelers: number;
        }>
    >;
    onSearch: (e: React.FormEvent) => void;
}

const SearchTour: React.FC<SearchTourProps> = ({
    searchTerm,
    setSearchTerm,
    searchParams,
    setSearchParams,
    onSearch,
}) => {
    const router = useRouter();
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    // Handle date changes for tour
    const handleDateChange = (startDate: Date, endDate?: Date) => {
        setSearchParams(prev => ({
            ...prev,
            startDate,
            endDate: endDate || addDays(startDate, 7), // Default to 7 days if no end date selected
        }));
    };

    // Handle travelers count change
    const handleTravelersChange = (travelers: number) => {
        setSearchParams(prev => ({
            ...prev,
            travelers,
        }));
    };

    // Toggle dropdown for travelers
    const toggleDropdown = (dropdown: string) => {
        if (openDropdown === dropdown) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(dropdown);
        }
    };

    // Form submit handler - update URL query params when search button is clicked
    const handleSearch = (e: React.FormEvent): void => {
        e.preventDefault();

        // Create URLSearchParams object for the query parameters
        const params = new URLSearchParams();

        if (searchTerm) {
            params.set('q', searchTerm);
        }

        params.set('startDate', format(searchParams.startDate, 'yyyy-MM-dd'));
        params.set('endDate', format(searchParams.endDate, 'yyyy-MM-dd'));
        params.set('travelers', searchParams.travelers.toString());

        // Navigate to the URL with the new query parameters
        router.push(`/tour-du-lich?${params.toString()}`);

        // Then perform the search
        onSearch(e);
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
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Bạn muốn du lịch đến đâu?"
                        labelText="Điểm đến"
                    />
                </div>

                {/* Date Range Picker */}
                <div className="md:w-1/3">
                    <DateRangePicker
                        mode="range"
                        startDate={searchParams.startDate}
                        endDate={searchParams.endDate}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        maxDate={addMonths(new Date(), 12)}
                        startPlaceholder="Ngày bắt đầu"
                        endPlaceholder="Ngày kết thúc"
                    />
                </div>

                {/* Travelers */}
                <div className="md:w-1/4">
                    <TravelersSelect
                        travelers={searchParams.travelers}
                        onChange={handleTravelersChange}
                        label="Du khách"
                        isOpen={openDropdown === 'travelers'}
                        onToggle={() => toggleDropdown('travelers')}
                        maxTravelers={20}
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
        </div>
    );
};

export default SearchTour;
