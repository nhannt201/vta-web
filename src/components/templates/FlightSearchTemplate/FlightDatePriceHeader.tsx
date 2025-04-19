'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { format, addDays, parse } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { formatAbbreviatedCurrency } from '@/utils/formatCurrency';
import { parseFlightSearchParams, createCompactFlightQuery } from '@/utils/flightParamsUtils';

interface FlightPriceData {
    date: string | null; // in DDMMYYYY format, can be null
    price: number;
    priceFormat: string;
}

interface FlightDatePriceHeaderProps {
    selectedDate: string;
    prices: FlightPriceData[];
    isReturn?: boolean; // Đánh dấu có phải đang hiển thị cho chuyến về không
    onDateSelected?: (date: Date, isReturn: boolean) => void; // Callback when a date is selected
}

// Define a specific type for the visible days array items
interface VisibleDayData {
    date: Date;
    formattedDate: string;
    dayOfWeek: string;
    price: number;
    priceFormatted: string;
    isSelected: boolean;
    hasData: boolean;
}

const FlightDatePriceHeader: React.FC<FlightDatePriceHeaderProps> = ({
    selectedDate,
    prices,
    isReturn = false,
    onDateSelected
}) => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [visibleDays, setVisibleDays] = useState<VisibleDayData[]>([]);
    const [startIndex, setStartIndex] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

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
    }, []);

    // Get number of visible days based on screen size
    const getVisibleCount = useCallback(() => {
        return isMobile ? visibleDaysCount.mobile : visibleDaysCount.desktop;
    }, [isMobile, visibleDaysCount.mobile, visibleDaysCount.desktop]);

    // Generate the array of dates and prices to display
    useEffect(() => {
        const days: VisibleDayData[] = [];

        // Xác định ngày bắt đầu và kết thúc dựa trên dữ liệu giá có sẵn
        let initialDate: Date;
        let daysToGenerate: number;

        if (prices.length > 0) {
            // Tìm ngày đầu tiên và cuối cùng từ dữ liệu prices
            const validDates = prices
                .filter(p => p.date) // Lọc các giá trị ngày hợp lệ
                .map(p => {
                    // Parse ngày từ chuỗi ddMMyyyy
                    const dateStr = p.date || '';
                    if (dateStr.length === 8) {
                        const day = parseInt(dateStr.substring(0, 2), 10);
                        const month = parseInt(dateStr.substring(2, 4), 10) - 1; // Tháng từ 0-11
                        const year = parseInt(dateStr.substring(4, 8), 10);
                        return new Date(year, month, day);
                    }
                    return null;
                })
                .filter(date => date !== null) as Date[];

            // Nếu có ngày hợp lệ trong prices
            if (validDates.length > 0) {
                // Sắp xếp các ngày theo thứ tự tăng dần
                validDates.sort((a, b) => a.getTime() - b.getTime());

                // Lấy ngày đầu tiên và cuối cùng
                const firstDate = validDates[0];
                const lastDate = validDates[validDates.length - 1];

                // Tính số ngày giữa ngày đầu và cuối
                const daysDiff = Math.floor((lastDate.getTime() - firstDate.getTime()) / (24 * 60 * 60 * 1000)) + 1;

                initialDate = firstDate;
                daysToGenerate = daysDiff;
            } else {
                // Mặc định nếu không có ngày hợp lệ
                // Chuyển đổi selectedDate từ string sang Date object nếu cần
                let selectedDateObj: Date;
                try {
                    // Kiểm tra nếu selectedDate là yyyy-MM-dd
                    if (selectedDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
                        selectedDateObj = parse(selectedDate, 'yyyy-MM-dd', new Date());
                    } else {
                        // Giả định là ddMMyyyy nếu không phải yyyy-MM-dd
                        selectedDateObj = parse(selectedDate, 'ddMMyyyy', new Date());
                    }
                } catch {
                    // Nếu parse lỗi, sử dụng ngày hiện tại
                    selectedDateObj = new Date();
                }

                initialDate = new Date(selectedDateObj);
                initialDate.setDate(initialDate.getDate() - 3);
                daysToGenerate = 7; // Hiển thị ít ngày hơn nếu không có dữ liệu
            }
        } else {
            // Mặc định nếu không có dữ liệu prices
            // Chuyển đổi selectedDate từ string sang Date object nếu cần
            let selectedDateObj: Date;
            try {
                // Kiểm tra nếu selectedDate là yyyy-MM-dd
                if (selectedDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
                    selectedDateObj = parse(selectedDate, 'yyyy-MM-dd', new Date());
                } else {
                    // Giả định là ddMMyyyy nếu không phải yyyy-MM-dd
                    selectedDateObj = parse(selectedDate, 'ddMMyyyy', new Date());
                }
            } catch {
                // Nếu parse lỗi, sử dụng ngày hiện tại
                selectedDateObj = new Date();
            }

            initialDate = new Date(selectedDateObj);
            initialDate.setDate(initialDate.getDate() - 3);
            daysToGenerate = 7; // Hiển thị ít ngày hơn nếu không có dữ liệu
        }

        // Parse parameters with support for both formats
        const flightParams = parseFlightSearchParams(searchParams);

        let dateParam: string | null;
        if (isReturn) {
            // Nếu là chuyến về, lấy returnDate
            dateParam = flightParams.returnDate || null;
        } else {
            // Nếu là chuyến đi, lấy departDate
            dateParam = flightParams.departDate || null;
        }

        // Chuyển đổi dateParam thành định dạng ddMMyyyy nếu cần
        let dateParamInDDMMYYYY: string | null = null;
        if (dateParam) {
            if (dateParam.includes('-')) { // Nếu định dạng là yyyy-MM-dd
                try {
                    const dateObj = parse(dateParam, 'yyyy-MM-dd', new Date());
                    dateParamInDDMMYYYY = format(dateObj, 'ddMMyyyy');
                } catch {
                    dateParamInDDMMYYYY = null;
                }
            } else { // Đã là định dạng ddMMyyyy
                dateParamInDDMMYYYY = dateParam;
            }
        }

        // Chuyển đổi selectedDate thành định dạng ddMMyyyy
        let selectedDateInDDMMYYYY: string;
        try {
            if (selectedDate.includes('-')) { // Nếu định dạng là yyyy-MM-dd
                const dateObj = parse(selectedDate, 'yyyy-MM-dd', new Date());
                selectedDateInDDMMYYYY = format(dateObj, 'ddMMyyyy');
            } else { // Đã là định dạng ddMMyyyy
                selectedDateInDDMMYYYY = selectedDate;
            }
        } catch {
            // Nếu có lỗi, sử dụng ngày hiện tại
            selectedDateInDDMMYYYY = format(new Date(), 'ddMMyyyy');
        }

        // Tạo mảng ngày với giá
        for (let i = 0; i < daysToGenerate; i++) {
            const currentDate = addDays(initialDate, i);
            const dateStr = format(currentDate, 'ddMMyyyy');
            const priceData = prices.find(p => p.date === dateStr);
            const hasData = !!priceData;

            // Kiểm tra xem ngày hiện tại có khớp với ngày được chọn hay không
            const isSelected = dateParamInDDMMYYYY
                ? dateStr === dateParamInDDMMYYYY
                : dateStr === selectedDateInDDMMYYYY;

            days.push({
                date: currentDate,
                formattedDate: format(currentDate, 'dd/MM'),
                dayOfWeek: format(currentDate, 'EEE', { locale: vi }),
                price: priceData?.price || 0,
                priceFormatted: priceData?.priceFormat || '',
                isSelected,
                hasData
            });
        }

        setVisibleDays(days);
    }, [selectedDate, prices, isReturn, searchParams, getVisibleCount]);

    // Separate effect to update the startIndex when visibleDays changes
    useEffect(() => {
        // Find the selected day index
        const selectedIndex = visibleDays.findIndex(day => day.isSelected);

        if (selectedIndex !== -1) {
            // Adjust startIndex to center the selected day if possible
            const visibleCount = getVisibleCount();
            const halfVisible = Math.floor(visibleCount / 2);

            // Calculate the ideal starting index to center the selected day
            let idealStartIndex = selectedIndex - halfVisible;

            // Ensure the start index is within valid bounds
            idealStartIndex = Math.max(0, idealStartIndex);
            idealStartIndex = Math.min(visibleDays.length - visibleCount, idealStartIndex);

            setStartIndex(idealStartIndex);
        }
    }, [visibleDays, isMobile, getVisibleCount]);

    // Can navigate to previous day?
    const canNavigateToPrevDay = (): boolean => {
        const selectedIndex = visibleDays.findIndex(day => day.isSelected);
        if (selectedIndex <= 0) return false;
        return visibleDays[selectedIndex - 1]?.hasData || false;
    };

    // Can navigate to next day?
    const canNavigateToNextDay = (): boolean => {
        const selectedIndex = visibleDays.findIndex(day => day.isSelected);
        if (selectedIndex === -1 || selectedIndex >= visibleDays.length - 1) return false;
        return visibleDays[selectedIndex + 1]?.hasData || false;
    };

    // Add function to navigate to specific days
    const navigateToAdjacentDay = (direction: 'next' | 'prev'): void => {
        // Find the currently selected day
        const selectedIndex = visibleDays.findIndex(day => day.isSelected);
        if (selectedIndex === -1) return;

        let newIndex: number;
        if (direction === 'next') {
            // Move to next day if possible
            newIndex = selectedIndex + 1;
            // Check if next day exists and has data
            if (newIndex >= visibleDays.length || !visibleDays[newIndex].hasData) return;
        } else {
            // Move to previous day if possible
            newIndex = selectedIndex - 1;
            // Check if previous day exists and has data
            if (newIndex < 0 || !visibleDays[newIndex].hasData) return;
        }

        // Select the new day
        handleDateSelect(visibleDays[newIndex].date);
    };

    // Add state to track if scrolling is possible in each direction
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    // Function to check if scrolling is possible
    const checkScrollability = useCallback(() => {
        if (scrollContainerRef.current && isMobile) {
            const container = scrollContainerRef.current;

            // Check if scrolling left is possible
            setCanScrollLeft(container.scrollLeft > 0);

            // Check if scrolling right is possible
            setCanScrollRight(
                container.scrollLeft < container.scrollWidth - container.clientWidth - 1
            );
        } else {
            // For desktop, use direct checks instead of calling functions
            setCanScrollLeft(startIndex > 0);
            setCanScrollRight(startIndex + getVisibleCount() < visibleDays.length);
        }
    }, [isMobile, startIndex, getVisibleCount, visibleDays.length]);

    // Check scrollability when component mounts, on resize, and when days change
    useEffect(() => {
        checkScrollability();

        // Add scroll event listener to container
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', checkScrollability);
        }

        return () => {
            if (container) {
                container.removeEventListener('scroll', checkScrollability);
            }
        };
    }, [checkScrollability, visibleDays]);

    // Check scrollability when window is resized
    useEffect(() => {
        window.addEventListener('resize', checkScrollability);
        return () => {
            window.removeEventListener('resize', checkScrollability);
        };
    }, [checkScrollability]);

    // Handle scrolling on mobile
    const scrollToIndex = (index: number) => {
        if (!scrollContainerRef.current || !isMobile) return;

        const container = scrollContainerRef.current;
        const items = Array.from(container.children) as HTMLElement[];

        if (items.length <= index) return;

        const item = items[index];
        const containerWidth = container.offsetWidth;
        const itemWidth = item.offsetWidth + 8; // width + gap

        const scrollLeft = item.offsetLeft - (containerWidth - itemWidth) / 2;
        container.scrollTo({
            left: scrollLeft,
            behavior: 'smooth'
        });
    };

    // Scroll to selected day when days change
    useEffect(() => {
        if (isMobile) {
            const selectedIndex = visibleDays.findIndex(day => day.isSelected);
            if (selectedIndex !== -1) {
                scrollToIndex(selectedIndex);
            }
        }
    }, [visibleDays, isMobile]);

    // Handle previous day button click
    const handlePreviousDay = (): void => {
        navigateToAdjacentDay('prev');
    };

    // Handle next day button click
    const handleNextDay = (): void => {
        navigateToAdjacentDay('next');
    };

    // Modified to return all days on mobile
    const getCurrentlyVisibleDays = (): VisibleDayData[] => {
        if (isMobile) {
            return visibleDays; // Return all days for scrolling on mobile
        }

        const visibleCount = getVisibleCount();
        return visibleDays.slice(startIndex, startIndex + visibleCount);
    };

    // Format date for display (today, tomorrow or date)
    const getDateLabel = (date: Date): string => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.getTime() === today.getTime()) {
            return 'Hôm nay';
        } else if (date.getTime() === tomorrow.getTime()) {
            return 'Ngày mai';
        } else {
            return format(date, 'dd/MM');
        }
    };

    // Format currency based on screen size
    const formatPriceForDisplay = (price: number, formattedPrice: string): string => {
        if (isMobile) {
            // On mobile, use abbreviated format (M, K)
            return formatAbbreviatedCurrency(price);
        } else {
            // On desktop, use the full formatted price if available
            return formattedPrice || formatAbbreviatedCurrency(price);
        }
    };

    const handleDateSelect = (date: Date): void => {
        if (onDateSelected) {
            onDateSelected(date, isReturn);
        } else {
            // Default behavior: update URL
            const flightParams = parseFlightSearchParams(searchParams);
            const newDateStr = format(date, 'ddMMyyyy');

            if (isReturn) {
                flightParams.returnDate = newDateStr;
            } else {
                flightParams.departDate = newDateStr;
            }

            const queryString = createCompactFlightQuery(flightParams);
            router.replace(`/ve-may-bay?${queryString}`);
        }
    };

    return (
        <div className="bg-blue-50 px-4 py-3 rounded-lg">
            <div className="flex items-center justify-between mb-2">
                <button
                    onClick={handlePreviousDay}
                    className={`p-2 rounded-full transition-colors ${canNavigateToPrevDay()
                        ? 'hover:bg-blue-100 text-blue-700 cursor-pointer'
                        : 'text-gray-300 cursor-not-allowed'
                        }`}
                    disabled={!canNavigateToPrevDay()}
                    aria-label="Previous day"
                >
                    <ChevronLeftIcon className="h-5 w-5" />
                </button>

                <h3 className="text-sm font-medium text-blue-800">
                    {isReturn ? 'Giá vé chuyến về' : 'Giá vé chuyến đi'}
                </h3>

                <button
                    onClick={handleNextDay}
                    className={`p-2 rounded-full transition-colors ${canNavigateToNextDay()
                        ? 'hover:bg-blue-100 text-blue-700 cursor-pointer'
                        : 'text-gray-300 cursor-not-allowed'
                        }`}
                    disabled={!canNavigateToNextDay()}
                    aria-label="Next day"
                >
                    <ChevronRightIcon className="h-5 w-5" />
                </button>
            </div>

            <div>
                <div
                    ref={scrollContainerRef}
                    className={`
                        ${isMobile
                            ? 'flex overflow-x-auto space-x-2 pb-2 hide-scrollbar'
                            : 'grid grid-cols-3 md:grid-cols-7 gap-2'
                        }
                    `}
                >
                    {getCurrentlyVisibleDays().map((day, i) => (
                        <button
                            key={`day-${i}-${day.formattedDate}`}
                            onClick={() => handleDateSelect(day.date)}
                            className={`
                                cursor-pointer p-2 rounded-lg flex flex-col items-center justify-center transition-colors
                                ${isMobile ? 'flex-shrink-0 w-[calc(33.333%-0.5rem)]' : ''}
                                ${day.isSelected
                                    ? 'bg-blue-600 text-white'
                                    : day.hasData
                                        ? 'bg-white hover:bg-blue-100'
                                        : 'bg-gray-100 text-gray-500 cursor-not-allowed'
                                }
                            `}
                            disabled={!day.hasData}
                        >
                            <span className="text-xs font-medium capitalize">{day.dayOfWeek}</span>
                            <span className={`text-sm ${day.isSelected ? 'font-semibold' : 'font-medium'}`}>
                                {getDateLabel(day.date)}
                            </span>
                            {day.hasData ? (
                                <span className={`text-xs ${day.isSelected ? 'text-blue-200' : 'text-blue-600'}`}>
                                    {formatPriceForDisplay(day.price, day.priceFormatted)}
                                </span>
                            ) : (
                                <span className="text-xs text-gray-400">--</span>
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FlightDatePriceHeader;