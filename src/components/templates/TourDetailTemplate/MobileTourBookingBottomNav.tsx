'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
    CurrencyDollarIcon,
    ChevronUpIcon,
    PhoneIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion'; // Import motion from framer-motion
import DateRangePicker from '@/components/molecules/DateRangePicker';
import PassengersSelect from '@/components/molecules/PassengersSelect';
import PickupLocationsSelect from '@/components/molecules/PickupLocationsSelect';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import { scrollToElement } from '@/utils/scrollUtils';
import { formatToISODate, parseDate } from '@/utils/dateUtils';
import useModalStore from '@/store/useModalStore';

interface MobileTourBookingBottomNavProps {
    // Properties for direct booking UI
    tourId?: string;
    price?: number;
    discount?: number;

    // Properties for search form UI
    priceRange?: { min: number; max: number };
    hasDiscount?: boolean;
    discountPercent?: number;
    searchParams?: {
        startDate: string;
        endDate: string;
        travelers: number;
    };
    updateUrlParams?: (params: Record<string, string | number>) => void;
    datePickerKey?: number;

    // Properties for booking validation and modal
    selectedPickupLocation?: string;
    pickupLocations?: string[];
    departureLocations?: string[];
    onOpenBookingModal?: () => void;
    onValidationError?: (message: string) => void;

    // Tour duration for display
    duration?: {
        days: number;
        nights: number;
    };
}

const MobileTourBookingBottomNav: React.FC<MobileTourBookingBottomNavProps> = (props) => {
    const router = useRouter();
    const [isExpanded, setIsExpanded] = useState(false);
    const [datePickerKey, setDatePickerKey] = useState(0);

    // State for dates
    const [internalDates, setInternalDates] = useState({
        departureDate: new Date(),
        returnDate: new Date(new Date().setDate(new Date().getDate() + 7))
    });

    // State for passengers
    const [passengers, setPassengers] = useState({
        adults: 1,
        children: 0,
        infants: 0,
    });

    // Add a ref to store the latest passengers value - MOVED HERE after passengers is defined
    const passengersRef = useRef(passengers);

    // State for locations
    const [selectedPickupLocation, setSelectedPickupLocation] = useState<string>(props.selectedPickupLocation || '');
    const [selectedDepartureLocation, setSelectedDepartureLocation] = useState<string>(
        props.departureLocations && props.departureLocations.length > 0 ? props.departureLocations[0] : ''
    );

    // Add state for screen width to detect mobile vs desktop
    const [isMobile, setIsMobile] = useState(false);

    // Function to check if we're on mobile
    const checkIfMobile = () => {
        setIsMobile(window.innerWidth < 1024); // Typically 1024px is the lg breakpoint in Tailwind
    };

    // Get store functions for handling fixed buttons visibility
    const setModalOpen = useModalStore(state => state.setModalOpen);
    const setShowFixedButtons = useModalStore(state => state.setShowFixedButtons);

    // Initialize from props and update when props change
    useEffect(() => {
        if (props.selectedPickupLocation !== undefined) {
            setSelectedPickupLocation(props.selectedPickupLocation);
        }
    }, [props.selectedPickupLocation]);

    // Only hide fixed buttons on mobile when component mounts
    useEffect(() => {
        // Check initial screen size
        checkIfMobile();

        // Add resize listener
        window.addEventListener('resize', checkIfMobile);

        // Only hide buttons on mobile
        if (isMobile) {
            setShowFixedButtons(false);
        }

        return () => {
            // Clean up resize listener
            window.removeEventListener('resize', checkIfMobile);

            // Always show fixed buttons when unmounting
            setShowFixedButtons(true);
        };
    }, [setShowFixedButtons, isMobile]);

    // Update modal state when expanded
    useEffect(() => {
        setModalOpen(isExpanded);
    }, [isExpanded, setModalOpen]);

    // Update the ref when passengers state changes
    useEffect(() => {
        passengersRef.current = passengers;
    }, [passengers]);

    // Initialize dates and passengers from URL if available
    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        const departureDateParam = searchParams.get('departureDate');
        const returnDateParam = searchParams.get('returnDate');
        const adultsParam = searchParams.get('adults');
        const childrenParam = searchParams.get('children');
        const infantsParam = searchParams.get('infants');
        const pickupLocationParam = searchParams.get('pickupLocation');
        const departureLocationParam = searchParams.get('departureLocation');

        // Update dates if present in URL
        if (departureDateParam) {
            const parsedDate = parseDate(departureDateParam);
            if (parsedDate) {
                setInternalDates(prev => ({ ...prev, departureDate: parsedDate }));
            }
        }

        if (returnDateParam) {
            const parsedDate = parseDate(returnDateParam);
            if (parsedDate) {
                setInternalDates(prev => ({ ...prev, returnDate: parsedDate }));
            }
        }

        // Update passengers if present in URL - only create new object if needed
        let newPassengers = null;

        if (adultsParam && !isNaN(parseInt(adultsParam))) {
            if (!newPassengers) newPassengers = { ...passengersRef.current };
            newPassengers.adults = parseInt(adultsParam);
        }

        if (childrenParam && !isNaN(parseInt(childrenParam))) {
            if (!newPassengers) newPassengers = { ...passengersRef.current };
            newPassengers.children = parseInt(childrenParam);
        }

        if (infantsParam && !isNaN(parseInt(infantsParam))) {
            if (!newPassengers) newPassengers = { ...passengersRef.current };
            newPassengers.infants = parseInt(infantsParam);
        }

        // Only update state if we actually have changes and values are different
        if (newPassengers && (
            newPassengers.adults !== passengersRef.current.adults ||
            newPassengers.children !== passengersRef.current.children ||
            newPassengers.infants !== passengersRef.current.infants
        )) {
            setPassengers(newPassengers);
        }

        // Update locations if present in URL
        if (pickupLocationParam) {
            setSelectedPickupLocation(pickupLocationParam);
        }

        if (departureLocationParam && props.departureLocations?.includes(departureLocationParam)) {
            setSelectedDepartureLocation(departureLocationParam);
        }

        // Force DateRangePicker to rerender
        setDatePickerKey(prev => prev + 1);
    }, [props.departureLocations]); // No need to add passengersRef as it's a ref

    // Check which mode we're using based on passed props
    const isDirectBookingMode = props.tourId !== undefined && props.price !== undefined;

    // Format currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
            maximumFractionDigits: 0
        }).format(amount);
    };

    // Calculate price for direct booking mode
    let displayPrice = 0;
    let originalPrice = 0;
    let showDiscount = false;

    if (isDirectBookingMode) {
        // Direct booking mode with tourId
        originalPrice = props.price!;
        displayPrice = props.discount ? props.price! * (1 - props.discount / 100) : props.price!;
        showDiscount = !!props.discount && props.discount > 0;
    } else if (props.priceRange) {
        // Search form mode with priceRange
        originalPrice = props.priceRange.min;
        displayPrice = props.hasDiscount && props.discountPercent
            ? props.priceRange.min * (1 - props.discountPercent / 100)
            : props.priceRange.min;
        showDiscount = !!props.hasDiscount && !!props.discountPercent && props.discountPercent > 0;
    }

    // Calculate total price based on selections
    const totalTravelers = passengers.adults + passengers.children + passengers.infants;
    const estimatedTotalPrice = displayPrice * (passengers.adults + (passengers.children * 0.75));

    // Handle date changes
    const handleDateChange = (departureDate: Date, returnDate?: Date) => {
        // Always update internal state
        setInternalDates({
            departureDate,
            returnDate: returnDate || internalDates.returnDate,
        });

        // Update URL params if both dates are selected and updateUrlParams is provided
        if (props.updateUrlParams) {
            const formattedDepartureDate = formatToISODate(departureDate);
            const formattedReturnDate = formatToISODate(returnDate || internalDates.returnDate);

            props.updateUrlParams({
                departureDate: formattedDepartureDate,
                returnDate: formattedReturnDate,
            });
        }
    };

    // Handle passengers change
    const handlePassengersChange = (newPassengers: { adults: number; children: number; infants: number }) => {
        setPassengers(newPassengers);

        // Update URL params if updateUrlParams is provided
        if (props.updateUrlParams) {
            props.updateUrlParams({
                adults: newPassengers.adults,
                children: newPassengers.children,
                infants: newPassengers.infants
            });
        }
    };

    // Handle pickup location change
    const handlePickupLocationChange = (location: string) => {
        setSelectedPickupLocation(location);

        // Update URL params to sync with desktop view
        if (props.updateUrlParams) {
            props.updateUrlParams({
                pickupLocation: location
            });
        }
    };

    // Handle departure location change
    const handleDepartureLocationChange = (location: string) => {
        setSelectedDepartureLocation(location);

        // Update URL params to sync with desktop view
        if (props.updateUrlParams) {
            props.updateUrlParams({
                departureLocation: location
            });
        }
    };

    // Handle booking button click
    const handleBookingClick = () => {
        // Validate pickup location if required
        if (props.pickupLocations &&
            props.pickupLocations.length > 0 &&
            !selectedPickupLocation) {
            // Show validation error
            if (props.onValidationError) {
                props.onValidationError("Vui lòng chọn điểm đón của bạn");
            }
            return;
        }

        // If we have a modal function, use it instead of navigation
        if (props.onOpenBookingModal) {
            // Before opening the modal, make sure all URL parameters are synced
            if (props.updateUrlParams) {
                props.updateUrlParams({
                    departureDate: formatToISODate(internalDates.departureDate),
                    returnDate: formatToISODate(internalDates.returnDate),
                    adults: passengers.adults,
                    children: passengers.children,
                    infants: passengers.infants,
                    pickupLocation: selectedPickupLocation,
                    departureLocation: selectedDepartureLocation
                });
            }

            // Now open the booking modal
            props.onOpenBookingModal();
            setIsExpanded(false); // Close the panel after booking
            return;
        }

        // Direct booking mode - navigate to booking page
        if (isDirectBookingMode && props.tourId) {
            // Format dates for URL
            const departureDate = formatToISODate(internalDates.departureDate);

            // Navigate to booking page with selected parameters
            router.push(`/booking?type=tour&id=${props.tourId}&departure=${departureDate}&adults=${passengers.adults}&children=${passengers.children}&infants=${passengers.infants}${selectedPickupLocation ? `&pickup=${encodeURIComponent(selectedPickupLocation)}` : ''}${selectedDepartureLocation ? `&departureLoc=${encodeURIComponent(selectedDepartureLocation)}` : ''}`);
        } else {
            // Search form mode - scroll to booking section
            scrollToElement('booking', -50);
        }

        // Close the panel after clicking
        setIsExpanded(false);
    };

    // Handle contact button click - show the fixed buttons menu
    const handleContactClick = () => {
        useModalStore.getState().openContactMenu();
    };

    return (
        <>
            {/* Only show bottom bar on mobile devices */}
            {isMobile && (
                <motion.div
                    className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-lg z-40 h-16"
                    initial={{ y: 100 }} // Start position below the screen
                    animate={{ y: 0 }} // End position at normal position
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                        duration: 0.4
                    }}
                >
                    <div className="grid grid-cols-5 h-full">
                        {/* Booking info and button - Taking first 4 columns */}
                        <div
                            className="cursor-pointer flex items-center p-3 col-span-4"
                            onClick={() => setIsExpanded(true)}
                        >
                            <div className="flex-1 flex flex-col">
                                <h3 className="font-semibold text-gray-300 text-sm sm:text-base">
                                    Đặt tour du lịch
                                </h3>
                                <p className="text-xs text-gray-400">
                                    Giá từ {formatCurrency(displayPrice)}
                                    {showDiscount && (
                                        <span className="ml-1 line-through text-gray-500">
                                            {formatCurrency(originalPrice)}
                                        </span>
                                    )}
                                </p>
                            </div>
                            <div className="flex items-center">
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
                </motion.div>
            )}

            {/* SlideUpModal for expanded form */}
            <SlideUpModal
                isOpen={isExpanded}
                onClose={() => setIsExpanded(false)}
                title="Đặt tour du lịch"
                height="tall"
            >
                <div className="px-4 pb-5 pt-4 space-y-4">
                    {/* Date picker */}
                    <DateRangePicker
                        key={`datepicker-mobile-${datePickerKey}`}
                        mode="range"
                        startDate={internalDates.departureDate}
                        endDate={internalDates.returnDate}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        startPlaceholder="Ngày đi"
                        endPlaceholder="Ngày về"
                    />

                    {/* Guest selector - Updated with isMobileView */}
                    <PassengersSelect
                        passengers={passengers}
                        onChange={handlePassengersChange}
                        label="Số khách"
                        isMobileView={true}
                    />

                    {/* Departure locations if available - Using new component */}
                    {props.departureLocations && props.departureLocations.length > 1 && (
                        <PickupLocationsSelect
                            locations={props.departureLocations}
                            selectedLocation={selectedDepartureLocation}
                            onChange={handleDepartureLocationChange}
                            label="Điểm khởi hành"
                            placeholder="Chọn điểm khởi hành"
                            isMobileView={true}
                        />
                    )}

                    {/* Pickup locations if available - Using new component */}
                    {props.pickupLocations && props.pickupLocations.length > 0 && (
                        <PickupLocationsSelect
                            locations={props.pickupLocations}
                            selectedLocation={selectedPickupLocation}
                            onChange={handlePickupLocationChange}
                            label="Điểm đón khách"
                            placeholder="Chọn điểm đón"
                            isMobileView={true}
                        />
                    )}

                    {/* Tour summary */}
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="text-lg font-medium text-blue-800">Thông tin tour</h3>
                        <div className="space-y-2 mt-2">
                            {props.duration && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-blue-700">Thời gian tour:</span>
                                    <span className="font-medium">{props.duration.days} ngày {props.duration.nights} đêm</span>
                                </div>
                            )}

                            <div className="flex justify-between text-sm">
                                <span className="text-blue-700">Số khách:</span>
                                <span className="font-medium">
                                    {totalTravelers} khách ({passengers.adults} người lớn
                                    {passengers.children > 0 ? `, ${passengers.children} trẻ em` : ''}
                                    {passengers.infants > 0 ? `, ${passengers.infants} em bé` : ''})
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-blue-700">Giá ước tính:</span>
                                <span className="font-medium">
                                    {formatCurrency(estimatedTotalPrice)}
                                    {showDiscount && (
                                        <span className="ml-1 text-xs bg-red-100 text-red-700 px-1 py-0.5 rounded">
                                            -{props.discount || props.discountPercent}%
                                        </span>
                                    )}
                                </span>
                            </div>
                        </div>
                        <p className="text-xs text-blue-700 mt-2 italic">
                            *Giá trẻ em và em bé sẽ được tư vấn khi đặt tour
                        </p>
                    </div>

                    {/* Bottom fixed apply button for better UX */}
                    <div className="sticky bottom-0 left-0 right-0 bg-white">
                        <button
                            onClick={handleBookingClick}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center justify-center"
                        >
                            <CurrencyDollarIcon className="h-5 w-5 mr-2" />
                            Đặt tour ngay
                        </button>
                    </div>
                </div>
            </SlideUpModal>

            {/* Bottom spacing only on mobile */}
            {isMobile && <div className="h-16"></div>}
        </>
    );
};

export default MobileTourBookingBottomNav;
