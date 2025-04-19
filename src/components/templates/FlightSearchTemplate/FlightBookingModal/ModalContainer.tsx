import React from 'react';
import CenterModal from '@/components/atoms/Modal/CenterModal';
import SlideUpModal from '@/components/atoms/Modal/SlideUpModal';
import BookingProgress from './BookingProgress';
import NavigationButtons from './NavigationButtons';

interface ModalContainerProps {
    isOpen: boolean;
    onClose: () => void;
    closeModal: () => void;
    currentStep: number;
    totalSteps: number;
    title: string;
    isMobileView: boolean;
    goToStep: (step: number) => void;
    children: React.ReactNode;
    navigationProps: {
        currentStep: number;
        isSubmitting: boolean;
        submissionSuccess: boolean;
        nextStep: () => void;
        prevStep: () => void;
        handleSubmit: () => void;
        closeModal: () => void;
        onClose: () => void;
    };
    submissionSuccess: boolean;
}

/**
 * Container component that handles modal display logic and provides consistent UI structure
 */
const ModalContainer: React.FC<ModalContainerProps> = ({
    isOpen,
    onClose,
    closeModal,
    currentStep,
    totalSteps,
    title,
    isMobileView,
    goToStep,
    children,
    navigationProps,
    submissionSuccess
}) => {
    // Content with navigation and progress bar
    const modalContentWithNavigation = (
        <div className="flex flex-col h-full relative">
            {/* Progress indicator - fixed at top */}
            <div className="sticky top-0 z-20 bg-white shadow-sm">
                <BookingProgress
                    currentStep={currentStep}
                    totalSteps={totalSteps}
                    onStepClick={goToStep}
                    canNavigateToStep={(step: number) => step <= currentStep}
                    isError={!submissionSuccess}
                />
            </div>

            {/* Step content - scrollable */}
            <div className="flex-1 overflow-y-auto p-4 pb-24">
                {children}
            </div>

            {/* Navigation buttons - fixed at bottom */}
            <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-20 shadow-md">
                <NavigationButtons {...navigationProps} />
            </div>
        </div>
    );

    // Render modal based on device size
    return isMobileView ? (
        <SlideUpModal
            isOpen={isOpen}
            onClose={() => {
                closeModal();
                onClose();
            }}
            title={title}
            height="tall"
            showCloseButton
            contentClassName="pb-safe"
        >
            {modalContentWithNavigation}
        </SlideUpModal>
    ) : (
        <CenterModal
            isOpen={isOpen}
            onClose={() => {
                closeModal();
                onClose();
            }}
            title={title}
            width="large"
            showCloseButton
        >
            {modalContentWithNavigation}
        </CenterModal>
    );
};

export default ModalContainer;
