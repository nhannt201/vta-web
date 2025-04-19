import React from 'react';
import FlightReview from './FlightReview';
import PassengerInformation from './PassengerInformation';
import ContactInformation from './ContactInformation';
import PaymentMethod from './PaymentMethod';
import BookingSummary from './BookingSummary';
import BookingConfirmation from './BookingConfirmation';
import { FlightContent } from '@/types/flight';

interface StepContentProps {
    currentStep: number;
    departFlight: FlightContent;
    returnFlight: FlightContent | null;
    submissionSuccess: boolean;
    submissionError: string | null;
    bookingCode: string | null;
}

/**
 * Component that renders the appropriate content based on the current step
 */
const StepContent: React.FC<StepContentProps> = ({
    currentStep,
    departFlight,
    returnFlight,
    submissionSuccess,
    submissionError,
    bookingCode,
}) => {
    switch (currentStep) {
        case 1: // Flight information
            return <FlightReview departFlight={departFlight} returnFlight={returnFlight} />;

        case 2: // Passenger information
            return <PassengerInformation flightData={departFlight} />;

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

export default StepContent;
