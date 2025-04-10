'use client';
import React, { useState } from 'react';
import { format, addDays, addMonths } from 'date-fns';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

import LocationInput from '@/components/molecules/LocationInput';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import TravelersSelect from '@/components/molecules/SearchForm/TravelersSelect';
import useTourSearchParams from '@/components/templates/TourSearchTemplate/useTourSearchParams';

interface MobileTourSearchPanelProps {
    // Instead of passing values and handlers, we just need the onClose function
    onClose?: () => void;
}

const MobileTourSearchPanel: React.FC<MobileTourSearchPanelProps> = ({
    onClose,
}) => {
    // Use the custom hooks directly
    const { parseSearchParams, updateSearchParamsUrl } = useTourSearchParams();
    const { parsedParams } = parseSearchParams();

    // Local state for form values
    const [searchTerm, setSearchTerm] = useState(parsedParams.searchTerm);
    const [searchParams, setSearchParams] = useState({
        startDate: parsedParams.startDate,
        endDate: parsedParams.endDate,
        travelers: parsedParams.travelers
    });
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

        // Update URL with search parameters
        updateSearchParamsUrl({
            q: searchTerm,
            startDate: searchParams.startDate,
            endDate: searchParams.endDate,
            travelers: searchParams.travelers
        }, { scroll: false });

        // Close the modal if onClose is provided
        if (onClose) onClose();
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex-grow p-4">
                <form
                    onSubmit={handleSearch}
                    className="flex flex-col space-y-4"
                >
                    {/* Tour destination input */}
                    <div>
                        <LocationInput
                            id="mobile-tour-destination"
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder="Bạn muốn du lịch đến đâu?"
                            labelText="Điểm đến"
                        />
                    </div>

                    {/* Date picker */}
                    <div className="relative">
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
                    <div className="relative">
                        <TravelersSelect
                            travelers={searchParams.travelers}
                            onChange={handleTravelersChange}
                            label="Du khách"
                            isMobileView={true}
                            isOpen={openDropdown === 'travelers'}
                            onToggle={() => toggleDropdown('travelers')}
                            maxTravelers={20}
                        />
                    </div>
                </form>
            </div>

            {/* Bottom fixed search button */}
            <div className="sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
                <button
                    type="button"
                    onClick={handleSearch}
                    className="w-full py-3 bg-blue-600 text-white font-medium rounded-lg flex items-center justify-center"
                >
                    <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                    Tìm kiếm
                </button>
            </div>
        </div>
    );
};

export default MobileTourSearchPanel;
