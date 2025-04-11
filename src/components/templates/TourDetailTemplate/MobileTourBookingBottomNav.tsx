'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { CurrencyDollarIcon } from '@heroicons/react/24/solid';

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
    onOpenBookingModal?: () => void;
    onValidationError?: (message: string) => void;
}

const MobileTourBookingBottomNav: React.FC<MobileTourBookingBottomNavProps> = (props) => {
    const router = useRouter();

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

    // Handle booking button click
    const handleBookingClick = () => {
        // Check if pickup location is required and selected
        if (props.pickupLocations && props.pickupLocations.length > 0 && !props.selectedPickupLocation) {
            // Show validation error if pickup location is required but not selected
            if (props.onValidationError) {
                props.onValidationError("Vui lòng chọn điểm đón của bạn");
            }
            return;
        }

        // If we have a modal function, use it instead of navigation
        if (props.onOpenBookingModal) {
            props.onOpenBookingModal();
            return;
        }

        if (isDirectBookingMode && props.tourId) {
            const searchParams = new URLSearchParams(window.location.search);

            // Get parameters from URL or use defaults
            const departureDate = searchParams.get('departure') || '';
            const adults = searchParams.get('adults') || '1';
            const children = searchParams.get('children') || '0';

            // Navigate to booking page
            router.push(`/booking?type=tour&id=${props.tourId}&departure=${departureDate}&adults=${adults}&children=${children}`);
        } else {
            // For search form mode, scroll to booking section
            const bookingElement = document.getElementById('booking');
            if (bookingElement) {
                bookingElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-50 lg:hidden">
            <div className="flex items-center justify-between">
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500">Giá từ</span>
                    <div className="flex items-baseline">
                        <span className="text-lg font-bold text-gray-900">
                            {formatCurrency(displayPrice)}
                        </span>
                        {showDiscount && (
                            <span className="ml-1 text-xs line-through text-gray-500">
                                {formatCurrency(originalPrice)}
                            </span>
                        )}
                    </div>
                </div>

                <button
                    onClick={handleBookingClick}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center"
                >
                    <CurrencyDollarIcon className="h-5 w-5 mr-2" />
                    <span>Đặt tour ngay</span>
                </button>
            </div>
        </div>
    );
};

export default MobileTourBookingBottomNav;
