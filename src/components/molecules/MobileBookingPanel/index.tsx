'use client';
import React, { useState, useEffect } from 'react';
import {
    ChevronUpIcon,
    PhoneIcon,
} from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import RoomsGuestPicker from '@/components/molecules/RoomsGuestPicker';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { calculateNights, parseDate } from '@/utils/dateUtils';
import { scrollToElement } from '@/utils/scrollUtils';
import useModalStore from '@/store/useModalStore';

interface SearchParamsType {
    checkInDate: string;
    checkOutDate: string;
    roomCount: number;
    guestCount: number;
}

interface MobileBookingPanelProps {
    priceRange: { min: number; max: number };
    searchParams: SearchParamsType;
    onUpdateSearchParams: (params: Partial<SearchParamsType>) => void;
    datePickerKey: number;
}

const MobileBookingPanel: React.FC<MobileBookingPanelProps> = ({
    priceRange,
    searchParams,
    onUpdateSearchParams,
    datePickerKey,
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [internalDates, setInternalDates] = useState({
        checkInDate: parseDate(searchParams.checkInDate),
        checkOutDate: parseDate(searchParams.checkOutDate),
    });
    const [internalCounts, setInternalCounts] = useState({
        roomCount: searchParams.roomCount,
        guestCount: searchParams.guestCount,
    });

    // Get store functions for handling fixed buttons visibility
    const setModalOpen = useModalStore(state => state.setModalOpen);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    // Hide fixed buttons when component mounts, show them when it unmounts
    useEffect(() => {
        // Hide fixed buttons on mobile
        setShowFixedButtons(false);

        return () => {
            // Show fixed buttons when unmounting
            setShowFixedButtons(true);
        };
    }, [setShowFixedButtons]);

    // Update modal state when expanded
    useEffect(() => {
        setModalOpen(isExpanded);
    }, [isExpanded, setModalOpen]);

    // Update internal state when searchParams change
    useEffect(() => {
        setInternalDates({
            checkInDate: parseDate(searchParams.checkInDate),
            checkOutDate: parseDate(searchParams.checkOutDate),
        });

        setInternalCounts({
            roomCount: searchParams.roomCount,
            guestCount: searchParams.guestCount,
        });
    }, [searchParams]);

    // Format dates for display and calculations
    const formatDateString = (date: Date): string => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    // Get formatted dates for calculations
    const formattedDates = {
        checkInDate: formatDateString(internalDates.checkInDate),
        checkOutDate: formatDateString(internalDates.checkOutDate),
    };

    // Calculate nights between dates
    const nights = calculateNights(
        formattedDates.checkInDate,
        formattedDates.checkOutDate,
    );

    // Calculate price estimation
    const priceEstimate = {
        min: priceRange.min * internalCounts.roomCount * nights,
        max: priceRange.max * internalCounts.roomCount * nights,
    };

    // Check if we should show the summary
    const showSummary = nights > 0;

    // Handle date changes
    const handleDateChange = (startDate: Date, endDate?: Date) => {
        // Always update internal state
        setInternalDates({
            checkInDate: startDate,
            checkOutDate: endDate || internalDates.checkOutDate,
        });

        // Only update URL params when both dates are selected
        if (endDate) {
            // Format dates for URL
            const formattedStartDate = formatDateString(startDate);
            const formattedEndDate = formatDateString(endDate);

            // Update parent component with formatted dates
            onUpdateSearchParams({
                checkInDate: formattedStartDate,
                checkOutDate: formattedEndDate,
            });
        }
    };

    // Handlers for room and guest count changes
    const handleRoomCountChange = (count: number) => {
        setInternalCounts(prev => ({ ...prev, roomCount: count }));
        onUpdateSearchParams({ roomCount: count });
    };

    const handleGuestCountChange = (count: number) => {
        setInternalCounts(prev => ({ ...prev, guestCount: count }));
        onUpdateSearchParams({ guestCount: count });
    };

    // Scroll to rooms section
    const handleScrollToRooms = (e: React.MouseEvent) => {
        e.preventDefault();
        scrollToElement('rooms', -50);
        setIsExpanded(false); // Close the panel after clicking
    };

    // Handle contact button click - show the fixed buttons menu
    const handleContactClick = () => {
        useModalStore.getState().openContactMenu();
    };

    return (
        <>
            {/* Bottom bar that's always visible - modified to include contact button */}
            <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-lg z-40 h-16">
                <div className="grid grid-cols-5 h-full">
                    {/* Booking info and button - Taking first 4 columns */}
                    <div
                        className="cursor-pointer flex items-center p-3 col-span-4"
                        onClick={() => setIsExpanded(true)}
                    >
                        <div className="flex-1 flex flex-col">
                            <h3 className="font-semibold text-gray-300 text-sm sm:text-base">
                                Đặt phòng của bạn
                            </h3>
                            {showSummary && (
                                <p className="text-xs text-gray-400">
                                    {nights} đêm · {internalCounts.roomCount} phòng
                                </p>
                            )}
                        </div>
                        <div className="flex items-center">
                            {showSummary && (
                                <span className="mr-2 font-bold text-white text-sm sm:text-base">
                                    {priceEstimate.min.toLocaleString()}₫
                                </span>
                            )}
                            <div className="p-1 rounded-full bg-gray-800">
                                <ChevronUpIcon className="h-5 w-5 text-gray-300" />
                            </div>
                        </div>
                    </div>

                    {/* Contact button - Taking only 1 column with border */}
                    <button
                        onClick={handleContactClick}
                        className="flex flex-col items-center justify-center text-xs text-gray-300 hover:text-white transition-colors border-l border-gray-700"
                    >
                        <PhoneIcon className="h-5 w-5 mb-1" />
                        <span>Liên hệ</span>
                    </button>
                </div>
            </div>

            {/* SlideUpModal for expanded form */}
            <SlideUpModal
                isOpen={isExpanded}
                onClose={() => setIsExpanded(false)}
                title="Đặt phòng của bạn"
                height="tall"
            >
                <div className="px-4 pb-5 pt-4 space-y-4">
                    {/* Date picker */}
                    <DateRangePicker
                        key={`datepicker-mobile-${datePickerKey}`}
                        mode="range"
                        startDate={internalDates.checkInDate}
                        endDate={internalDates.checkOutDate}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        startPlaceholder="Nhận phòng"
                        endPlaceholder="Trả phòng"
                    />

                    {/* Guest and Room selector */}
                    <RoomsGuestPicker
                        rooms={internalCounts.roomCount}
                        guests={internalCounts.guestCount}
                        onRoomsChange={handleRoomCountChange}
                        onGuestsChange={handleGuestCountChange}
                        maxRooms={10}
                        maxGuests={30}
                        minGuests={1}
                        immediateUpdate={true}
                    />


                    {/* Bottom fixed apply button for better UX */}
                    <div className="sticky bottom-0 left-0 right-0 bg-white">
                        <a
                            href="#rooms"
                            onClick={handleScrollToRooms}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center justify-center"
                        >
                            Xem danh sách phòng
                        </a>
                    </div>
                </div>
            </SlideUpModal>

            {/* Bottom spacing to prevent content being hidden behind the bar */}
            <div className="h-16"></div>
        </>
    );
};

export default MobileBookingPanel;
