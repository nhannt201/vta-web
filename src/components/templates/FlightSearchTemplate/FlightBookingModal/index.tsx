'use client';
import React, { useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import BookingProgress from './BookingProgress';
import { submitBooking } from '@/actions/bookingActions';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import StepContent from './StepContent';
import NavigationButtons from './NavigationButtons';
import { getFlightPoints, getListFlight, updateBaggageForRoundTrip } from '../utils/bookingUtils';
import { BookingPassenger, BookingSubmission, ContactInfo } from '../../../../types/bookingTypes';
import { Flight, FlightContent } from '@/types/flight';
import { isInternationalFlight } from '../utils/internationalFlightUtils';

// Define error response type for better error handling
interface ErrorResponse {
    response?: {
        data?: {
            Code?: string;
            Message?: string;
        };
        status?: number;
    };
    message?: string;
}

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
    const [submissionError, setSubmissionError] = React.useState<string | null>(null);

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
        setFlightType,
        selectedDepartFlightItem,
        selectedReturnFlightItem,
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
        setFlightType: state.setFlightType,
        selectedDepartFlightItem: state.selectedDepartFlightItem,
        selectedReturnFlightItem: state.selectedReturnFlightItem,
    })));

    const TOTAL_STEPS = 6;

    // Initialize the store when modal opens with a depart flight
    useEffect(() => {
        if (isOpen && departFlight) {
            // Set flight type based on the flight data
            initializePassengers();
            loadBaggageOptions();
        } else if (isOpen && !departFlight) {
            // The modal is open but we don't have flight data
            // This shouldn't normally happen as we expect the parent
            // to set the departFlight in the store before opening the modal
            console.error('Modal is open but no flight data is available');
            closeModal();
            onClose();
        }
    }, [isOpen, departFlight, initializePassengers, loadBaggageOptions, setFlightType, closeModal, onClose]);    // Return early if no flight data is available
    if (!departFlight || !isOpen) return null;


    const prepareBookingSubmission = ({
        flightType,
        departFlight,
        returnFlight,
        passengers,
        contactInfo,
        paymentMethod,
        selectedDepartFlightItem,
        selectedReturnFlightItem
    }: {
        flightType: string;
        departFlight: FlightContent;
        returnFlight: FlightContent | null;
        passengers: BookingPassenger[];
        contactInfo: ContactInfo;
        paymentMethod: string;
        selectedDepartFlightItem: Flight | null;
        selectedReturnFlightItem: Flight | null;
    }): BookingSubmission => {
        // Check flight types
        const isDepartInter = isInternationalFlight(departFlight);
        const isReturnInter = returnFlight ? isInternationalFlight(returnFlight) : false;

        // Transform passengers data based on flight type
        const transformedPassengers = passengers.map(passenger => {
            // Clone passenger to avoid modifying the original
            const passengerCopy = { ...passenger };

            if (flightType === 'domestic' || (!isDepartInter && !isReturnInter)) {
                // For domestic flights, remove passport-related fields
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const { PassportNumber, Nationality, IssueCountry, PassportExpiry, ...domesticPassenger } = passengerCopy;
                return domesticPassenger;
            }
            // For international flights, keep all fields
            return passengerCopy;
        });

        const bookingSubmission: BookingSubmission = {
            IsBilling: false,
            Booking: {
                ProductKey: "nuyewgk1l2gybkl", // Should come from configuration
                LanguageCode: "vi",
                FlightType: flightType,
                ListFlight: [],
                ListFareData: [],
                ListPassenger: transformedPassengers,
                Contact: contactInfo,
                Remark: contactInfo.Description || '',
                PaymentMethod: paymentMethod === 'bank_transfer' ? "Chuyển khoản ngân hàng" : "Thanh toán tại văn phòng",
                PaymentCode: "",
                PaymentGatewayCode: ""
            },
            Invoice: {}
        };

        // Handle flight fare data differently based on flight type
        if (isDepartInter && returnFlight && isReturnInter) {
            // For international round-trip, combine both legs into a single ListFareData entry
            const departFlightData = getListFlight({
                flight: departFlight,
                isReturn: false,
                selectedDepartFlightItem,
                selectedReturnFlightItem
            })[0];

            const returnFlightData = getListFlight({
                flight: returnFlight,
                isReturn: true,
                selectedDepartFlightItem,
                selectedReturnFlightItem
            })[0];

            // Make sure we have valid flight values
            if (departFlightData && returnFlightData) {
                bookingSubmission.Booking.ListFareData.push({
                    Session: departFlight.Session,
                    FareDataId: departFlight.FareDataId || 0,
                    AutoIssue: false,
                    ListFlight: [
                        departFlightData,
                        returnFlightData
                    ]
                });
            }
        } else {
            // For domestic flights or one-way international flights
            if (isDepartInter) {
                // One-way international flight
                bookingSubmission.Booking.ListFareData.push({
                    Session: departFlight.Session,
                    FareDataId: departFlight.FareDataId || 0,
                    AutoIssue: false,
                    ListFlight: getListFlight({
                        flight: departFlight,
                        isReturn: false,
                        selectedDepartFlightItem,
                        selectedReturnFlightItem
                    })
                });
            } else {
                // Domestic flights
                bookingSubmission.Booking.ListFareData.push({
                    Session: departFlight.Session,
                    FareDataId: departFlight.FareDataId || 0,
                    ListFlight: getListFlight({
                        flight: departFlight,
                        isReturn: false,
                        selectedDepartFlightItem,
                        selectedReturnFlightItem
                    })
                });

                // Add return flight separately if it's domestic
                if (returnFlight && !isReturnInter) {
                    bookingSubmission.Booking.ListFareData.push({
                        Session: returnFlight.Session,
                        FareDataId: returnFlight.FareDataId || 0,
                        ListFlight: getListFlight({
                            flight: returnFlight,
                            isReturn: true,
                            selectedDepartFlightItem,
                            selectedReturnFlightItem
                        })
                    });
                }
            }

            // Get StartPoint and EndPoint for both flights
            const departPoints = getFlightPoints(departFlight);
            const returnPoints = getFlightPoints(returnFlight);

            // Ensure all passengers have baggage options for both legs if this is a round-trip
            bookingSubmission.Booking.ListPassenger = updateBaggageForRoundTrip(
                bookingSubmission.Booking.ListPassenger,
                departPoints,
                returnPoints
            );
        }

        return bookingSubmission;
    };



    const handleSubmit = async () => {
        setSubmissionError(null);
        startSubmission();

        try {
            // Use the imported prepareBookingSubmission function
            const bookingData = prepareBookingSubmission({
                flightType,
                departFlight,
                returnFlight,
                passengers,
                contactInfo,
                paymentMethod,
                selectedDepartFlightItem,
                selectedReturnFlightItem
            });

            // Submit booking to API
            const response = await submitBooking(bookingData);

            // Set booking code for display on confirmation page
            setBookingCode(response.Code || 'UNKNOWN');
            completeSubmission();

        } catch (error: unknown) {
            console.error('Error submitting booking:', error);

            // Handle error and set error message
            if (error instanceof Error) {
                setSubmissionError(
                    error.message ||
                    'Có lỗi xảy ra khi đặt vé. Vui lòng thử lại sau.'
                );
            } else {
                setSubmissionError('Có lỗi xảy ra khi đặt vé. Vui lòng thử lại sau.');
            }

            // Still set a booking code if possible from error response
            const errorObj = error as ErrorResponse;
            if (errorObj && errorObj.response && errorObj.response.data) {
                setBookingCode(errorObj.response.data.Code || 'ERROR');
            } else {
                setBookingCode('ERROR');
            }

            failSubmission();
        } finally {
            // Always move to step 6 (success or error)
            goToStep(6);
        }
    };

    // Get step title based on current step
    const getStepTitle = () => {
        switch (currentStep) {
            case 1: return 'Thông tin chuyến bay';
            case 2: return 'Thông tin hành khách';
            case 3: return 'Thông tin liên hệ';
            case 4: return 'Phương thức thanh toán';
            case 5: return 'Xác nhận đặt vé';
            case 6: return submissionSuccess ? 'Đặt vé thành công' : 'Đặt vé không thành công';
            default: return '';
        }
    };    // Use the extracted StepContent component instead of inline rendering
    const renderStepContent = () => (
        <StepContent
            currentStep={currentStep}
            departFlight={departFlight}
            returnFlight={returnFlight}
            submissionSuccess={submissionSuccess}
            submissionError={submissionError}
            bookingCode={bookingCode}
        />
    );    // Use the extracted NavigationButtons component instead of inline rendering
    const renderNavigationButtons = () => (
        <NavigationButtons
            currentStep={currentStep}
            isSubmitting={isSubmitting}
            submissionSuccess={submissionSuccess}
            nextStep={nextStep}
            prevStep={prevStep}
            handleSubmit={handleSubmit}
            closeModal={closeModal}
            onClose={onClose}
        />
    );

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
                    isError={!submissionSuccess}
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
            onClose={(() => {
                closeModal();
                onClose();
            })}
            title={getStepTitle()}
            height="tall"
            showCloseButton
            contentClassName="pb-safe"
        >
            {modalContentWithNavigation}
        </SlideUpModal>
    ) : (
        <CenterModal
            isOpen={isOpen}
            onClose={(() => {
                closeModal();
                onClose();
            })}
            title={getStepTitle()}
            width="large"
            showCloseButton
        >
            {modalContentWithNavigation}
        </CenterModal>
    );
};

export default FlightBookingModal;
