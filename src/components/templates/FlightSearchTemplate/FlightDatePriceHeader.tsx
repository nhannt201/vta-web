'use client';
import React, { useState, useEffect } from 'react';
import { format, addDays, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '@/utils/formatCurrency';

interface FlightPriceData {
    date: string | null; // in DDMMYYYY format, can be null
    price: number;
    priceFormat: string;
}

interface FlightDatePriceHeaderProps {
    selectedDate: Date;
    origin: string;
    destination: string;
    prices: FlightPriceData[];
    isLoading?: boolean;
}

const FlightDatePriceHeader: React.FC<FlightDatePriceHeaderProps> = ({
    selectedDate,
    origin,
    destination,
    prices,
    isLoading = false
}) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [visibleDays, setVisibleDays] = useState<Array<{
        date: Date;
        formattedDate: string;
        dayOfWeek: string;
        price: number;
        priceFormatted: string;
        isSelected: boolean;
    }>>([]);
    const [startIndex, setStartIndex] = useState(0);

    // Number of days to show in the slider
    const visibleDaysCount = {
        mobile: 3,
        desktop: 7
    };

    // Determine if we're on mobile
    const [isMobile, setIsMobile] = useState(false);

    // Check for mobile view when component mounts
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);    // Generate the array of dates and prices to display
    useEffect(() => {
        const days: Array<{
            date: Date;
            formattedDate: string;
            dayOfWeek: string;
            price: number;
            priceFormatted: string;
            isSelected: boolean;
        }> = [];

        // Generate 14 days (2 weeks) from 3 days before selected date
        const initialDate = new Date(selectedDate);
        initialDate.setDate(initialDate.getDate() - 3);

        // Get departDate from URL parameters
        const departDateParam = searchParams.get('departDate');

        for (let i = 0; i < 14; i++) {
            const currentDate = addDays(initialDate, i);
            const dateStr = format(currentDate, 'ddMMyyyy');
            const priceData = prices.find(p => p.date === dateStr);

            // Check if this date matches the departDate param from URL, or fall back to selectedDate
            const isSelected = departDateParam
                ? format(currentDate, 'yyyy-MM-dd') === departDateParam
                : format(currentDate, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');

            days.push({
                date: currentDate,
                formattedDate: format(currentDate, 'dd/MM'),
                dayOfWeek: format(currentDate, 'EEEEEE', { locale: vi }).toUpperCase(),
                price: priceData?.price || 0,
                priceFormatted: priceData?.priceFormat || priceData?.price ? formatCurrency(priceData?.price) : "---",
                isSelected
            });
        } setVisibleDays(days);

        // Set the start index to show the selected date in the middle if possible
        const selectedIndex = days.findIndex(day => day.isSelected);
        if (selectedIndex >= 0) {
            const middleIndex = isMobile ? 1 : 3; // Center index for mobile or desktop
            const newStartIndex = Math.max(0, Math.min(selectedIndex - middleIndex, days.length - getVisibleCount()));
            setStartIndex(newStartIndex);
        }
    }, [selectedDate, prices, isMobile, searchParams]);

    // Get number of visible days based on screen size
    const getVisibleCount = () => {
        return isMobile ? visibleDaysCount.mobile : visibleDaysCount.desktop;
    };

    // Handle previous days button click
    const handlePreviousDays = () => {
        if (startIndex > 0) {
            setStartIndex(startIndex - 1);
        }
    };

    // Handle next days button click
    const handleNextDays = () => {
        const maxIndex = visibleDays.length - getVisibleCount();
        if (startIndex < maxIndex) {
            setStartIndex(startIndex + 1);
        }
    };

    // Handle date selection
    const handleDateSelect = (date: Date) => {
        // Create a new URL search params object to preserve existing parameters
        const newParams = new URLSearchParams(searchParams.toString());
        // Update the departDate parameter
        newParams.set('departDate', format(date, 'yyyy-MM-dd'));

        // Navigate to the new URL with updated parameters
        router.push(`/ve-may-bay?${newParams.toString()}`);
    };

    // Get visible days based on start index
    const getCurrentlyVisibleDays = () => {
        return visibleDays.slice(startIndex, startIndex + getVisibleCount());
    };

    // Format date for display (today, tomorrow or date)
    const getDateLabel = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const dateToCheck = new Date(date);
        dateToCheck.setHours(0, 0, 0, 0);

        if (dateToCheck.getTime() === today.getTime()) {
            return 'Hôm nay';
        } else if (dateToCheck.getTime() === tomorrow.getTime()) {
            return 'Ngày mai';
        } else {
            return format(date, 'dd/MM');
        }
    };

    return (
        <div className="bg-white rounded-lg shadow p-4 mb-4 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-900">Giá vé theo ngày</h3>
                <div className="text-xs text-gray-500">
                    {origin && destination
                        ? `${origin} → ${destination}`
                        : 'Chọn ngày để xem chi tiết giá vé'}
                </div>
            </div>

            <div className="flex items-center">
                {/* Previous days button */}
                <button
                    onClick={handlePreviousDays}
                    disabled={startIndex === 0 || isLoading}
                    className={`flex-shrink-0 p-1 rounded-full hover:bg-gray-100 mr-2 ${startIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                        }`}
                    aria-label="Ngày trước đó"
                >
                    <ChevronLeftIcon className="h-5 w-5 text-gray-600" />
                </button>

                {/* Date price cards */}
                <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between space-x-1">
                        {isLoading ? (
                            // Loading skeleton
                            Array.from({ length: getVisibleCount() }).map((_, index) => (
                                <div
                                    key={`loading-${index}`}
                                    className="flex-1 min-w-0 bg-gray-50 rounded-lg p-2 animate-pulse"
                                >
                                    <div className="h-5 bg-gray-200 rounded mb-1.5"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
                                    <div className="h-5 bg-gray-200 rounded w-1/2 mx-auto mt-1.5"></div>
                                </div>
                            ))
                        ) : (
                            // Actual date price cards
                            getCurrentlyVisibleDays().map((day) => (
                                <button
                                    key={format(day.date, 'yyyy-MM-dd')}
                                    onClick={() => handleDateSelect(day.date)}
                                    className={`flex-1 min-w-0 py-2 px-1 rounded-lg transition ${day.isSelected
                                        ? 'bg-blue-600 text-white shadow-sm'
                                        : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                                        }`}
                                >
                                    <div className="text-xs font-medium mb-1 truncate">
                                        {day.dayOfWeek}
                                    </div>
                                    <div className="text-xs font-semibold">
                                        {getDateLabel(day.date)}
                                    </div>
                                    <div className={`text-xs font-medium mt-1 ${day.isSelected ? 'text-white' : 'text-blue-600'}`}>
                                        {day.price > 0 ? day.priceFormatted : '---'}
                                    </div>
                                </button>
                            ))
                        )}
                    </div>
                </div>

                {/* Next days button */}
                <button
                    onClick={handleNextDays}
                    disabled={startIndex >= visibleDays.length - getVisibleCount() || isLoading}
                    className={`flex-shrink-0 p-1 rounded-full hover:bg-gray-100 ml-2 ${startIndex >= visibleDays.length - getVisibleCount() ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                        }`}
                    aria-label="Ngày tiếp theo"
                >
                    <ChevronRightIcon className="h-5 w-5 text-gray-600" />
                </button>
            </div>
        </div>
    );
};

export default FlightDatePriceHeader;
