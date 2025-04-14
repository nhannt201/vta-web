'use client';
import React, { useState, useEffect } from 'react';
import { format, addDays, parseISO } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface DayPrice {
    date: Date;
    price: number;
    priceFormatted: string;
    isLoading: boolean;
}

interface FlightDateSelectorProps {
    origin: string;
    destination: string;
    selectedDate: Date;
    prices: {
        date: string; // Format: DDMMYYYY
        price: number;
        priceFormat: string;
    }[];
    isLoading: boolean;
}

const FlightDateSelector: React.FC<FlightDateSelectorProps> = ({
    origin,
    destination,
    selectedDate,
    prices,
    isLoading
}) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [visibleDays, setVisibleDays] = useState<DayPrice[]>([]);
    const [currentStartIndex, setCurrentStartIndex] = useState(0);
    const maxVisibleDays = 7; // Show 7 days on desktop
    const maxMobileVisibleDays = 3; // Show 3 days on mobile
    const [isMobile, setIsMobile] = useState(false);
    const totalDaysToGenerate = 14; // Two weeks of prices

    // Check if we're on mobile
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    // Initialize visible days when component loads
    useEffect(() => {
        const days: DayPrice[] = [];

        for (let i = 0; i < totalDaysToGenerate; i++) {
            const date = addDays(selectedDate, i - 3); // Start 3 days before selected date

            // Find price data for this date
            const dateFormatted = format(date, 'ddMMyyyy');
            const priceData = prices.find(p => p.date === dateFormatted);

            days.push({
                date,
                price: priceData?.price || 0,
                priceFormatted: priceData?.priceFormat || '---',
                isLoading: isLoading
            });
        }

        setVisibleDays(days);

        // Set initial start index to show the selected date in the middle
        const initialIndex = Math.max(0, 3 - (isMobile ? 1 : 3));
        setCurrentStartIndex(initialIndex);
    }, [selectedDate, prices, isLoading, isMobile]);

    // Handle date selection
    const handleDateSelect = (date: Date) => {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.set('departDate', format(date, 'yyyy-MM-dd'));

        router.push(`${pathname}?${newSearchParams.toString()}`);
    };

    // Navigation functions
    const showPreviousDays = () => {
        if (currentStartIndex > 0) {
            setCurrentStartIndex(currentStartIndex - 1);
        }
    };

    const showNextDays = () => {
        const maxIndex = totalDaysToGenerate - (isMobile ? maxMobileVisibleDays : maxVisibleDays);
        if (currentStartIndex < maxIndex) {
            setCurrentStartIndex(currentStartIndex + 1);
        }
    };

    // Get currently visible days based on current start index
    const getCurrentlyVisibleDays = () => {
        const visibleCount = isMobile ? maxMobileVisibleDays : maxVisibleDays;
        return visibleDays.slice(currentStartIndex, currentStartIndex + visibleCount);
    };

    // Format date for display
    const formatDateDisplay = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const dateObj = new Date(date);
        dateObj.setHours(0, 0, 0, 0);

        if (dateObj.getTime() === today.getTime()) {
            return 'Hôm nay';
        } else if (dateObj.getTime() === tomorrow.getTime()) {
            return 'Ngày mai';
        } else {
            // Return day of week and date
            return format(date, 'EEE, dd/MM', { locale: vi }).charAt(0).toUpperCase() + format(date, 'EEE, dd/MM', { locale: vi }).slice(1);
        }
    };    // Check if a date is the selected date based on departDate URL parameter
    const isSelectedDate = (date: Date) => {
        // Get departDate from URL parameters
        const departDateParam = searchParams.get('departDate');

        if (departDateParam) {
            // If departDate parameter exists, compare with it
            return format(date, 'yyyy-MM-dd') === departDateParam;
        } else {
            // Otherwise, compare with selectedDate prop
            return format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
        }
    }; return (
        <div className="bg-white rounded-lg shadow-md p-2 sm:p-4 mb-4 border border-gray-200">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
                <h3 className="text-xs sm:text-sm font-medium text-gray-700">Giá vé theo ngày</h3>
                <div className="text-[10px] sm:text-xs text-gray-500 hidden sm:block">Chọn ngày để xem giá chi tiết</div>
            </div>

            <div className="flex items-center"><button
                onClick={showPreviousDays}
                className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100 mr-2 cursor-pointer"
                disabled={currentStartIndex === 0}
                aria-label="Previous days"
            >
                <ChevronLeftIcon className={`h-5 w-5 ${currentStartIndex === 0 ? 'text-gray-300' : 'text-gray-600'}`} />
            </button>                <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between">
                        {getCurrentlyVisibleDays().map((day, index) => (
                            <button
                                key={format(day.date, 'yyyy-MM-dd')}
                                onClick={() => handleDateSelect(day.date)}
                                className={`flex-1 min-w-0 mx-0.5 sm:mx-1 py-1 sm:py-2 px-0.5 sm:px-1 rounded-lg transition-colors cursor-pointer ${isSelectedDate(day.date)
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                                    }`}
                            >
                                <div className="text-xs font-medium truncate">
                                    {isMobile ? format(day.date, 'dd/MM') : formatDateDisplay(day.date)}
                                </div>
                                <div className={`text-xs ${isSelectedDate(day.date) ? 'text-white' : 'text-blue-600'} font-semibold mt-1`}>
                                    {day.isLoading ? (
                                        <div className="h-4 bg-gray-200 animate-pulse rounded"></div>
                                    ) : day.price > 0 ? (
                                        day.priceFormatted
                                    ) : (
                                        '---'
                                    )}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>                <button
                    onClick={showNextDays}
                    className="flex-shrink-0 p-1 rounded-full hover:bg-gray-100 ml-2 cursor-pointer"
                    disabled={currentStartIndex >= totalDaysToGenerate - (isMobile ? maxMobileVisibleDays : maxVisibleDays)}
                    aria-label="Next days"
                >
                    <ChevronRightIcon className={`h-5 w-5 ${currentStartIndex >= totalDaysToGenerate - (isMobile ? maxMobileVisibleDays : maxVisibleDays)
                        ? 'text-gray-300'
                        : 'text-gray-600'
                        }`} />
                </button>
            </div>
        </div>
    );
};

export default FlightDateSelector;
