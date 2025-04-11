'use client';
import React, { useState, useEffect, useRef } from 'react';
import { CalendarDaysIcon, TagIcon } from '@heroicons/react/24/outline';
import DateRangePicker from '@/components/molecules/DateRangePicker';
import { formatToISODate, parseDate } from '@/utils/dateUtils';
import useModalStore from '@/store/useModalStore';
import { useRouter, useSearchParams } from 'next/navigation';
import { format, addDays } from 'date-fns';
import MobileTourBookingBottomNav from './MobileTourBookingBottomNav';
import PassengersSelect from '@/components/molecules/PassengersSelect';
import { ChildPriceCategory, TourContent } from '@/types/content';
import TourBookingModal from './TourBookingModal';
import PickupLocationsSelect from '@/components/molecules/PickupLocationsSelect';


interface TourBookingFormProps {
    price: number;
    childCategories: ChildPriceCategory[];
    discount?: number;
    duration: {
        days: number;
        nights: number;
    };
    departureLocations: string[];
    pickupLocations: string[];
    tourInfo?: TourContent;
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
    childCategories = [],
    discount = 0,
    duration,
    departureLocations,
    pickupLocations,
    tourInfo,
}) => {
    const router = useRouter();
    const urlSearchParams = useSearchParams();

    // Add a ref to track URL parameter updates to prevent loops
    const isUpdatingUrlParams = useRef(false);
    // Add a ref to track initial loading from URL
    const initialLoadFromUrlRef = useRef(true);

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

    // Add a ref to store the latest passengers value - MOVED HERE after passengers is defined
    const passengersRef = useRef(passengers);

    // State for tracking date picker key to force remounts
    const [datePickerKey, setDatePickerKey] = useState(0);

    // State for dropdowns
    const [isPassengersDropdownOpen, setIsPassengersDropdownOpen] = useState(false);
    const [isDepartureDropdownOpen, setIsDepartureDropdownOpen] = useState(false);
    const [isPickupDropdownOpen, setIsPickupDropdownOpen] = useState(false);

    // State for locations - initialize from URL if available
    const [selectedPickupLocation, setSelectedPickupLocation] = useState<string>(
        urlSearchParams.get('pickupLocation') || ''
    );
    const [selectedDepartureLocation, setSelectedDepartureLocation] = useState<string>(
        urlSearchParams.get('departureLocation') ||
        (departureLocations.length > 0 ? departureLocations[0] : '')
    );

    // Booking modal state
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

    // Get setModalOpen from store
    const setModalOpen = useModalStore(state => state.setModalOpen);    // Update the ref when passengers state changes
    useEffect(() => {
        passengersRef.current = passengers;
    }, [passengers]);

    // Update state when URL changes
    useEffect(() => {
        // Skip if we're currently updating URL parameters to prevent loops
        if (isUpdatingUrlParams.current) return;

        // Parse values from URL
        const departureDateFromUrl = urlSearchParams.get('departureDate');
        const returnDateFromUrl = urlSearchParams.get('returnDate');
        const adultsFromUrl = urlSearchParams.get('adults');
        const childrenFromUrl = urlSearchParams.get('children');
        const infantsFromUrl = urlSearchParams.get('infants');
        const pickupLocationFromUrl = urlSearchParams.get('pickupLocation');
        const departureLocationFromUrl = urlSearchParams.get('departureLocation');

        // Update dates if needed
        if (departureDateFromUrl) {
            const parsedDate = parseDate(departureDateFromUrl);
            if (parsedDate) {
                setInternalDates(prev => ({
                    ...prev,
                    departureDate: parsedDate,
                }));
            }
        }

        if (returnDateFromUrl) {
            const parsedDate = parseDate(returnDateFromUrl);
            if (parsedDate) {
                setInternalDates(prev => ({
                    ...prev,
                    returnDate: parsedDate,
                }));
            }
        }

        // Update travelers if needed - Only create new object if we need to update
        let newPassengers = null;

        if (adultsFromUrl && !isNaN(parseInt(adultsFromUrl))) {
            if (!newPassengers) newPassengers = { ...passengersRef.current };
            newPassengers.adults = parseInt(adultsFromUrl);
        }

        if (childrenFromUrl && !isNaN(parseInt(childrenFromUrl))) {
            if (!newPassengers) newPassengers = { ...passengersRef.current };
            newPassengers.children = parseInt(childrenFromUrl);
        }

        if (infantsFromUrl && !isNaN(parseInt(infantsFromUrl))) {
            if (!newPassengers) newPassengers = { ...passengersRef.current };
            newPassengers.infants = parseInt(infantsFromUrl);
        }

        // Only update state if we have changes and passengers are different
        if (newPassengers && (
            newPassengers.adults !== passengersRef.current.adults ||
            newPassengers.children !== passengersRef.current.children ||
            newPassengers.infants !== passengersRef.current.infants
        )) {
            setPassengers(newPassengers);
        }

        // Update location selections if needed
        if (pickupLocationFromUrl) {
            setSelectedPickupLocation(pickupLocationFromUrl);
        }

        if (departureLocationFromUrl && departureLocations.includes(departureLocationFromUrl)) {
            setSelectedDepartureLocation(departureLocationFromUrl);
        }

        // Force date picker to rerender with new dates
        setDatePickerKey(prev => prev + 1);

        // Set initialLoad to false after the first render
        initialLoadFromUrlRef.current = false;
    }, [urlSearchParams, departureLocations]); // No need to add passengersRef as it's a ref

    // Get formatted dates for calculations
    const formattedDates = {
        departureDate: formatToISODate(internalDates.departureDate),
        returnDate: formatToISODate(internalDates.returnDate),
    };    // Total travelers count
    const totalTravelers = passengers.adults + passengers.children + passengers.infants;

    // Function to update URL params - more robust to prevent loops
    const updateUrlParams = (params: Record<string, string | number>) => {
        // Skip if already updating URL parameters
        if (isUpdatingUrlParams.current) return;

        // Set flag to indicate we're updating URL params
        isUpdatingUrlParams.current = true;

        // Get current URL to preserve all information (including hash)
        const url = new URL(window.location.href);

        // Track if any changes were actually made
        let hasChanges = false;

        // Update only the new parameters
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                const currentValue = url.searchParams.get(key);
                // Only update if the value is different
                if (currentValue !== value.toString()) {
                    url.searchParams.set(key, value.toString());
                    hasChanges = true;
                }
            } else if (value === '' && url.searchParams.has(key)) {
                // Remove empty params only if they exist
                url.searchParams.delete(key);
                hasChanges = true;
            }
        });

        // Only update URL if something actually changed
        if (hasChanges) {
            // Change URL without page reload and without changing scroll position
            router.replace(url.pathname + url.search + url.hash, {
                scroll: false // Important: prevent Next.js from auto-scrolling
            });
        } else {
            // If no changes were made, immediately clear the updating flag
            isUpdatingUrlParams.current = false;
        }

        // Reset flag after a short delay to allow router update to complete
        setTimeout(() => {
            isUpdatingUrlParams.current = false;
        }, 100);
    };

    // Handle date changes - modified to avoid excessive URL updates
    const handleDateChange = (departureDate: Date, returnDate?: Date) => {
        // Always update internal state
        setInternalDates({
            departureDate,
            returnDate: returnDate || internalDates.returnDate,
        });

        // Only update URL when both dates are selected (complete range)
        // or we're in single date mode and one date is selected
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
        // Skip URL update when only selecting the first date in a range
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

    // Handle pickup location change
    const handlePickupLocationChange = (location: string) => {
        setSelectedPickupLocation(location);

        // Update URL params to sync changes
        updateUrlParams({
            pickupLocation: location
        });
    };

    // Handle departure location change
    const handleDepartureLocationChange = (location: string) => {
        setSelectedDepartureLocation(location);

        // Update URL params to sync changes
        updateUrlParams({
            departureLocation: location
        });
    };

    // Calculate average child price from categories for estimation
    const getAverageChildPrice = (): number => {
        if (childCategories.length === 0) {
            return price * 0.75; // Default to 75% if no categories
        }

        // Calculate the average price from all child categories
        let totalPrice = 0;
        let categoriesWithPrice = 0;

        childCategories.forEach(category => {
            if (category.price) {
                totalPrice += category.price;
                categoriesWithPrice++;
            } else if (category.pricePercent) {
                totalPrice += price * (category.pricePercent / 100);
                categoriesWithPrice++;
            }
        });

        return categoriesWithPrice > 0 ? totalPrice / categoriesWithPrice : price * 0.75;
    };

    // Calculate price estimation
    const basePrice = price;
    const childPrice = getAverageChildPrice();
    const adultTotal = basePrice * passengers.adults;
    const childrenTotal = childPrice * passengers.children;
    const totalPrice = adultTotal + childrenTotal;

    // Calculate discount price if applicable
    const discountedPrice = discount > 0
        ? totalPrice * (1 - discount / 100)
        : null;


    // Toggle dropdown for travelers
    const togglePassengersDropdown = () => {
        setIsPassengersDropdownOpen(!isPassengersDropdownOpen);

        // Close other dropdowns when opening this one
        if (!isPassengersDropdownOpen) {
            setIsDepartureDropdownOpen(false);
            setIsPickupDropdownOpen(false);
        }
    };

    // Toggle dropdown for departure locations
    const toggleDepartureDropdown = () => {
        setIsDepartureDropdownOpen(!isDepartureDropdownOpen);

        // Close other dropdowns when opening this one
        if (!isDepartureDropdownOpen) {
            setIsPassengersDropdownOpen(false);
            setIsPickupDropdownOpen(false);
        }
    };

    // Toggle dropdown for pickup locations
    const togglePickupDropdown = () => {
        setIsPickupDropdownOpen(!isPickupDropdownOpen);

        // Close other dropdowns when opening this one
        if (!isPickupDropdownOpen) {
            setIsPassengersDropdownOpen(false);
            setIsDepartureDropdownOpen(false);
        }
    };

    // Handle validation and opening booking modal
    const handleBookNow = () => {
        // Check if pickup location is required and selected
        if (pickupLocations.length > 0 && !selectedPickupLocation) {
            alert("Vui lòng chọn điểm đón của bạn");
            return;
        }

        // Make sure URL parameters are up to date
        updateUrlParams({
            departureDate: formatToISODate(internalDates.departureDate),
            returnDate: formatToISODate(internalDates.returnDate),
            adults: passengers.adults,
            children: passengers.children,
            infants: passengers.infants,
            pickupLocation: selectedPickupLocation,
            departureLocation: selectedDepartureLocation
        });

        // Open booking modal
        setIsBookingModalOpen(true);
    };

    // Handle validation error (for mobile nav)
    const handleValidationError = (message: string) => {
        alert(message);
    };

    // Cleanup modal state on unmount
    useEffect(() => {
        return () => {
            setModalOpen(false);
        };
    }, [setModalOpen]);

    // Find the middle price category for display when there are multiple
    const getRepresentativeChildCategory = (): ChildPriceCategory | null => {
        if (childCategories.length === 0) return null;

        // Sort by age (midpoint) to find categories in age order
        const sortedCategories = [...childCategories].sort((a, b) =>
            ((a.ageFrom + a.ageTo) / 2) - ((b.ageFrom + b.ageTo) / 2)
        );

        // Get the middle category (or close to it)
        const middleIndex = Math.floor(sortedCategories.length / 2);
        return sortedCategories[middleIndex];
    };

    const representativeChildCategory = getRepresentativeChildCategory();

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

                        {/* Standard passenger selector - Updated with proper toggle */}
                        <PassengersSelect
                            passengers={passengers}
                            onChange={handlePassengersChange}
                            label="Số khách"
                            isOpen={isPassengersDropdownOpen}
                            onToggle={togglePassengersDropdown}
                        />

                        {/* Location selector - Updated with proper toggle */}
                        {departureLocations.length > 1 && (
                            <PickupLocationsSelect
                                locations={departureLocations}
                                selectedLocation={selectedDepartureLocation}
                                onChange={handleDepartureLocationChange}
                                label="Điểm khởi hành"
                                placeholder="Chọn điểm khởi hành"
                                isOpen={isDepartureDropdownOpen}
                                onToggle={toggleDepartureDropdown}
                            />
                        )}

                        {/* Pickup location selector - Updated with proper toggle */}
                        {pickupLocations.length > 0 && (
                            <PickupLocationsSelect
                                locations={pickupLocations}
                                selectedLocation={selectedPickupLocation}
                                onChange={handlePickupLocationChange}
                                label="Điểm đón khách"
                                placeholder="Chọn điểm đón"
                                isOpen={isPickupDropdownOpen}
                                onToggle={togglePickupDropdown}
                            />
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
                                    {totalTravelers} khách ({passengers.adults} người lớn
                                    {passengers.children > 0 && `, ${passengers.children} trẻ em`}
                                    {passengers.infants > 0 && `, ${passengers.infants} em bé`})
                                </span>
                            </div>
                        </div>

                        {/* Display price info */}
                        <div className="pt-2 border-t border-blue-100">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-blue-700">Giá tour:</span>
                                <div className="text-right">
                                    <div className="font-semibold text-blue-800">
                                        {basePrice.toLocaleString()}₫/người lớn
                                    </div>

                                    {/* Simplified child price display - just show a representative price */}
                                    {representativeChildCategory && (
                                        <div className="text-xs text-blue-700">
                                            {representativeChildCategory.price
                                                ? `${representativeChildCategory.price.toLocaleString()}₫`
                                                : `${representativeChildCategory.pricePercent}% giá người lớn`} /trẻ em
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Total price estimation */}
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-sm text-blue-700">Ước tính tổng tiền:</span>
                                <span className="font-semibold text-blue-800">
                                    {totalPrice.toLocaleString()}₫
                                </span>
                            </div>

                            {/* Note about additional fees */}
                            <div className="text-xs text-blue-600 mt-1 italic">
                                *Chưa bao gồm phụ phí và các khoản phát sinh
                            </div>
                            <div className="text-xs text-blue-600 italic">
                                *Giá trẻ em và em bé sẽ được tư vấn khi đặt tour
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
                                        <span className="text-xs italic ml-1">*Ước tính</span>
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Booking button */}
                    <div className="mt-auto pt-4">
                        <button
                            onClick={handleBookNow}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors shadow-sm flex items-center justify-center"
                        >
                            Đặt tour ngay
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile/tablet version */}
            <div className="lg:hidden">
                <MobileTourBookingBottomNav
                    tourId=""
                    price={price}
                    discount={discount}
                    pickupLocations={pickupLocations}
                    departureLocations={departureLocations.length > 1 ? departureLocations : undefined}
                    selectedPickupLocation={selectedPickupLocation}
                    onOpenBookingModal={handleBookNow}
                    onValidationError={handleValidationError}
                    duration={duration}
                    updateUrlParams={updateUrlParams}
                />
            </div>

            {/* Tour Booking Modal */}
            {tourInfo && (
                <TourBookingModal
                    isOpen={isBookingModalOpen}
                    onClose={() => setIsBookingModalOpen(false)}
                    tour={tourInfo}
                    bookingParams={{
                        departureDate: formattedDates.departureDate,
                        returnDate: formattedDates.returnDate,
                        adults: passengers.adults,
                        children: passengers.children,
                        infants: passengers.infants,
                        pickupLocation: selectedPickupLocation,
                        departureLocation: selectedDepartureLocation,
                    }}
                />
            )}
        </>
    );
};

export default TourBookingForm;
