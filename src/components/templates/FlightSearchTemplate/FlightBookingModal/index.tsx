'use client';
import React, { useEffect } from 'react';
import { FlightContent } from '@/types/flight';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import PassengerInformation from './PassengerInformation';
import ContactInformation from './ContactInformation';
import PaymentMethod from './PaymentMethod';
import BookingSummary from './BookingSummary';
import BookingProgress from './BookingProgress';
import FlightPreview from './FlightPreview';
import { BookingSubmission } from './types';
import { submitBooking } from '@/services/bookingService';
import Button from '@/components/atoms/Button';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import BookingConfirmation from './BookingConfirmation';


interface FlightBookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    flight: FlightContent | null;
    returnFlight?: FlightContent | null;
}

const FlightBookingModal: React.FC<FlightBookingModalProps> = ({
    isOpen,
    onClose,
    flight,
    returnFlight
}) => {

    const [bookingCode, setBookingCode] = React.useState<string | null>(null);
    // Get state and actions from the store
    const {
        currentStep,
        isMobileView,
        passengers,
        contactInfo,
        paymentMethod,
        isSubmitting,
        submissionSuccess,
        flightType,

        // Actions
        openModal,
        closeModal,
        nextStep,
        prevStep,
        goToStep,
        setReturnFlight,
        startSubmission,
        completeSubmission,
        failSubmission,
    } = useFlightBookingStore();

    const TOTAL_STEPS = 4;

    // Initialize the store with flight data when modal opens
    useEffect(() => {
        if (isOpen && flight) {
            openModal(flight);

            // Set return flight if provided
            if (returnFlight) {
                setReturnFlight(returnFlight);
            }
        }

    }, [isOpen, flight, returnFlight, openModal, closeModal, setReturnFlight]);

    // Return early if flight is null
    if (!flight || !isOpen) return null;

    // Handle form submission
    const handleSubmit = async () => {
        startSubmission();

        try {
            const bookingData = prepareBookingSubmission();
            console.log('Submitting booking:', bookingData);

            // Submit booking to API
            const response = await submitBooking(bookingData);
            console.log('Booking response:', response);

            setBookingCode(response.Code);
            // Show success message
            completeSubmission();

        } catch (error) {
            console.error('Error submitting booking:', error);
            alert('Có lỗi xảy ra khi đặt vé. Vui lòng thử lại sau.');
            failSubmission();
        }
    };

    // Prepare booking data for submission
    const prepareBookingSubmission = (): BookingSubmission => {
        // Transform passengers data based on flight type
        const transformedPassengers = passengers.map(passenger => {
            if (flightType === 'domestic') {
                // For domestic flights, remove passport-related fields
                const { PassportNumber, Nationality, IssueCountry, PassportExpiry, ...domesticPassenger } = passenger;
                return domesticPassenger;
            }
            // For international flights, keep all fields
            return passenger;
        });

        const bookingSubmission: BookingSubmission = {
            IsBilling: false,
            Booking: {
                ProductKey: "nuyewgk1l2gybkl", // Should come from configuration
                LanguageCode: "vi",
                FlightType: flightType,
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
                ListPassenger: transformedPassengers,
                Contact: contactInfo,
                Remark: contactInfo.Description || '',
                PaymentMethod: paymentMethod === 'bank_transfer' ? "Chuyển khoản ngân hàng" : "Thanh toán tại văn phòng",
                PaymentCode: "",
                PaymentGatewayCode: ""
            },
            Invoice: {}
        };

        // Add return flight if available
        if (returnFlight) {
            bookingSubmission.Booking.ListFareData.push({
                Session: returnFlight.Session,
                FareDataId: returnFlight.FareDataId,
                ListFlight: [
                    {
                        FlightValue: returnFlight.FlightValue,
                        Leg: 1
                    }
                ]
            });
        }

        return bookingSubmission;
    };

    // Get step title based on current step
    const getStepTitle = () => {
        switch (currentStep) {
            case 1: return 'Thông tin hành khách';
            case 2: return 'Thông tin liên hệ';
            case 3: return 'Phương thức thanh toán';
            case 4: return 'Xác nhận đặt vé';
            default: return '';
        }
    };

    // Render the current step content
    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Passenger information
                return (
                    <>
                        {/* Show flight details at the top of passenger information step */}
                        <div className="mb-6">
                            <h3 className="font-medium text-gray-800 mb-3">Chi tiết chuyến bay</h3>
                            <FlightPreview
                                showBaggageInfo={true}
                            />

                            {/* Show return flight if available */}
                            {returnFlight && (
                                <div className="mt-4">
                                    <FlightPreview
                                        showBaggageInfo={true}
                                    />
                                </div>
                            )}
                        </div>

                        <PassengerInformation
                            flightData={flight}
                        />
                    </>
                );
            case 2: // Contact information
                return <ContactInformation />;
            case 3: // Payment method
                return <PaymentMethod />;
            case 4: // Booking summary
                return submissionSuccess ? <BookingConfirmation bookingCode={bookingCode} /> : <BookingSummary />

            default:
                return null;
        }
    };

    // Render navigation buttons
    const renderNavigationButtons = () => {
        switch (currentStep) {
            case 1: // Passenger information
                return (
                    <div className="flex justify-end">
                        <Button
                            variant="primary"
                            onClick={() => {
                                // Trigger form submit event if available
                                const passengerInfoForm = document.querySelector('form[data-passenger-info-form]');
                                if (passengerInfoForm) {
                                    const submitEvent = new Event('submit', { bubbles: true });
                                    passengerInfoForm.dispatchEvent(submitEvent);
                                } else {
                                    nextStep();
                                }
                            }}
                            disabled={isSubmitting}
                        >
                            Tiếp tục
                        </Button>
                    </div>
                );
            case 2: // Contact information
                return (
                    <div className="flex justify-between">
                        <Button
                            variant="secondary"
                            onClick={prevStep}
                            disabled={isSubmitting}
                        >
                            Quay lại
                        </Button>
                        <Button
                            variant="primary"
                            onClick={() => {
                                // Trigger form submit event if available
                                const contactInfoForm = document.querySelector('form[data-contact-info-form]');
                                if (contactInfoForm) {
                                    const submitEvent = new Event('submit', { bubbles: true });
                                    contactInfoForm.dispatchEvent(submitEvent);
                                } else {
                                    nextStep();
                                }
                            }}
                            disabled={isSubmitting}
                        >
                            Tiếp tục
                        </Button>
                    </div>
                );
            case 3: // Payment method
                return (
                    <div className="flex justify-between">
                        <Button
                            variant="secondary"
                            onClick={prevStep}
                            disabled={isSubmitting}
                        >
                            Quay lại
                        </Button>
                        <Button
                            variant="primary"
                            onClick={nextStep}
                            disabled={isSubmitting}
                        >
                            Tiếp tục
                        </Button>
                    </div>
                );
            case 4: // Booking summary
                return (
                    <div className="flex justify-between">
                        <Button
                            variant="secondary"
                            onClick={prevStep}
                            disabled={isSubmitting}
                        >
                            Quay lại
                        </Button>
                        {!submissionSuccess ? (
                            <Button
                                variant="primary"
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                isLoading={isSubmitting}
                                loadingText="Đang xử lý..."
                            >
                                Xác nhận đặt vé
                            </Button>
                        ) : (
                            <Button
                                variant="primary"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => {
                                    closeModal();
                                    onClose();
                                }}
                            >
                                Hoàn thành
                            </Button>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };

    // Updated modal content with navigation
    const modalContentWithNavigation = (
        <div className="flex flex-col h-full relative">
            {/* Progress indicator - fixed at top */}
            <div className="sticky top-0 z-20 bg-white shadow-sm">
                <BookingProgress
                    currentStep={currentStep}
                    totalSteps={TOTAL_STEPS}
                    onStepClick={goToStep}
                    canNavigateToStep={(step: number) => step <= currentStep}
                />
            </div>

            {/* Step content - scrollable */}
            <div className="flex-1 overflow-y-auto p-4 pb-24">
                {renderStepContent()}
            </div>

            {/* Navigation buttons - fixed at bottom */}
            <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-20 shadow-md">
                {renderNavigationButtons()}
            </div>
        </div>
    );

    // Render modal based on device size
    return isMobileView ? (
        <SlideUpModal
            isOpen={isOpen}
            onClose={(!isSubmitting && !submissionSuccess) ? () => {
                closeModal();
                onClose();
            } : () => { }}
            title={getStepTitle()}
            height="tall"
            showCloseButton={!isSubmitting && !submissionSuccess}
            showDragHandle={true}
            contentClassName="pb-safe"
        >
            {modalContentWithNavigation}
        </SlideUpModal>
    ) : (
        <CenterModal
            isOpen={isOpen}
            onClose={(!isSubmitting && !submissionSuccess) ? () => {
                closeModal();
                onClose();
            } : () => { }}
            title={getStepTitle()}
            width="large"
            showCloseButton={!isSubmitting && !submissionSuccess}
        >
            {modalContentWithNavigation}
        </CenterModal>
    );
};

export default FlightBookingModal;
