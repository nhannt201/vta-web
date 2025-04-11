'use client';
import React, { useState, useEffect, useRef } from 'react';
import { MapPinIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { formStyles } from '@/styles/formStyles';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';

interface PickupLocationsSelectProps {
    locations: string[];
    selectedLocation: string;
    onChange: (location: string) => void;
    label?: string;
    placeholder?: string;
    isMobileView?: boolean;
    isOpen?: boolean;
    onToggle?: () => void;
    dropdownId?: string;
}

const PickupLocationsSelect: React.FC<PickupLocationsSelectProps> = ({
    locations,
    selectedLocation,
    onChange,
    label = 'Điểm đón',
    placeholder = 'Chọn điểm đón',
    isMobileView = false,
    isOpen = false,
    onToggle,
}) => {
    // Internal state
    const [localLocation, setLocalLocation] = useState<string>(selectedLocation);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLocalOpen, setIsLocalOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Update local state when props change
    useEffect(() => {
        setLocalLocation(selectedLocation);
    }, [selectedLocation]);

    // Handle clicks outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                if (onToggle && isOpen) {
                    onToggle();
                } else {
                    setIsLocalOpen(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen, onToggle]);

    // Handle location selection
    const handleLocationChange = (location: string) => {
        setLocalLocation(location);

        // Only update parent state in desktop mode or when confirming in mobile mode
        if (!isMobileView) {
            onChange(location);

            // Close dropdown after selection in desktop mode
            if (onToggle && isOpen) {
                onToggle();
            } else {
                setIsLocalOpen(false);
            }
        }
    };

    // Get display text
    const getDisplayText = (): string => {
        return localLocation || placeholder;
    };

    // Confirm selection in mobile mode
    const confirmSelection = () => {
        onChange(localLocation);
        setIsModalOpen(false);
    };

    // Toggle dropdown or open modal
    const toggleDropdown = () => {
        if (isMobileView) {
            setIsModalOpen(true);
        } else if (onToggle) {
            onToggle();
        } else {
            setIsLocalOpen(!isLocalOpen);
        }
    };

    // Determine if dropdown should be shown
    const shouldShowDropdown = !isMobileView && (onToggle ? isOpen : isLocalOpen);

    return (
        <>
            {/* Input field */}
            <div className="relative" ref={ref}>
                <div
                    className={`${formStyles.dropdown} ${!localLocation ? 'text-gray-400' : 'text-gray-800'} cursor-pointer`}
                    onClick={toggleDropdown}
                >
                    <div className={formStyles.iconContainer}>
                        <MapPinIcon className={formStyles.icon} />
                    </div>

                    {/* Floating label */}
                    <div className="absolute left-10 sm:left-12 top-0 transform -translate-y-[50%] z-20 pointer-events-none">
                        <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-sm text-[8px] sm:text-[10px] font-medium whitespace-nowrap">
                            {label}
                        </span>
                    </div>

                    <span className="truncate">{getDisplayText()}</span>
                    <ChevronDownIcon
                        className={`h-4 w-4 sm:h-5 sm:w-5 text-gray-400 absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 transition-transform ${shouldShowDropdown ? 'rotate-180' : ''}`}
                    />
                </div>

                {/* Desktop dropdown - updated to match mobile style */}
                {shouldShowDropdown && (
                    <div className="absolute z-50 w-full right-0 mt-1 bg-white border border-gray-300 rounded-md shadow-lg p-2 sm:p-3 max-h-56 overflow-y-auto">
                        <div className="mb-2 border-b border-gray-100 pb-2">
                            <p className="text-xs sm:text-sm text-gray-600">
                                Chọn {label.toLowerCase()} của bạn
                            </p>
                        </div>

                        <div className="space-y-1.5">
                            {/* Blank option */}
                            <div
                                className={`p-2 rounded-lg flex items-center ${!localLocation ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 hover:bg-gray-100'} cursor-pointer transition-colors`}
                                onClick={() => handleLocationChange('')}
                            >
                                <div className={`flex-1 text-xs sm:text-sm ${!localLocation ? 'font-medium text-blue-700' : 'text-gray-400'}`}>
                                    {placeholder}
                                </div>
                                {!localLocation && (
                                    <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-600 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-2 h-2 sm:w-3 sm:h-3 text-white">
                                            <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </div>

                            {/* Location options */}
                            {locations.map((location) => (
                                <div
                                    key={location}
                                    className={`p-2 rounded-lg flex items-center ${localLocation === location ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 hover:bg-gray-100'} cursor-pointer transition-colors`}
                                    onClick={() => handleLocationChange(location)}
                                >
                                    <div className={`flex-1 text-xs sm:text-sm ${localLocation === location ? 'font-medium text-blue-700' : 'text-gray-700'}`}>
                                        {location}
                                    </div>
                                    {localLocation === location && (
                                        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-600 flex items-center justify-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-2 h-2 sm:w-3 sm:h-3 text-white">
                                                <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            ))}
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
                    height="medium"
                >
                    <div className="p-4 space-y-2">
                        <div className="mb-3 border-b border-gray-100 pb-2">
                            <p className="text-sm text-gray-600">
                                Vui lòng chọn {label.toLowerCase()} để thuận tiện cho việc đặt tour
                            </p>
                        </div>

                        {/* Location list */}
                        <div className="space-y-2 max-h-[50vh] overflow-y-auto">
                            {/* Blank option */}
                            <div
                                className={`p-3 rounded-lg flex items-center ${!localLocation ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 hover:bg-gray-100'}`}
                                onClick={() => handleLocationChange('')}
                            >
                                <div className={`flex-1 ${!localLocation ? 'font-medium text-blue-700' : 'text-gray-400'}`}>
                                    {placeholder}
                                </div>
                                {!localLocation && (
                                    <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-white">
                                            <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </div>

                            {/* Location options */}
                            {locations.map((location) => (
                                <div
                                    key={location}
                                    className={`p-3 rounded-lg flex items-center ${localLocation === location ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50 hover:bg-gray-100'}`}
                                    onClick={() => handleLocationChange(location)}
                                >
                                    <div className={`flex-1 text-sm ${localLocation === location ? 'font-medium text-blue-700' : 'text-gray-700'}`}>
                                        {location}
                                    </div>
                                    {localLocation === location && (
                                        <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-white">
                                                <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        {/* Confirmation button */}
                        <button
                            onClick={confirmSelection}
                            className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm sm:text-base hover:bg-blue-700 transition-colors mt-4"
                        >
                            Xác nhận
                        </button>
                    </div>
                </SlideUpModal>
            )}
        </>
    );
};

export default PickupLocationsSelect;
