'use client';
import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { format, addDays } from 'date-fns';
import { vi } from 'date-fns/locale';

interface FlightDatePriceHeaderSkeletonProps {
    selectedDate: string; // format ddMMyyyy
    isReturn?: boolean;
}

const FlightDatePriceHeaderSkeleton: React.FC<FlightDatePriceHeaderSkeletonProps> = ({
    selectedDate,
    isReturn = false
}) => {
    // Generate skeleton days (7 days will be visible)
    const skeletonDays = React.useMemo(() => {
        const days = [];
        // Parse the date or use current date as fallback
        let baseDate;
        try {
            const day = parseInt(selectedDate.substring(0, 2), 10);
            const month = parseInt(selectedDate.substring(2, 4), 10) - 1;
            const year = parseInt(selectedDate.substring(4, 8), 10);
            baseDate = new Date(year, month, day);
            if (isNaN(baseDate.getTime())) baseDate = new Date();
        } catch (e) {
            baseDate = new Date();
        }

        // Generate 7 days with selectedDate in the center
        for (let i = 0; i < 7; i++) {
            days.push({
                formattedDay: format(addDays(baseDate, i - 3), 'EEE', { locale: vi }),
                formattedDate: format(addDays(baseDate, i - 3), 'dd/MM'),
                isSelected: i === 3
            });
        }
        return days;
    }, [selectedDate]);

    return (
        <div className="bg-blue-50 px-4 py-3 rounded-lg mb-4">
            <div className="flex items-center justify-between mb-2">
                <button
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                    disabled
                    aria-label="Previous day"
                >
                    <ChevronLeftIcon className="h-5 w-5" />
                </button>

                <h3 className="text-sm font-medium text-blue-800">
                    {isReturn ? 'Giá vé chuyến về' : 'Giá vé chuyến đi'}
                </h3>

                <button
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
                    disabled
                    aria-label="Next day"
                >
                    <ChevronRightIcon className="h-5 w-5" />
                </button>
            </div>            <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
                {[...Array(7)].map((_, index) => (
                    <div
                        key={`skeleton-day-${index}`}
                        className="p-2 rounded-lg flex flex-col items-center justify-center bg-white"
                    >
                        {/* Day of week skeleton */}
                        <div className="h-3 w-8 bg-gray-200 rounded animate-pulse mb-1"></div>

                        {/* Date skeleton */}
                        <div className="h-4 w-10 bg-gray-200 rounded animate-pulse mb-1"></div>

                        {/* Price skeleton */}
                        <div className="h-4 w-12 bg-gray-200 rounded animate-pulse mt-1"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FlightDatePriceHeaderSkeleton;
