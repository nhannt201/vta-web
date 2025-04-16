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
import UnifiedFlightPreview from './UnifiedFlightPreview';
import { BookingSubmission } from './types';
import { submitBooking } from '@/services/bookingService';
import Button from '@/components/atoms/Button';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import BookingConfirmation from './BookingConfirmation';

interface FlightBookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    // No longer need to pass flights as props
    // All flight data is read from the store
}

const FlightBookingModal: React.FC<FlightBookingModalProps> = ({
    isOpen,
    onClose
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
        departFlight,
        returnFlight,
        closeModal,
        nextStep,
        prevStep,
        goToStep,
        startSubmission,
        completeSubmission,
        failSubmission,
        initializePassengers,
        loadBaggageOptions,
    } = useFlightBookingStore(useShallow(state => ({
        currentStep: state.currentStep,
        isMobileView: state.isMobileView,
        passengers: state.passengers,
        contactInfo: state.contactInfo,
        paymentMethod: state.paymentMethod,
        isSubmitting: state.isSubmitting,
        submissionSuccess: state.submissionSuccess,
        flightType: state.flightType,
        departFlight: state.departFlight,
        returnFlight: state.returnFlight,

        // Actions
        openModal: state.openModal,
        closeModal: state.closeModal,
        nextStep: state.nextStep,
        prevStep: state.prevStep,
        goToStep: state.goToStep,
        startSubmission: state.startSubmission,
        completeSubmission: state.completeSubmission,
        failSubmission: state.failSubmission,
        initializePassengers: state.initializePassengers,
        loadBaggageOptions: state.loadBaggageOptions,
    })));

    const TOTAL_STEPS = 6;

    // Initialize the store when modal opens with a depart flight
    useEffect(() => {
        if (isOpen && departFlight) {
            // Make sure passengers are initialized when the modal opens
            setTimeout(() => {
                // This ensures the store's passengers are initialized based on the flight data
                // when the modal opens
                initializePassengers();
                loadBaggageOptions();
            }, 0);
        } else if (isOpen && !departFlight) {
            // The modal is open but we don't have flight data
            // This shouldn't normally happen as we expect the parent
            // to set the departFlight in the store before opening the modal
            console.warn('Modal is open but no flight data is available');
        }
    }, [isOpen, departFlight, initializePassengers, loadBaggageOptions]);

    // Return early if no flight data is available
    if (!departFlight || !isOpen) return null;    // Handle form submission
    const handleSubmit = async () => {
        startSubmission();

        try {
            const bookingData = prepareBookingSubmission();
            console.log('Submitting booking:', bookingData);

            // Submit booking to API
            const response = await submitBooking(bookingData);
            console.log('Booking response:', response);

            // Set booking code for display on confirmation page
            setBookingCode(response.Code);

            // Show success message and move to step 6
            completeSubmission();
            goToStep(6);

            // If for some reason the step change doesn't happen, force it after a small delay
            setTimeout(() => {
                if (currentStep !== 6) {
                    goToStep(6);
                    console.log('Forced navigation to step 6');
                }
            }, 500);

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
                        Session: departFlight.Session,
                        FareDataId: departFlight.FareDataId,
                        ListFlight: [
                            {
                                FlightValue: departFlight.FlightValue,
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

            // Make sure passengers have baggage options for both legs if this is a round-trip
            bookingSubmission.Booking.ListPassenger = bookingSubmission.Booking.ListPassenger.map(passenger => {
                const baggageForLeg0 = passenger.ListBaggage.find(b => b.Leg === 0);
                const baggageForLeg1 = passenger.ListBaggage.find(b => b.Leg === 1);

                // If passenger has baggage for one leg but not the other, add default baggage options
                if (baggageForLeg0 && !baggageForLeg1) {
                    // Clone leg 0 baggage for leg 1 but update parameters
                    const leg1Baggage = { ...baggageForLeg0, Leg: 1 };
                    passenger.ListBaggage.push(leg1Baggage);
                } else if (!baggageForLeg0 && baggageForLeg1) {
                    // Clone leg 1 baggage for leg 0 but update parameters
                    const leg0Baggage = { ...baggageForLeg1, Leg: 0 };
                    passenger.ListBaggage.push(leg0Baggage);
                }

                return passenger;
            });
        }

        return bookingSubmission;
    };

    // Get step title based on current step
    const getStepTitle = () => {
        switch (currentStep) {
            case 1: return 'Thông tin chuyến bay';
            case 2: return 'Thông tin hành khách';
            case 3: return 'Thông tin liên hệ';
            case 4: return 'Phương thức thanh toán';
            case 5: return 'Xác nhận đặt vé';
            case 6: return 'Đặt vé thành công';
            default: return '';
        }
    };

    // Render the current step content
    const renderStepContent = () => {
        switch (currentStep) {
            case 1: // Flight information
                return (
                    <div className="mb-6">
                        <h3 className="font-medium text-gray-800 mb-3">Chi tiết chuyến bay</h3>

                        {/* Outbound flight */}
                        <div className="mb-4">
                            <UnifiedFlightPreview
                                flight={departFlight}
                                showBaggageInfo={true}
                                flightType="outbound"
                            />
                        </div>

                        {/* Return flight - only shown for round trips */}
                        {returnFlight && (
                            <div className="mt-4">
                                <UnifiedFlightPreview
                                    flight={returnFlight}
                                    showBaggageInfo={true}
                                    flightType="return"
                                />
                            </div>
                        )}

                        {/* Additional flight information like cancellation policy */}
                        <div className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-4">
                            <h4 className="text-sm font-medium text-blue-800 mb-2">Chính sách hoàn hủy</h4>
                            <ul className="text-sm text-blue-700 space-y-2">
                                <li>• Hủy trước 24h: Hoàn 70% giá vé</li>
                                <li>• Hủy trong vòng 24h: Không hoàn tiền</li>
                                <li>• Thay đổi ngày bay: Phụ thu 300.000₫ + chênh lệch giá vé (nếu có)</li>
                            </ul>
                        </div>
                    </div>
                );

            case 2: // Passenger information
                return (
                    <PassengerInformation
                        flightData={departFlight}
                    />
                );

            case 3: // Contact information
                return <ContactInformation />;

            case 4: // Payment method
                return <PaymentMethod />;

            case 5: // Booking summary
                return <BookingSummary />;

            case 6: // Booking success
                return <BookingConfirmation bookingCode={bookingCode} />;

            default:
                return null;
        }
    };

    // Render navigation buttons
    const renderNavigationButtons = () => {
        switch (currentStep) {
            case 1: // Flight information
                return (
                    <div className="flex justify-end">
                        <Button
                            variant="primary"
                            onClick={nextStep}
                            disabled={isSubmitting}
                        >
                            Tiếp tục
                        </Button>
                    </div>
                );

            case 2: // Passenger information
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

            case 3: // Contact information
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

            case 4: // Payment method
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

            case 5: // Booking summary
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
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                            isLoading={isSubmitting}
                            loadingText="Đang xử lý..."
                        >
                            Xác nhận đặt vé
                        </Button>
                    </div>
                );

            case 6: // Booking success
                return (
                    <div className="flex justify-end">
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
