'use client';
import React, { useState, useEffect } from 'react';
import { CalendarDaysIcon, TagIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import { formatToISODate, parseDate } from '@/utils/dateUtils';
import { scrollToElement } from '@/utils/scrollUtils';
import useModalStore from '@/store/useModalStore';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, addDays } from 'date-fns';
import MobileTourBookingBottomNav from './MobileTourBookingBottomNav';
import PassengersSelect from '@/components/molecules/PassengersSelect';

interface TourBookingFormProps {
    price: number;
    discount?: number;
    duration: {
        days: number;
        nights: number;
    };
    departureDates: string[];
    returnDates: string[];
    departureLocations: string[];
    pickupLocations: string[];
    groupSize: {
        min: number;
        max: number;
    };
}

// Default search params
const DEFAULT_SEARCH_PARAMS = {
    departureDate: format(new Date(), 'yyyy-MM-dd'),
    returnDate: format(addDays(new Date(), 7), 'yyyy-MM-dd'),
    adults: 1,
    children: 0,
    infants: 0,
};

const TourBookingForm: React.FC<TourBookingFormProps> = ({
    price,
    discount = 0,
    duration,
    departureDates,
    returnDates,
    departureLocations,
    pickupLocations,
    groupSize,
}) => {
    const router = useRouter();
    const urlSearchParams = useSearchParams();

    // Setup state directly from URL search params
    const [internalDates, setInternalDates] = useState({
        departureDate: parseDate(
            urlSearchParams.get('departureDate') || DEFAULT_SEARCH_PARAMS.departureDate
        ),
        returnDate: parseDate(
            urlSearchParams.get('returnDate') || DEFAULT_SEARCH_PARAMS.returnDate
        ),
    });

    // Use the group size props for travelers
    const [passengers, setPassengers] = useState({
        adults: urlSearchParams.get('adults')
            ? parseInt(urlSearchParams.get('adults')!)
            : DEFAULT_SEARCH_PARAMS.adults,
        children: urlSearchParams.get('children')
            ? parseInt(urlSearchParams.get('children')!)
            : DEFAULT_SEARCH_PARAMS.children,
        infants: urlSearchParams.get('infants')
            ? parseInt(urlSearchParams.get('infants')!)
            : DEFAULT_SEARCH_PARAMS.infants,
    });

    // State for tracking date picker key to force remounts
    const [datePickerKey, setDatePickerKey] = useState(0);

    // State for dropdown
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Get setModalOpen from store
    const setModalOpen = useModalStore(state => state.setModalOpen);

    // Update state when URL changes
    useEffect(() => {
        // Parse values from URL
        const departureDateFromUrl = urlSearchParams.get('departureDate');
        const returnDateFromUrl = urlSearchParams.get('returnDate');
        const adultsFromUrl = urlSearchParams.get('adults');
        const childrenFromUrl = urlSearchParams.get('children');
        const infantsFromUrl = urlSearchParams.get('infants');

        // Update dates if needed
        if (departureDateFromUrl) {
            setInternalDates(prev => ({
                ...prev,
                departureDate: parseDate(departureDateFromUrl),
            }));
        }

        if (returnDateFromUrl) {
            setInternalDates(prev => ({
                ...prev,
                returnDate: parseDate(returnDateFromUrl),
            }));
        }

        // Update travelers if needed
        const newPassengers = { ...passengers };
        let updated = false;

        if (adultsFromUrl && !isNaN(parseInt(adultsFromUrl))) {
            newPassengers.adults = parseInt(adultsFromUrl);
            updated = true;
        }

        if (childrenFromUrl && !isNaN(parseInt(childrenFromUrl))) {
            newPassengers.children = parseInt(childrenFromUrl);
            updated = true;
        }

        if (infantsFromUrl && !isNaN(parseInt(infantsFromUrl))) {
            newPassengers.infants = parseInt(infantsFromUrl);
            updated = true;
        }

        if (updated) {
            setPassengers(newPassengers);
        }

        // Force date picker to rerender with new dates
        setDatePickerKey(prev => prev + 1);
    }, [urlSearchParams]);

    // Get formatted dates for calculations
    const formattedDates = {
        departureDate: formatToISODate(internalDates.departureDate),
        returnDate: formatToISODate(internalDates.returnDate),
    };

    // Total travelers count
    const totalTravelers = passengers.adults + passengers.children + passengers.infants;

    // Function to update URL params
    const updateUrlParams = (params: Record<string, string | number>) => {
        // Get current URL to preserve all information (including hash)
        const url = new URL(window.location.href);

        // Update only the new parameters
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                url.searchParams.set(key, value.toString());
            }
        });

        // Change URL without page reload and without changing scroll position
        router.replace(url.pathname + url.search + url.hash, {
            scroll: false // Important: prevent Next.js from auto-scrolling
        });
    };

    // Handle date changes
    const handleDateChange = (departureDate: Date, returnDate?: Date) => {
        // Always update internal state
        setInternalDates({
            departureDate,
            returnDate: returnDate || internalDates.returnDate,
        });

        // Only update URL params (which causes re-renders) when both dates are selected
        if (returnDate) {
            // Format dates for URL
            const formattedDepartureDate = formatToISODate(departureDate);
            const formattedReturnDate = formatToISODate(returnDate);

            // Update URL directly
            updateUrlParams({
                departureDate: formattedDepartureDate,
                returnDate: formattedReturnDate,
            });
        }
    };

    // Handle passengers change
    const handlePassengersChange = (newPassengers: { adults: number; children: number; infants: number }) => {
        setPassengers(newPassengers);

        // Update URL with new passenger counts
        updateUrlParams({
            adults: newPassengers.adults,
            children: newPassengers.children,
            infants: newPassengers.infants
        });
    };

    // Calculate price estimation
    const basePrice = price;
    const totalPrice = basePrice * passengers.adults +
        (basePrice * 0.75) * passengers.children;

    // Calculate discount price if applicable
    const discountedPrice = discount > 0
        ? totalPrice * (1 - discount / 100)
        : null;

    // Add a smooth scroll handler
    const handleScrollToBooking = (e: React.MouseEvent) => {
        e.preventDefault();
        scrollToElement('booking', -50);
    };

    // Toggle dropdown for travelers
    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    // Cleanup modal state on unmount
    useEffect(() => {
        return () => {
            setModalOpen(false);
        };
    }, [setModalOpen]);

    return (
        <>
            {/* Desktop version - hidden on screens below large breakpoint */}
            <div className="hidden lg:flex h-full flex-col w-full">
                {/* Booking Form Card */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 flex-grow flex flex-col border border-gray-200">
                    <h3 className="text-lg font-semibold mb-4">Đặt tour của bạn</h3>

                    <div className="space-y-4">
                        {/* Date picker */}
                        <DateRangePicker
                            key={`datepicker-${datePickerKey}`}
                            mode="range"
                            startDate={internalDates.departureDate}
                            endDate={internalDates.returnDate}
                            onChange={handleDateChange}
                            minDate={new Date()}
                            startPlaceholder="Ngày đi"
                            endPlaceholder="Ngày về"
                        />

                        {/* Replace custom traveler selector with PassengersSelect component */}
                        <PassengersSelect
                            passengers={passengers}
                            onChange={handlePassengersChange}
                            label="Số khách"
                            isOpen={isDropdownOpen}
                            onToggle={toggleDropdown}
                        />

                        {/* Location selector */}
                        {departureLocations.length > 1 && (
                            <div className="relative">
                                <select className="w-full border border-gray-300 rounded-lg p-3 text-sm appearance-none bg-white">
                                    {departureLocations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                    <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        )}

                        {/* Pickup location selector */}
                        {pickupLocations.length > 0 && (
                            <div className="relative">
                                <select className="w-full border border-gray-300 rounded-lg p-3 text-sm appearance-none bg-white">
                                    <option value="">Chọn địa điểm đón</option>
                                    {pickupLocations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                                    <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Tour booking summary section */}
                    <div className="mt-4 bg-blue-50 rounded-lg p-4 space-y-2">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center text-blue-700">
                                <CalendarDaysIcon className="h-4 w-4 mr-2" />
                                <span className="text-sm font-medium">
                                    Thời gian tour:
                                </span>
                            </div>
                            <span className="text-sm font-semibold text-blue-800">
                                {duration.days} ngày {duration.nights} đêm
                            </span>
                        </div>

                        {/* Display travelers info */}
                        <div className="text-sm text-blue-700">
                            <div className="flex justify-between">
                                <span>Số du khách:</span>
                                <span className="font-medium">
                                    {totalTravelers} khách
                                </span>
                            </div>
                        </div>

                        {/* Display price info */}
                        <div className="pt-2 border-t border-blue-100">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-blue-700">Giá tour:</span>
                                <span className="font-semibold text-blue-800">
                                    {basePrice.toLocaleString()}₫/người lớn
                                </span>
                            </div>
                            {/* Total price estimation */}
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-sm text-blue-700">Tổng tiền:</span>
                                <span className="font-semibold text-blue-800">
                                    {totalPrice.toLocaleString()}₫
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Discount information */}
                    {discount > 0 && (
                        <div className="mt-3 bg-amber-50 rounded-lg p-3 flex items-start">
                            <TagIcon className="h-5 w-5 text-amber-600 mr-2 flex-shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-amber-800">
                                    Ưu đãi đặc biệt!
                                </p>
                                <p className="text-xs text-amber-700">
                                    Giảm giá {discount}% cho tour này
                                </p>
                                {discountedPrice && (
                                    <p className="text-xs text-amber-800 font-medium mt-1">
                                        Chỉ còn: {discountedPrice.toLocaleString()}₫
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Booking button */}
                    <div className="mt-auto pt-4">
                        <a
                            href="#booking"
                            onClick={handleScrollToBooking}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors shadow-sm flex items-center justify-center"
                        >
                            Đặt tour ngay
                        </a>
                    </div>
                </div>
            </div>

            {/* Mobile/tablet version */}
            <div className="lg:hidden">
                <MobileTourBookingBottomNav
                    tourId=""
                    price={price}
                    discount={discount}
                />
            </div>
        </>
    );
};

export default TourBookingForm;
