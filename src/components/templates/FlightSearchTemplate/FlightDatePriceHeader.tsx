'use client';
import React, { useState, useEffect } from 'react';
import { format, addDays, parse } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { formatCurrency, formatAbbreviatedCurrency } from '@/utils/formatCurrency';
import { parseFlightSearchParams, createCompactFlightQuery } from '@/utils/flightParamsUtils';

interface FlightPriceData {
    date: string | null; // in DDMMYYYY format, can be null
    price: number;
    priceFormat: string;
}

interface FlightDatePriceHeaderProps {
    selectedDate: string;
    origin: string;
    destination: string;
    prices: FlightPriceData[];
    isReturn?: boolean; // Đánh dấu có phải đang hiển thị cho chuyến về không
    onDateSelected?: (date: Date, isReturn: boolean) => void; // Callback when a date is selected
}

const FlightDatePriceHeader: React.FC<FlightDatePriceHeaderProps> = ({
    selectedDate,
    origin,
    destination,
    prices,
    isReturn = false,
    onDateSelected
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
        hasData: boolean;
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
    }, []);

    // Generate the array of dates and prices to display
    useEffect(() => {
        const days: Array<{
            date: Date;
            formattedDate: string;
            dayOfWeek: string;
            price: number;
            priceFormatted: string;
            isSelected: boolean;
            hasData: boolean;
        }> = [];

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
                } catch (error) {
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
            } catch (error) {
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
                } catch (error) {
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
        } catch (error) {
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
                dayOfWeek: format(currentDate, 'EEEEEE', { locale: vi }).toUpperCase(),
                price: priceData?.price || 0,
                priceFormatted: priceData?.priceFormat || priceData?.price ? formatCurrency(priceData?.price) : "---",
                isSelected,
                hasData
            });
        }

        setVisibleDays(days);
    }, [selectedDate, prices, isReturn, searchParams]);

    // Separate effect to update the startIndex when visibleDays changes
    useEffect(() => {
        if (visibleDays.length === 0) return;

        // Set the start index to show the selected date in the middle if possible
        const selectedIndex = visibleDays.findIndex(day => day.isSelected);
        if (selectedIndex >= 0) {
            const middleIndex = isMobile ? 1 : 3; // Center index for mobile or desktop
            const newStartIndex = Math.max(0, Math.min(selectedIndex - middleIndex, visibleDays.length - getVisibleCount()));
            setStartIndex(newStartIndex);
        }
    }, [visibleDays, isMobile]);

    // Get number of visible days based on screen size
    const getVisibleCount = () => {
        return isMobile ? visibleDaysCount.mobile : visibleDaysCount.desktop;
    };

    // Kiểm tra xem có thể điều hướng về ngày trước không (chỉ trong phạm vi có dữ liệu)
    const canNavigatePrevious = () => {
        // Nếu không có ngày nào hoặc đã ở đầu danh sách thì không thể điều hướng về trước
        if (startIndex <= 0 || visibleDays.length === 0) {
            return false;
        }

        // Chỉ cho phép điều hướng nếu còn ngày có dữ liệu ở phía trước
        const previousIndex = startIndex - 1;
        return previousIndex >= 0 && visibleDays.some((day, index) => index < startIndex && day.hasData);
    };

    // Kiểm tra xem có thể điều hướng đến ngày tiếp theo không (chỉ trong phạm vi có dữ liệu)
    const canNavigateNext = () => {
        // Nếu không có ngày nào hoặc đã ở cuối danh sách thì không thể điều hướng tiếp
        const maxIndex = visibleDays.length - getVisibleCount();
        if (startIndex >= maxIndex || visibleDays.length === 0) {
            return false;
        }

        // Chỉ cho phép điều hướng nếu còn ngày có dữ liệu ở phía sau
        const nextVisibleIndex = startIndex + getVisibleCount();
        return nextVisibleIndex < visibleDays.length &&
            visibleDays.some((day, index) => index >= nextVisibleIndex && day.hasData);
    };

    // Handle previous days button click
    const handlePreviousDays = () => {
        if (canNavigatePrevious()) {
            setStartIndex(startIndex - 1);
        }
    };

    // Handle next days button click
    const handleNextDays = () => {
        if (canNavigateNext()) {
            setStartIndex(startIndex + 1);
        }
    };    // Handle date selection
    const handleDateSelect = (date: Date) => {
        // Notify parent component that loading should start (if available)
        if (typeof onDateSelected === 'function') {
            onDateSelected(date, isReturn);
        }

        // Parse existing parameters (support both compact and detailed formats)
        const flightParams = parseFlightSearchParams(searchParams);

        // Update the appropriate date
        if (isReturn) {
            // If it's return flight, update returnDate
            flightParams.returnDate = format(date, 'ddMMyyyy');
        } else {
            // If it's departing flight, update departDate
            flightParams.departDate = format(date, 'ddMMyyyy');
        }

        // Generate a compact URL query
        const queryString = createCompactFlightQuery(flightParams);

        // Navigate to the new URL with updated parameters using compact format
        router.replace(`/ve-may-bay?${queryString}`);
    };

    // Get visible days based on start index
    const getCurrentlyVisibleDays = () => {
        return visibleDays.slice(startIndex, startIndex + getVisibleCount());
    };

    // Format date for display (today, tomorrow or date)
    const getDateLabel = (date: Date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const dateToCheck = new Date(date);
        dateToCheck.setHours(0, 0, 0, 0);

        if (dateToCheck.getTime() === today.getTime()) {
            return 'Hôm nay';
        } else {
            return format(date, 'dd/MM');
        }
    };

    return (
        <div className="bg-white rounded-lg shadow p-2 sm:p-4 mb-4 border border-gray-200" style={{ height: '130px' }}>
            <div className="flex items-center justify-between mb-2 sm:mb-3">
                <h3 className="text-xs sm:text-sm font-medium text-gray-900">Giá vé theo ngày</h3>
                <div className="text-[10px] sm:text-xs text-gray-500 hidden xs:block">
                    {origin && destination
                        ? `${origin} → ${destination}`
                        : 'Chọn ngày để xem chi tiết giá vé'}
                </div>
            </div>

            <div className="flex items-center h-16">
                {/* Previous days button */}
                <button
                    onClick={handlePreviousDays}
                    disabled={!canNavigatePrevious()}
                    className={`flex-shrink-0 p-1 rounded-full hover:bg-gray-100 mr-1 sm:mr-2 cursor-pointer ${!canNavigatePrevious() ? 'opacity-50 cursor-not-allowed' : ''}`}
                    aria-label="Ngày trước đó"
                >
                    <ChevronLeftIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
                </button>

                {/* Date price cards */}
                <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between space-x-0.5 sm:space-x-1">
                        {getCurrentlyVisibleDays().map((day) => (
                            <button
                                key={format(day.date, 'ddMMyyyy')}
                                onClick={() => handleDateSelect(day.date)}
                                className={`flex-1 min-w-0 py-1 sm:py-2 px-0.5 sm:px-1 rounded-lg transition cursor-pointer ${day.isSelected
                                    ? 'bg-blue-600 text-white shadow-sm'
                                    : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                                    }`}
                            >
                                <div className="text-[10px] sm:text-xs font-medium mb-0.5 sm:mb-1 truncate">
                                    {day.dayOfWeek}
                                </div>
                                <div className="text-[11px] sm:text-xs font-semibold truncate">
                                    {isMobile ? day.formattedDate : getDateLabel(day.date)}
                                </div>
                                <div className={`text-[10px] sm:text-xs font-medium mt-0.5 sm:mt-1 truncate ${day.isSelected ? 'text-white' : 'text-blue-600'}`}>
                                    {day.price > 0 ? (isMobile ? formatAbbreviatedCurrency(day.price, true) : day.priceFormatted) : '---'}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Next days button */}
                <button
                    onClick={handleNextDays}
                    disabled={!canNavigateNext()}
                    className={`flex-shrink-0 p-1 rounded-full hover:bg-gray-100 ml-1 sm:ml-2 cursor-pointer ${!canNavigateNext() ? 'opacity-50 cursor-not-allowed' : ''}`}
                    aria-label="Ngày tiếp theo"
                >
                    <ChevronRightIcon className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
                </button>
            </div>
        </div>
    );
};

export default FlightDatePriceHeader;