'use client';
import React, { useEffect } from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import PassengerInformation from './PassengerInformation';
import ContactInformation from './ContactInformation';
import PaymentMethod from './PaymentMethod';
import BookingSummary from './BookingSummary';
import BookingProgress from './BookingProgress';
import UnifiedFlightPreview from './UnifiedFlightPreview';
import { BookingSubmission } from './types';
import { submitBooking } from '@/actions/bookingActions';
import Button from '@/components/atoms/Button';
import { useFlightBookingStore } from '@/store/useFlightBookingStore';
import { useShallow } from 'zustand/shallow';
import BookingConfirmation from './BookingConfirmation';
import { FlightContent, InternationalFlightContent, DomesticFlightContent } from '@/types/flight';
import {
    isInternationalFlight
} from '../utils/flightUtils';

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
    }, [isOpen, departFlight, initializePassengers, loadBaggageOptions, setFlightType, closeModal, onClose]);

    // Return early if no flight data is available
    if (!departFlight || !isOpen) return null;

    // Debug information for international flights
    if (isInternationalFlight(departFlight)) {
        console.log('International flight detected:', departFlight);
        // Ensure we have the necessary fields available
        console.log('Flight passenger counts:', {
            adults: departFlight.Adt,
            children: departFlight.Chd,
            infants: departFlight.Inf
        });
    }

    // Prepare booking data for submission with improved validation and formatting
    const prepareBookingSubmission = (): BookingSubmission => {
        // Import từ utils để kiểm tra kiểu FlightContent

        // Kiểm tra loại chuyến bay dựa trên cấu trúc dữ liệu chứ không chỉ từ flightType
        const isDepartInter = isInternationalFlight(departFlight);
        const isReturnInter = returnFlight ? isInternationalFlight(returnFlight) : false;

        // Transform passengers data based on flight type
        const transformedPassengers = passengers.map(passenger => {
            // Convert gender to string format as required by API
            const genderStr = passenger.Gender === true ? "true" : "false";

            // Clone passenger to avoid modifying the original
            const passengerCopy = { ...passenger, Gender: genderStr }; if (flightType === 'domestic' || (!isDepartInter && !isReturnInter)) {
                // For domestic flights, remove passport-related fields
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const { PassportNumber, Nationality, IssueCountry, PassportExpiry, ...domesticPassenger } = passengerCopy;
                return domesticPassenger;
            }
            // For international flights, keep all fields
            return passengerCopy;
        });

        // Hàm trợ giúp để lấy FlightValue dựa trên kiểu chuyến bay
        const getFlightValue = (flight: FlightContent) => {
            if (isInternationalFlight(flight)) {
                const flightInternational = flight as InternationalFlightContent;
                // Với chuyến bay quốc tế, cần ghép nối các FlightValue từ ListFlight
                if (flightInternational.ListFlight && flightInternational.ListFlight.length > 0) {
                    // Ghép tất cả các chuyến bay thành một chuỗi FlightValue
                    // Ví dụ: "0565DHANBKK202504172045;586DBKKPNH202504180735"
                    if (flightInternational.ListFlight[0].ListSegment && flightInternational.ListFlight[0].ListSegment.length > 0) {
                        return flightInternational.ListFlight[0].ListSegment
                            .map((seg) => seg.FlightNumber + seg.StartPoint + seg.EndPoint +
                                seg.StartDate.replace(/-/g, '') + seg.StartTime.replace(':', ''))
                            .join(';');
                    }
                }
                return flightInternational.ListFlight[0].FlightValue || '';
            } else {
                const flightDomestic = flight as DomesticFlightContent;
                // Với chuyến bay nội địa, sử dụng FlightValue sẵn có
                return flightDomestic.FlightValue || '';
            }
        };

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
                        FareDataId: departFlight.FareDataId || 0, // Ensure FareDataId is provided, default to 0 if undefined
                        // Set AutoIssue based on actual flight structure
                        ...(isDepartInter && { AutoIssue: false }),
                        ListFlight: [
                            {
                                FlightValue: getFlightValue(departFlight),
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
                FareDataId: returnFlight.FareDataId || 0, // Ensure FareDataId is provided, default to 0 if undefined
                // Set AutoIssue based on actual flight structure for return flight
                ...(isReturnInter && { AutoIssue: false }),
                ListFlight: [
                    {
                        FlightValue: getFlightValue(returnFlight),
                        Leg: 1
                    }
                ]
            });

            // Lấy thông tin StartPoint/EndPoint dựa vào kiểu chuyến bay
            const getFlightPoints = (flight: FlightContent): { startPoint: string; endPoint: string } => {
                if (isInternationalFlight(flight)) {
                    const flightInternational = flight as InternationalFlightContent;
                    if (flightInternational.ListFlight && flightInternational.ListFlight.length > 0) {
                        return {
                            startPoint: flightInternational.ListFlight[0].StartPoint || '',
                            endPoint: flightInternational.ListFlight[0].EndPoint || ''
                        };
                    }
                    return { startPoint: '', endPoint: '' };
                } else {
                    const flightDomestic = flight as DomesticFlightContent;

                    return {
                        startPoint: flightDomestic.StartPoint || '',
                        endPoint: flightDomestic.EndPoint || ''
                    };
                }
            };
            // Lấy StartPoint và EndPoint cho cả hai chuyến bay
            const departPoints = getFlightPoints(departFlight);
            const returnPoints = getFlightPoints(returnFlight);

            // Ensure all passengers have baggage options for both legs if this is a round-trip
            bookingSubmission.Booking.ListPassenger.forEach((passenger) => {
                const baggageForLeg0 = passenger.ListBaggage.find(b => b.Leg === 0);
                const baggageForLeg1 = passenger.ListBaggage.find(b => b.Leg === 1);

                // If passenger has baggage for one leg but not the other, add default baggage options
                if (baggageForLeg0 && !baggageForLeg1) {
                    // Create a new baggage option for leg 1 based on leg 0, but update route
                    const leg1Baggage = {
                        ...baggageForLeg0,
                        Leg: 1,
                        Route: returnPoints.startPoint + returnPoints.endPoint
                    };
                    passenger.ListBaggage.push(leg1Baggage);
                } else if (!baggageForLeg0 && baggageForLeg1) {
                    // Create a new baggage option for leg 0 based on leg 1, but update route
                    const leg0Baggage = {
                        ...baggageForLeg1,
                        Leg: 0,
                        Route: departPoints.startPoint + departPoints.endPoint
                    };
                    passenger.ListBaggage.push(leg0Baggage);
                }
            });
        }

        return bookingSubmission;
    };


    const handleSubmit = async () => {
        setSubmissionError(null);
        startSubmission();

        try {
            const bookingData = prepareBookingSubmission();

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

            case 6: // Booking success or error
                return (
                    <BookingConfirmation
                        bookingCode={bookingCode}
                        isError={!submissionSuccess}
                        errorMessage={submissionError}
                    />
                );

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

            case 6: // Booking success or error
                return (
                    <div className="flex justify-end">
                        <Button
                            variant="primary"
                            className={submissionSuccess ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"}
                            onClick={() => {
                                closeModal();
                                onClose();
                            }}
                        >
                            {submissionSuccess ? 'Hoàn thành' : 'Đóng'}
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
