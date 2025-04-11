'use client';
import React, { useState, useEffect } from 'react';
import { TourContent, ChildPriceCategory } from '@/types/content';
import { calculateNights } from '@/utils/dateUtils';
import { CenterModal, SlideUpModal } from '@/components/atoms/Modal';
import DesktopContent from './DesktopContent';
import MobileContent from './MobileContent';

interface BookingParameters {
    departureDate: string;
    returnDate: string;
    adults: number;
    children: number;
    infants: number;
    pickupLocation?: string;
    departureLocation?: string;
}

interface TourBookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    tour: TourContent;
    bookingParams: BookingParameters;
}

const TourBookingModal: React.FC<TourBookingModalProps> = ({
    isOpen,
    onClose,
    tour,
    bookingParams,
}) => {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const [bookingData, setBookingData] = useState({
        fullName: '',
        email: '',
        phone: '',
        note: '',
    });
    const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Reset form when modal is opened
    useEffect(() => {
        if (isOpen) {
            setStep('form');
            setBookingData({
                fullName: '',
                email: '',
                phone: '',
                note: '',
            });
        }
    }, [isOpen]);

    // Detect if using mobile device
    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 1024); // 1024px is the lg breakpoint in Tailwind
        };

        // Initial check
        checkIfMobile();

        // Add event listener for resize
        window.addEventListener('resize', checkIfMobile);

        // Cleanup
        return () => window.removeEventListener('resize', checkIfMobile);
    }, []);

    // Calculate duration in days
    const nights = calculateNights(bookingParams.departureDate, bookingParams.returnDate);
    const days = nights + 1;

    // Calculate price estimation
    const basePrice = tour.price;
    const getChildPrice = (): number => {
        if (tour.childCategories.length === 0) {
            return basePrice * 0.75; // Default to 75% if no categories
        }

        // Use the middle child category for estimation
        const middleIndex = Math.floor(tour.childCategories.length / 2);
        const category = tour.childCategories[middleIndex];

        if (category.price) {
            return category.price;
        } else if (category.pricePercent) {
            return basePrice * (category.pricePercent / 100);
        }

        return basePrice * 0.75;
    };

    const childPrice = getChildPrice();
    const adultTotal = basePrice * bookingParams.adults;
    const childrenTotal = childPrice * bookingParams.children;
    const totalPrice = adultTotal + childrenTotal;

    // Apply discount if available
    const finalPrice = tour.discount
        ? totalPrice * (1 - tour.discount / 100)
        : totalPrice;

    // Form validation
    const isBookingValid = bookingData.fullName.trim() !== ''
        && bookingData.email.trim() !== ''
        && bookingData.phone.trim() !== '';

    // Form change handler
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = e.target;
        setBookingData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    // Form submit handler
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!isBookingValid) {
            alert('Vui lòng kiểm tra lại thông tin đặt tour.');
            return;
        }

        console.log('Booking data:', {
            tour: tour.title,
            departureDate: bookingParams.departureDate,
            returnDate: bookingParams.returnDate,
            adults: bookingParams.adults,
            children: bookingParams.children,
            infants: bookingParams.infants,
            pickupLocation: bookingParams.pickupLocation,
            departureLocation: bookingParams.departureLocation,
            ...bookingData,
        });

        // Set step to success
        setStep('success');
    };

    // Common props for both desktop and mobile content
    const contentProps = {
        tour,
        step,
        bookingData,
        handleChange,
        handleSubmit,
        departureDate: bookingParams.departureDate,
        returnDate: bookingParams.returnDate,
        adults: bookingParams.adults,
        children: bookingParams.children,
        infants: bookingParams.infants,
        days,
        nights,
        displayPrice: basePrice,
        totalPrice: finalPrice,
        isBookingValid,
        onClose,
        pickupLocation: bookingParams.pickupLocation,
        departureLocation: bookingParams.departureLocation,
        childPrice,
        isDetailsExpanded,
        setIsDetailsExpanded,
        originalPrice: totalPrice,
        discount: tour.discount || 0
    };

    // Generate a simple title for the modal
    const modalTitle = step === 'form'
        ? 'Đặt tour'
        : 'Đặt tour thành công!';

    // Render different modal types and content based on screen size
    return isMobile ? (
        <SlideUpModal
            isOpen={isOpen}
            onClose={onClose}
            title={modalTitle}
            height="tall" // Make the modal tall
        >
            <MobileContent {...contentProps} />
        </SlideUpModal>
    ) : (
        <CenterModal
            isOpen={isOpen}
            onClose={onClose}
            title={modalTitle}
            width="large" // Make the modal larger
        >
            <DesktopContent {...contentProps} />
        </CenterModal>
    );
};

export default TourBookingModal;
