'use client';
import React, { useState, useEffect } from 'react';
import { FlightContent } from '@/types/flight';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import BaggageSelection from './BaggageSelection';
import PassengerInformation from './PassengerInformation';
import ContactInformation from './ContactInformation';
import PaymentMethod from './PaymentMethod';
import BookingSummary from './BookingSummary';
import BookingProgress from './BookingProgress';
import { BaggageOption, BookingPassenger, ContactInfo, PaymentMethodType, BookingSubmission } from './types';
import { fetchBaggageOptions } from '@/services/baggageService';

interface FlightBookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    flight: FlightContent | null;
}

const FlightBookingModal: React.FC<FlightBookingModalProps> = ({
    isOpen,
    onClose,
    flight
}) => {
    // State for all steps
    const [currentStep, setCurrentStep] = useState(1);
    const [isMobileView, setIsMobileView] = useState(false);
    const [passengers, setPassengers] = useState<BookingPassenger[]>([]);
    const [contactInfo, setContactInfo] = useState<ContactInfo>({
        firstName: '',
        lastName: '',
        gender: true,
        phone: '',
        email: '',
        address: '',
        description: ''
    });
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('bank_transfer');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionSuccess, setSubmissionSuccess] = useState(false);
    const [baggageOptions, setBaggageOptions] = useState<BaggageOption[]>([]);
    const [isLoadingBaggage, setIsLoadingBaggage] = useState(false);
    const TOTAL_STEPS = 5;

    // Check for mobile view on mount and window resize
    useEffect(() => {
        const checkMobileView = () => {
            setIsMobileView(window.innerWidth <= 1024);
        };

        checkMobileView();
        window.addEventListener('resize', checkMobileView);

        return () => {
            window.removeEventListener('resize', checkMobileView);
        };
    }, []);

    // Initialize state and fetch baggage options ONLY when the modal is opened
    useEffect(() => {
        if (flight && isOpen) {
            // Reset states
            setCurrentStep(1);
            setSubmissionSuccess(false);
            setIsSubmitting(false);

            // Initialize passenger array
            initializePassengers();

            // Fetch baggage options only when modal is opened
            loadBaggageOptions();

            // Reset contact info and payment method
            resetContactInfo();
        }
    }, [flight, isOpen]);

    // Initialize passengers based on flight data
    const initializePassengers = () => {
        if (!flight) return;

        const newPassengers: BookingPassenger[] = [];

        // Add adult passengers
        for (let i = 0; i < flight.Adt; i++) {
            newPassengers.push({
                index: i,
                firstName: '',
                lastName: '',
                gender: true, // Default to male
                type: 'ADT',
                birthday: '', // Format should be DDMMYYYY
                baggageOptions: {}
            });
        }

        // Add child passengers
        for (let i = 0; i < flight.Chd; i++) {
            newPassengers.push({
                index: flight.Adt + i,
                firstName: '',
                lastName: '',
                gender: true,
                type: 'CHD',
                birthday: '',
                baggageOptions: {}
            });
        }

        // Add infant passengers
        for (let i = 0; i < flight.Inf; i++) {
            newPassengers.push({
                index: flight.Adt + flight.Chd + i,
                firstName: '',
                lastName: '',
                gender: true,
                type: 'INF',
                birthday: '',
                baggageOptions: {}
            });
        }

        setPassengers(newPassengers);
    };

    // Reset contact info
    const resetContactInfo = () => {
        setContactInfo({
            firstName: '',
            lastName: '',
            gender: true,
            phone: '',
            email: '',
            address: '',
            description: ''
        });

        // Reset payment method
        setPaymentMethod('bank_transfer');
    };

    // Load baggage options
    const loadBaggageOptions = async () => {
        if (!flight) return;

        try {
            setIsLoadingBaggage(true);
            const options = await fetchBaggageOptions(flight);
            setBaggageOptions(options);
        } catch (error) {
            console.error('Failed to load baggage options:', error);
            setBaggageOptions([]);
        } finally {
            setIsLoadingBaggage(false);
        }
    };

    // Return early if flight is null
    if (!flight) return null;

    // Handle back button click
    const handlePrevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 1));
    };

    // Handle next button click
    const handleNextStep = () => {
        setCurrentStep(prev => Math.min(prev + 1, TOTAL_STEPS));
    };

    // Handle direct navigation to step
    const handleGoToStep = (step: number) => {
        if (step >= 1 && step <= currentStep) {
            setCurrentStep(step);
        }
    };

    // Handle baggage selection
    const handleBaggageSelect = (passengerId: number, legIndex: number, baggage: BaggageOption | null) => {
        setPassengers(prev => {
            return prev.map(passenger => {
                if (passenger.index === passengerId) {
                    return {
                        ...passenger,
                        baggageOptions: {
                            ...passenger.baggageOptions,
                            [legIndex]: baggage
                        }
                    };
                }
                return passenger;
            });
        });
    };

    // Handle passenger baggage selection from PassengerInformation component
    const handlePassengerBaggageSelect = (passengerId: string, baggage: BaggageOption | null) => {
        const passengerIndex = passengers.findIndex(
            p => p.index === parseInt(passengerId.split('-')[1])
        );

        if (passengerIndex >= 0) {
            handleBaggageSelect(passengerIndex, 0, baggage);
        }
    };

    // Update passenger information
    const handleUpdatePassenger = (updatedPassengers: any[]) => {
        // Map the passenger data from the form to our format
        const formattedPassengers = [...passengers];

        // Process each passenger's data
        updatedPassengers.forEach((passengerData, index) => {
            if (index < formattedPassengers.length) {
                const passenger = formattedPassengers[index];

                // Map the form data to our passenger format
                passenger.firstName = passengerData.firstName || '';
                passenger.lastName = passengerData.lastName || '';

                // Set gender based on selection
                passenger.gender = passengerData.gender === 'male';

                // Convert date format
                if (passengerData.dateOfBirth) {
                    // Format date string to DDMMYYYY
                    const dateParts = passengerData.dateOfBirth.split('-'); // YYYY-MM-DD
                    if (dateParts.length === 3) {
                        passenger.birthday = `${dateParts[2]}${dateParts[1]}${dateParts[0]}`;
                    }
                }

                // Keep baggage option if it was selected
                if (passengerData.baggageOption) {
                    passenger.baggageOptions = {
                        0: passengerData.baggageOption
                    };
                }
            }
        });

        setPassengers(formattedPassengers);
        handleNextStep();
    };

    // Update contact information
    const handleContactInfoComplete = (data: any) => {
        setContactInfo({
            firstName: data.firstName,
            lastName: data.lastName,
            gender: data.gender === undefined ? true : data.gender === 'male',
            phone: data.phone,
            email: data.email,
            address: data.address || '',
            description: data.specialRequests || ''
        });
        handleNextStep();
    };

    // Update payment method
    const handlePaymentMethodSelect = (method: PaymentMethodType) => {
        setPaymentMethod(method);
    };

    // Prepare booking data for submission
    const prepareBookingSubmission = (): BookingSubmission => {
        // Format passenger data for submission
        const listPassenger = passengers.map(passenger => ({
            Index: passenger.index,
            FirstName: passenger.firstName,
            LastName: passenger.lastName,
            Gender: passenger.gender ? 'Male' : 'Female',
            Type: passenger.type,
            Birthday: passenger.birthday,
            ListBaggage: Object.values(passenger.baggageOptions).filter(Boolean) as BaggageOption[]
        }));

        return {
            IsBilling: false,
            Booking: {
                ProductKey: "nuyewgk1l2gybkl", // Should come from configuration
                LanguageCode: "vi",
                FlightType: flight.ListSegment.length > 1 ? "roundtrip" : "oneway",
                ListFlight: [],
                ListFareData: [
                    {
                        Session: flight.Session,
                        FareDataId: flight.FareDataId,
                        ListFlight: [
                            {
                                FlightValue: flight.FlightValue,
                                Leg: 0
                            }
                        ]
                    }
                ],
                ListPassenger: listPassenger,
                Contact: {
                    ...contactInfo,
                    LastName: contactInfo.lastName
                },
                Remark: contactInfo.description || '',
                PaymentMethod: paymentMethod,
                PaymentCode: paymentMethod === 'bank_transfer' ? 'BANK' : 'OFFICE',
                PaymentGatewayCode: ''
            },
            Invoice: {}
        };
    };

    // Handle form submission
    const handleSubmit = async () => {
        setIsSubmitting(true);

        try {
            const bookingData = prepareBookingSubmission();
            console.log('Submitting booking:', bookingData);

            // Here you would send data to your API
            // const response = await submitBooking(bookingData);

            // Simulate successful API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Show success message
            setSubmissionSuccess(true);

            // Close modal after success (with delay)
            setTimeout(() => {
                onClose();
                // Reset state
                setCurrentStep(1);
                setSubmissionSuccess(false);
            }, 3000);

        } catch (error) {
            console.error('Error submitting booking:', error);
            alert('Có lỗi xảy ra khi đặt vé. Vui lòng thử lại sau.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Render the current step content
    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Baggage selection
                return (
                    <BaggageSelection
                        flight={flight}
                        passengers={passengers}
                        onBaggageSelect={handleBaggageSelect}
                        onNext={handleNextStep}
                        isLoading={isLoadingBaggage}
                        baggageOptions={baggageOptions}
                    />
                );
            case 2: // Passenger information
                return (
                    <PassengerInformation
                        flightData={flight}
                        baggageOptions={baggageOptions}
                        onComplete={handleUpdatePassenger}
                        onBack={handlePrevStep}
                        onBaggageSelect={handlePassengerBaggageSelect}
                    />
                );
            case 3: // Contact information
                return (
                    <ContactInformation
                        initialData={{}}
                        onComplete={handleContactInfoComplete}
                        onBack={handlePrevStep}
                    />
                );
            case 4: // Payment method
                return (
                    <PaymentMethod
                        selectedMethod={paymentMethod}
                        onSelectMethod={handlePaymentMethodSelect}
                        onBack={handlePrevStep}
                        onNext={handleNextStep}
                    />
                );
            case 5: // Booking summary
                return (
                    <BookingSummary
                        flight={flight}
                        passengers={passengers}
                        contactInfo={contactInfo}
                        paymentMethod={paymentMethod}
                        onBack={handlePrevStep}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                        submissionSuccess={submissionSuccess}
                    />
                );
            default:
                return null;
        }
    };

    // Get step title based on current step
    const getStepTitle = () => {
        switch (currentStep) {
            case 1: return 'Lựa chọn hành lý';
            case 2: return 'Thông tin hành khách';
            case 3: return 'Thông tin liên hệ';
            case 4: return 'Phương thức thanh toán';
            case 5: return 'Xác nhận đặt vé';
            default: return '';
        }
    };

    // Render the modal content
    const modalContent = (
        <div className="flex flex-col">
            {/* Progress indicator */}
            <BookingProgress
                currentStep={currentStep}
                totalSteps={TOTAL_STEPS}
                onStepClick={handleGoToStep}
                canNavigateToStep={(step: number) => step <= currentStep}
            />

            {/* Step content */}
            <div className="p-4">
                {renderStepContent()}
            </div>
        </div>
    );

    // Render either desktop or mobile modal based on screen size
    return isMobileView ? (
        <SlideUpModal
            isOpen={isOpen}
            onClose={!isSubmitting ? onClose : () => { }}
            title={getStepTitle()}
            height="tall"
            showCloseButton={!isSubmitting}
            showDragHandle={true}
            contentClassName="pb-safe"
        >
            {modalContent}
        </SlideUpModal>
    ) : (
        <CenterModal
            isOpen={isOpen}
            onClose={!isSubmitting ? onClose : () => { }}
            title={getStepTitle()}
            width="large"
            showCloseButton={!isSubmitting}
        >
            {modalContent}
        </CenterModal>
    );
};

export default FlightBookingModal;
