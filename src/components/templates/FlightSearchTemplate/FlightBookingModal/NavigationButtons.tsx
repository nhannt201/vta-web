import React from 'react';
import Button from '@/components/atoms/Button';

interface NavigationButtonsProps {
    currentStep: number;
    isSubmitting: boolean;
    submissionSuccess: boolean;
    nextStep: () => void;
    prevStep: () => void;
    handleSubmit: () => void;
    closeModal: () => void;
    onClose: () => void;
}

/**
 * Component for the navigation buttons at the bottom of the booking modal
 */
const NavigationButtons: React.FC<NavigationButtonsProps> = ({
    currentStep,
    isSubmitting,
    submissionSuccess,
    nextStep,
    prevStep,
    handleSubmit,
    closeModal,
    onClose
}) => {
    const triggerFormSubmit = (formSelector: string) => {
        const form = document.querySelector(formSelector);
        if (form) {
            const submitEvent = new Event('submit', { bubbles: true });
            form.dispatchEvent(submitEvent);
        } else {
            nextStep();
        }
    };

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
                        onClick={() => triggerFormSubmit('form[data-passenger-info-form]')}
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
                        onClick={() => triggerFormSubmit('form[data-contact-info-form]')}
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

export default NavigationButtons;
